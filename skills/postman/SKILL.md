---
name: postman
description: "Build and verify Postman collections and environments, write response tests, and choose the correct local or CI runner for v2.1 or v3 collections."
category: development
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["postman", "api", "collections", "newman", "testing", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Postman

Use **Postman Desktop 12.40.4** and **Postman CLI 1.97.2** as the December 2026 references. Check the installed Desktop build and `postman --version` separately. Postman v12 Local View uses v3 collection directories. Workspace export produces v2.1 JSON. [Desktop release notes](https://www.postman.com/release-notes/postman-app/) · [CLI release notes](https://www.postman.com/release-notes/postman-cli/) · [Runner migration](https://learning.postman.com/latest-v-12/docs/reference/newman-cli/migrate-to-postman-cli)

## Build something the runner can repeat

- Put the target URL in an environment or collection variable and keep fixtures small. Check the actual scope of a value when a request goes to an unexpected host. Narrower scopes can override broad defaults.
- Put request setup in pre-request scripts and response assertions in post-response scripts. Validate status and contract fields before extracting a value that later requests depend on. Use `pm.execution.setNextRequest()` only for deliberate collection-run control flow. A manual Send does not follow the runner's sequence.
- Use local secrets or CI credential injection for tokens. Review exported environments, the Console, and reporter output before sharing them. Inherited authentication can make behavior differ when a request is copied out of its folder.

## Match the runner to the collection

Use Postman CLI for v3 and follow that collection's supported reporters. Newman can still run v2.1 JSON exports. Pick the environment and target explicitly. Use a local file or directory when the job should exercise the checked-out collection. Cloud-linked runs and local files have different reporting behavior. [Collection run command](https://learning.postman.com/latest-v-12/docs/postman-cli/postman-cli-collections/postman-collection-run)

For CI, verify both a passing response and a deliberately failing assertion in a disposable test. Keep the runner's nonzero exit status visible to the job.

## A minimal health assertion

Set the request URL to the chosen health endpoint and put this script in **Scripts > Post-response**. The example assumes a contract of HTTP 200 and a JSON object with `status: "ok"`.

~~~javascript
pm.test("Health endpoint returns HTTP 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Health response reports ok", function () {
  const body = pm.response.json();
  pm.expect(body).to.have.property("status", "ok");
});
~~~

For a v2.1 local export, use `postman collection run ./health.postman_collection.json`, or `newman run ./health.postman_collection.json` if that is the project's runner. Check the exact failed assertion and the resolved URL when a pipeline result differs from Desktop.
