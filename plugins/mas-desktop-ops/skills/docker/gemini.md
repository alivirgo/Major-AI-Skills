---
title: "Read a Compose failure"
description: "Diagnose Compose startup order, DNS, mounts and health checks using bounded evidence."
category: "Container Build & Local Orchestration"
tags: ["docker", "gemini", "log-diagnostics", "healthcheck", "compose"]
---

# Read a Compose failure

Start in the directory used to launch the project. Include its original `-p` and `-f` arguments when applicable. Substitute actual service names for `api` and `check`.

```sh
docker compose ps --all
docker compose logs --tail 60 --timestamps api check
docker compose port api 8080
```

For a running Node caller, use `docker compose exec check node -e "require('node:dns').lookup('api', console.log)"`. A one-shot caller may have exited already. Inspect its exit status and logs before recreating anything.

- **No address** — Compare service names, aliases and networks. Different Compose projects typically create separate default networks.
- **Address but refused connection** — Check whether the server binds only to loopback and whether the caller used the host port by mistake.
- **Health check exits 127** — Verify that the executable exists in the final image. Minimal runtimes frequently omit curl and a shell.
- **Healthy but the application fails** — Test the path with the same database user and schema as the application. A shallow probe can pass while a migration is pending.
- **Permission denied on a mount** — Compare the process UID and GID with the mounted directory's owner and write mode. Check for read-only mounts before changing permissions.

When sharing output, extract just the relevant status, port and timestamp. Full inspect dumps and expanded Compose configuration can reveal credentials.
