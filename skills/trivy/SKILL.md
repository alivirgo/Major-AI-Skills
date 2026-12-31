---
name: trivy
description: "Use Trivy to check your own release images, dependency files and infrastructure configuration. Separate policy failures from scanner errors and verify fixes."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["trivy", "security", "cve", "container-scan", "iac", "sbom"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Trivy release checks

Use the version pinned in CI and record `trivy --version` with the report. The commands below target [Trivy 0.77.0](https://github.com/aquasecurity/trivy/releases/tag/v0.77.0). Capture the source revision or immutable image digest, platform, database timestamp, enabled scanners and any exception file. These details explain why two reports for the same tag may differ.

## Choose the artifact that answers the question

- **Which dependencies are declared?** Run `trivy fs --scanners vuln .` from the checked-out project root. Check that the expected lockfiles appear in the results.
- **What did we ship?** Use the final runtime image digest from the build. A multi-stage build can leave development dependencies behind or introduce additional packages in the last stage. For a multi-platform release, check each shipped platform.
- **What configuration will deploy?** Run `trivy config ./deploy` on the intended manifests. If templates are involved, check which values and overlays produced the rendered files.
- **Did confidential material enter the build context?** Use a separate restricted `trivy fs --scanners secret .` job on the project's own files. Treat the report as sensitive. Route confirmed exposures to the credential owner and track replacement independently of removing the file.

## Keep the evidence when CI blocks a build

Save this as `check_image.py` and pass the reviewed image reference as its argument. Run it in a fresh artifact directory per build. This example blocks high and critical package findings, including those awaiting a fix. Adjust the threshold to the project's policy. The explicit finding exit code lets a CI job report an unavailable registry separately.

```python
import json
import subprocess
import sys
from pathlib import Path

def check_image(image, report):
    if report.exists():
        raise FileExistsError("Use a fresh report path for each run")
    result = subprocess.run([
        "trivy", "image", "--scanners", "vuln",
        "--severity", "HIGH,CRITICAL", "--exit-code", "42",
        "--format", "json", "--output", str(report), image,
    ])
    if result.returncode not in (0, 42):
        raise RuntimeError(f"Scan incomplete, Trivy exited {result.returncode}")
    data = json.loads(report.read_text(encoding="utf-8"))
    if not data.get("ArtifactName"):
        raise ValueError("Report has no artifact identity")
    print("Release blocked by policy" if result.returncode else "Threshold passed")
    return result.returncode

if __name__ == "__main__":
    sys.exit(check_image(sys.argv[1], Path("trivy-high.json")))
```

Keep the JSON even when the job fails. It contains only the selected severities. If the team also needs an inventory, generate an SBOM separately for the same digest using `trivy image --format spdx-json --output sbom.spdx.json` followed by the image reference. [Reporting](https://trivy.dev/docs/latest/guide/configuration/reporting/)

## Review and close a finding

1. Match the package, installed version, affected path and advisory source. For an OS package, check the distribution's fixed version. For a language dependency, trace the lockfile back to the direct dependency that controls it.
2. Rebuild the affected stage. Check the new digest and rescan under the same policy. If the advisory persists, look for a second copy or a different platform. Record database updates between runs.
3. For a justified exception, record owner, reason, scope and review date. Pass `--ignorefile .trivyignore.yaml` explicitly for YAML rules. Limit the exception to the intended package or path and use `expired_at`. Compare the filtered result with the restricted raw report before accepting the rule. [Filtering](https://trivy.dev/docs/latest/guide/configuration/filtering/)

An empty report needs a coverage check. Confirm Trivy recognized the OS and expected package sources, the DB was available and the target was supported. Escalate an unsupported base image or failed DB refresh as an incomplete review.
