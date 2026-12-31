---
name: docker
description: "Build Docker images with BuildKit, configure Compose health checks and debug failed builds, container networking and persistent storage."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["docker", "dockerfile", "compose", "buildkit", "containers", "supply-chain", "healthcheck"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Docker

Check `docker context show` before changing anything. A shell on a laptop can point at a remote daemon. Record `docker version`, `docker compose version` and the target OS and CPU architecture. The examples use Linux containers and the Compose specification. [Engine 29.10.2](https://docs.docker.com/engine/release-notes/29/) · [Compose 5.8.1](https://github.com/docker/compose/releases/tag/v5.8.1)

## Find the first failing step

| Symptom | First useful check |
| --- | --- |
| Client works but server is unavailable | Verify the active context, daemon and socket permissions before editing a Dockerfile. |
| Build fails on COPY | Compare the build context root and .dockerignore entries with the source paths. The Dockerfile's directory can differ from the context. |
| Image works alone but fails under Compose | Inspect the effective entrypoint, command, user and mounts. A bind mount can hide files already present in the image. |
| API works on the host but a sibling gets connection refused | Use the service name and container port from the caller. Ensure the server listens on a container interface reachable by peers. |
| A redeploy appears to lose data | Compare the project name and actual mounted volume with the last known-good deployment. Preserve both volumes while investigating. |

## Build and prove one request

Use the [Node example](gpt.md) to check a build in a disposable directory. For an existing app, inspect the manifest, lockfile, build command and runtime entry point. Copy dependency manifests before changing source files. If the application needs compilation, compile in a builder stage and copy only the runnable output and runtime dependencies into the final stage.

Keep local credentials out of the build context. Pass build-only credentials through a BuildKit secret mount and use a runtime secret for the running service. Keep secrets out of command arguments, image metadata and copied files. [Build secrets](https://docs.docker.com/build/building/secrets/)

Run `docker compose config --quiet` with the same project, files and profiles as the intended launch. Inspect the image's effective user and run a real request through the published port. For a release, record the tested digest, platform and health result. Verify each target architecture separately when native modules are involved.

## Decide what “ready” means

Use `service_healthy` for a dependency with a meaningful probe and `service_completed_successfully` for a required one-shot migration. Starting a database process, accepting connections and having the required schema are different milestones. The application still needs bounded reconnect behavior after startup. See [Compose diagnostics](gemini.md) and [startup order](https://docs.docker.com/compose/how-tos/startup-order/).
