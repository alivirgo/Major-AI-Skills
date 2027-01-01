# Changelog

## 2.7.1

- Fixed the broken README animation on GitHub and npm. The snake eats the featured workflow titles as it moves across the terminal.
- [Play README Snake](https://alivirgo.github.io/Major-AI-Skills/snake.html) with the arrow keys or tap a word to steer. All 412 skills and the installer are unchanged from 2.7.0.

## 2.7.0

- Updated 40 of the 412 skills, including existing GPT and Gemini variants and bundled plugin copies.
- Added worked examples for Playwright browser tests and CI reports, Vitest timers, PostgreSQL query plans, Docker readiness, NGINX proxy settings and Git status parsing.
- Expanded guidance for CAD exports, CRM and ERP data changes, team workspaces, privacy reviews and incident response. [Release notes and verification details](https://github.com/alivirgo/Major-AI-Skills/blob/v2.7.0/docs/releases/v2.7.0.md)

## 2.6.0

- Updated 20 application skills for current tool releases, including CAD exchange, motion graphics and video delivery, infrastructure and API testing, analytics, and model inference.
- Added focused examples for scene and assembly state, idempotency, output formats, and service readiness. The [application workflow guide](docs/users/application-workflows.md) records which examples ran on real tools, fixtures, or mocks.
- Updated the README, site, package description, and discovery guides to help readers find the right workflow by product or task.

## 2.5.0 - 2026-10-23

- Deepened **50 more skills** across Days 6–10 of the skill improvement backlog (now **100/412** completed).
- Day 6: LangChain, LlamaIndex, OpenAI/Anthropic APIs, Qdrant, ChromaDB, Transformers, vLLM, MLflow, PyTorch — with `gpt.md` / `gemini.md`.
- Day 7: AWS/Azure/GCP CLIs, Terraform AWS, Pulumi, Ansible, Flux, Traefik, Consul, Nomad.
- Day 8: Django, Flask, Express, Spring Boot, Rails, Go services, Rust CLI, TypeScript, Prisma, GraphQL APIs.
- Day 9: Shopify, WordPress, Firebase, Vercel, Cloudflare DNS, Tailscale, WireGuard, Let's Encrypt, rclone, Packer.
- Day 10: Premiere, After Effects, Final Cut, LosslessCut, VEGAS, Cinema 4D, Houdini, Substance Painter, ZBrush, Photoshop (plugin mirrors updated where applicable).

## 2.4.2 - 2026-10-06

- Point terminal tip, npm `funding`, and README at the live Whop product: https://whop.com/major-ai-skills/products/buy-ali-a-coffee/
- Drop Buy Me a Coffee / `bmc.link` (not available for Pakistan payouts)

## 2.4.1 - 2026-10-06

- Terminal tip after install/search/list: Buy Ali a coffee → https://whop.com/major-ai-skills/products/buy-ali-a-coffee/
- npm `funding` field and README community link for the same Whop product URL (Pakistan-friendly payouts)

## 2.4.0 - 2026-10-06

- Deepened **50 high-impact skills** across Days 1–5 of the skill improvement backlog (AI workflow stubs, core DevOps, data platforms, app/automation stack, and creative/CAD/video tools).
- Day 1: production-grade rewrites for RAG retrieval audits, eval datasets, JSON contracts, prompt regression gates, cost/latency benchmarks, citation verification, PII redaction, human handoff, injection boundary tests, and tool replay.
- Days 2–5: ops-hardened rewrites with `gpt.md` / `gemini.md` variants for Docker/K8s/Terraform/CI/observability, databases & messaging, Next.js/React/Stripe/Playwright/n8n, and Blender/Unity/FFmpeg/Figma/CAD/Remotion (plus plugin mirrors where applicable).
- Added tracked backlog at `docs/skill-improvement-backlog.md` (412 skills / 10 per day).
- Synchronized Claude, Codex, Gemini, and plugin manifest versions with the npm release.

## 2.3.0 - 2026-09-11

- Added read-only task search with bounded JSON results, category filtering, and exact install commands.
- Added discovery regression tests and weekly public aggregate adoption snapshots.
- Prepared marketplace submission materials with explicit review evidence and evaluation gaps.
- Synchronized all marketplace and Gemini versions with the npm release.

## 2.2.0 - 2026-09-11

- Added ten focused AI workflow skills: evaluation datasets, RAG retrieval audits, JSON contracts, citation verification, PII redaction, injection boundary testing, tool replay, prompt regression gates, cost/latency benchmarks, and human handoff contracts.
- Expanded the canonical catalog from 392 to 402 skills and added the MAS AI Workflows plugin for Claude Code and Codex.
- Synchronized plugin bundles with canonical content and added native Codex marketplace manifests, publisher metadata, and CI drift checks.
- Added a crawlable web catalog with per-skill anchors and corrected current release/download links.
- Included marketplace manifests, plugin bundles, and Gemini extension metadata in npm archives.

## 2.1.1 - 2026-09-01

- Added a daily npm-download graph to the GitHub and npm package README.
- Added an automated workflow that refreshes the graph every 12 hours.

## 2.1.0 - 2026-08-26

### Added

- **100 new skills** (catalog 292 -> 392): cloud/devops (Kubernetes, Terraform, Helm, GitHub Actions, AWS/GCP/Azure CLIs, ...), data/ML (Postgres, Redis, Pandas, Spark, Hugging Face, ...), web/mobile (Next.js, FastAPI, React, Flutter, ...), and SaaS/security (Stripe, Jira, Salesforce, Semgrep, CodeQL, ...)
- Gemini CLI extension manifest (gemini-extension.json) and distribution docs

### Changed

- README, site, and llms.txt skill counts updated to 392
- Package version bump for npm + GitHub Packages + GitHub Release

## 2.0.0 - 2026-08-26

### Highlights

- **Installable skill library**: flat `skills/<id>/SKILL.md` layout compatible with Claude Code, Cursor, Codex CLI, Gemini CLI, and Antigravity
- **CLI**: `npx major-ai-skills` with `--dry-run`, `--skills`, `--category`, and host flags
- **Catalog**: `CATALOG.md` + `skills_index.json` for humans and machines
- **Plugins & bundles**: specialized packs for CAD, video, 3D, design, desktop utilities, devops tools, token efficiency, and common-sense habits
- **SEO + GEO**: high-intent docs, `llms.txt` / `llms-full.txt`, FAQ JSON-LD, AI-crawler-friendly `robots.txt`
- **New product skills**: Blender, Unity, Unreal, Premiere, After Effects, Photoshop, Figma, Obsidian, Notion, VS Code, Docker, Excel, n8n, Linear, Slack, Remotion, Playwright, Supabase

### Breaking

- Old paths `efficiency ai skills/` and `common sense ai skills/` are replaced by flat `skills/<id>/` entries (`category: efficiency` | `common-sense`)
- Per-app `claude_skill.md` is now canonical `SKILL.md` (optional `gpt.md` / `gemini.md` retained)

## 1.x

Prior releases shipped nested category folders and GitHub Pages catalog only (pre-installer).
