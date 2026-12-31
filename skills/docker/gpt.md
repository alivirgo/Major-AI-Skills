---
title: "A two-container smoke test"
description: "Build a non-root Node image and check a Compose dependency from a second container."
category: "Container Build & Local Orchestration"
tags: ["docker", "buildkit", "compose", "buildx", "gpt-codex", "ci-automation"]
---

# A two-container smoke test

Use an empty folder. The API serves a readiness response. A second container resolves the API by service name and checks its response body. Both use only built-in Node modules.

Save as `server.mjs`.

```js
import { createServer } from "node:http";

createServer((req, res) => {
  if (req.url === "/ready") {
    res.end("ready");
    return;
  }
  res.writeHead(404).end();
}).listen(8080, "0.0.0.0");
```

Save as `Dockerfile`. The tag is convenient for this local test. For repeatable builds, substitute a reviewed digest for the base in both files.

```dockerfile
# syntax=docker/dockerfile:1
FROM node:24-bookworm-slim
WORKDIR /app
COPY --chown=node:node server.mjs .
USER node
CMD ["node", "server.mjs"]
```

Save as `compose.yaml`.

```yaml
services:
  api:
    build: .
    ports: ["127.0.0.1:18080:8080"]
    healthcheck:
      test:
        - CMD
        - node
        - -e
        - "fetch('http://127.0.0.1:8080/ready').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"
      interval: 2s
      timeout: 3s
      retries: 10
  check:
    image: node:24-bookworm-slim
    depends_on:
      api:
        condition: service_healthy
    command:
      - node
      - -e
      - "fetch('http://api:8080/ready').then(r => r.text()).then(t => process.exit(t === 'ready' ? 0 : 1)).catch(() => process.exit(1))"
```

```sh
docker compose config --quiet
docker compose up --build --exit-code-from check
```

Expect `check` to exit 0 and Compose to stop the API. Change only the caller's URL to `/missing` to exercise the failing path. The API should become healthy and the caller should exit 1. For an interactive host check, run `docker compose up --build --wait api` and request `http://127.0.0.1:18080/ready`. Use `docker compose down` in this disposable project when finished.
