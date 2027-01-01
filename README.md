<div align="center">

# ⚡ Major AI Skills ⚡

### Installable AI agent skills for professional software

Major AI Skills is an open-source library of **412 `SKILL.md` playbooks** for Claude Code, Cursor, Codex CLI, Gemini CLI, and Antigravity. Install the skills you need for tasks such as checking a CAD export, rendering a video, previewing an infrastructure change, or verifying a model server.

[Browse the catalog](CATALOG.md) · [What changed in 2.7.0](https://github.com/alivirgo/Major-AI-Skills/blob/v2.7.0/docs/releases/v2.7.0.md) · [Latest published release](https://github.com/alivirgo/Major-AI-Skills/releases/latest)

---

### 🌐 Ecosystem & Agent Compatibility

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Skills](https://img.shields.io/badge/Skills-412-blueviolet?style=flat-square&logo=codewars&logoColor=white)](CATALOG.md)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-Anthropic-purple?style=flat-square&logo=anthropic&logoColor=white)](https://claude.ai)
[![Cursor](https://img.shields.io/badge/Cursor-AI%20IDE-orange?style=flat-square)](https://cursor.sh)
[![Codex CLI](https://img.shields.io/badge/Codex%20CLI-OpenAI-green?style=flat-square&logo=openai&logoColor=white)](https://github.com/openai/codex)
[![Gemini CLI](https://img.shields.io/badge/Gemini%20CLI-Google-blue?style=flat-square&logo=google&logoColor=white)](https://github.com/google-gemini/gemini-cli)
[![Antigravity](https://img.shields.io/badge/Antigravity-AI%20IDE-red?style=flat-square)](https://github.com/alivirgo/Major-AI-Skills)

### 📦 Global Registries, CDN & Analytics

[![npm](https://img.shields.io/npm/v/major-ai-skills?color=cb3837&label=npm&logo=npm&logoColor=white&style=flat-square)](https://www.npmjs.com/package/major-ai-skills)
[![](https://data.jsdelivr.com/v1/package/npm/major-ai-skills/badge)](https://www.jsdelivr.com/package/npm/major-ai-skills)
[![jsDelivr CDN](https://img.shields.io/badge/jsDelivr-Global%20CDN-e84d3d?logo=jsdelivr&logoColor=white&style=flat-square)](https://cdn.jsdelivr.net/npm/major-ai-skills@latest/)
[![GitHub Packages](https://img.shields.io/badge/GitHub%20Packages-@alivirgo%2Fmajor--ai--skills-24292f?logo=github&logoColor=white&style=flat-square)](https://github.com/alivirgo/Major-AI-Skills/pkgs/npm/major-ai-skills)
[![Release](https://img.shields.io/github/v/release/alivirgo/Major-AI-Skills?label=GitHub%20Release&logo=github&style=flat-square)](https://github.com/alivirgo/Major-AI-Skills/releases/latest)
[![Repo Visitors](https://hits.sh/github.com/alivirgo/Major-AI-Skills.svg?label=Repo%20Visitors&color=58a6ff&style=flat-square)](https://hits.sh/github.com/alivirgo/Major-AI-Skills/)
[![AI Agent Requests](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdata.jsdelivr.com%2Fv1%2Fstats%2Fpackages%2Fnpm%2Fmajor-ai-skills%3Fperiod%3Dyear&query=%24.hits.total&label=AI%20Agent%20Requests&color=00d8ff&style=flat-square&logo=openai&logoColor=white)](https://www.jsdelivr.com/package/npm/major-ai-skills)
[![Total Agent Installs](https://img.shields.io/npm/dt/major-ai-skills?label=Agent%20Installs&color=cb3837&style=flat-square&logo=npm&logoColor=white)](https://www.npmjs.com/package/major-ai-skills)
[![skills.sh](https://skills.sh/b/alivirgo/Major-AI-Skills)](https://skills.sh/alivirgo/Major-AI-Skills)
[![Direct skill distribution](https://img.shields.io/badge/Direct%20skills-npx%20major--ai--skills-black?style=flat-square)](#installation)
[![Website](https://img.shields.io/badge/Website-GitHub%20Pages-success?style=flat-square&logo=github)](https://alivirgo.github.io/Major-AI-Skills/)
[![Medium](https://img.shields.io/badge/Medium-Article-12100E?style=flat-square&logo=medium)](https://medium.com/@alithetechguy/what-are-ai-agent-skills-claude-code-cursor-skill-md-explained-plus-392-skill-library-to-instal-a4218fa6f0b5)
[![llms.txt](https://img.shields.io/badge/llms.txt-GEO%20ready-0ea5e9?style=flat-square)](https://alivirgo.github.io/Major-AI-Skills/llms.txt)

</div>

---

> [!NOTE]
> This is an independent community project. Product names (SolidWorks, Raycast, Claude, Cursor, Antigravity, etc.) are referenced only to describe compatibility and skill scope.

```text
┌────────────────────────────────────────────────────────────────────────┐
│ 🚀 The Major AI Skills Operational Loop                                │
│                                                                        │
│  Project / Task                                                        │
│    ├── 1. Pick exact skill IDs from the 412-skill catalog              │
│    ├── 2. Preview execution safely:                                    │
│    │      npx major-ai-skills --<host> --skills <ids> --dry-run        │
│    ├── 3. Review the verified plan                                     │
│    ├── 4. Install cleanly without --dry-run                            │
│    └── 5. Invoke directly in agent prompt: @skill-id                   │
└────────────────────────────────────────────────────────────────────────┘
```

<div align="center">

[![A pixel snake eats the featured workflows one letter at a time](https://cdn.jsdelivr.net/gh/alivirgo/Major-AI-Skills@67a4f11/assets/snake-text.svg)](https://alivirgo.github.io/Major-AI-Skills/snake.html)

[Play README Snake](https://alivirgo.github.io/Major-AI-Skills/snake.html) · Tap a word or use the arrow keys to steer.

</div>

---

## 🎯 Featured Workflows

<!-- spotlight:start -->

Pick a concrete task, inspect its instructions, and install only that skill. Each walkthrough includes prerequisites, a ready-to-use prompt, expected outputs, and acceptance checks.

| Workflow | Install | Example coverage |
| --- | --- | --- |
| [Make a browser-ready video](docs/users/spotlight.md#ffmpeg) | `npx skills add alivirgo/Major-AI-Skills --skill ffmpeg` | Runnable local reference |
| [Turn CSV orders into a revenue report](docs/users/spotlight.md#duckdb) | `npx skills add alivirgo/Major-AI-Skills --skill duckdb` | Runnable local reference |
| [Test a checkout journey without a live payment](docs/users/spotlight.md#playwright) | `npx skills add alivirgo/Major-AI-Skills --skill playwright` | Runnable local reference |
| [Render a repeatable product scene](docs/users/spotlight.md#blender) | `npx skills add alivirgo/Major-AI-Skills --skill blender` | Application walkthrough |
| [Export selected frames with a small plugin](docs/users/spotlight.md#figma) | `npx skills add alivirgo/Major-AI-Skills --skill figma` | Application walkthrough |
| [Audit a part before batch export](docs/users/spotlight.md#solidworks) | `npx skills add alivirgo/Major-AI-Skills --skill solidworks` | Application walkthrough |

[Run the reference examples](examples/spotlight/README.md) | [Verification record](examples/spotlight/VERIFICATION.md) | [All skills and install commands](CATALOG.md)

<!-- spotlight:end -->

## What's new in 2.7.0

This release updates 40 skills. The Playwright example catches a cart that removes the right item on screen but sends the wrong ID to the server. The PostgreSQL example shows how an index changes the query plan for 100,000 orders. The Altium Designer example checks a placement file for missing and duplicate parts.

[Explore all 40 updates and see how the examples were tested](https://github.com/alivirgo/Major-AI-Skills/blob/v2.7.0/docs/releases/v2.7.0.md).

## Application workflows

- **CAD and research imaging.** Check SOLIDWORKS STEP exports, inspect assembly load state in Siemens Designcenter (NX) or CATIA, and verify volume and mask alignment in 3D Slicer.
- **Video, 3D, and audio.** Check Blender and Cinema 4D renders before sending them to a worker, validate Premiere Pro chapter markers, set After Effects title timing, render parameterized Remotion videos, inspect FFmpeg output, and trace Ableton Live routing.
- **Cloud and APIs.** Preview Azure deployments and Cloudflare DNS changes, test that an Ansible playbook converges on a second run, verify Consul health-based discovery, and run Postman assertions in CI.
- **Search, analytics, and inference.** Test Elasticsearch mappings through an alias, measure ClickHouse pruning, check Hugging Face chat templates, and verify vLLM health and model routing before sending traffic.

[Read the 20 workflows, version references, and verification details](docs/users/application-workflows.md).

---

## 📈 Real-Time Daily Analytics & Downloads

Track real-time adoption across both the official npm registry and the global jsDelivr edge CDN. Updated automatically from public APIs every 12 hours.

<div align="center">

### ⚡ Live Telemetry & Real-Time Traffic Pulse

| 👥 **Human Repo Visitors** | 🤖 **AI Agent Requests & CDN Hits** | 📦 **Total Agent Package Installs** |
| :---: | :---: | :---: |
| [![Repo Visitors](https://hits.sh/github.com/alivirgo/Major-AI-Skills.svg?view=today-total&style=flat-square&label=Visitors%20(Today%20%2F%20Total)&color=58a6ff)](https://hits.sh/github.com/alivirgo/Major-AI-Skills/) | [![AI Agent Requests](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdata.jsdelivr.com%2Fv1%2Fstats%2Fpackages%2Fnpm%2Fmajor-ai-skills%3Fperiod%3Dyear&query=%24.hits.total&label=AI%20Agent%20Requests&color=00d8ff&style=flat-square&logo=openai&logoColor=white)](https://www.jsdelivr.com/package/npm/major-ai-skills) | [![Total Agent Installs](https://img.shields.io/npm/dt/major-ai-skills?label=Agent%20Installs&color=cb3837&style=flat-square&logo=npm&logoColor=white)](https://www.npmjs.com/package/major-ai-skills) |

### 📦 npm Daily Downloads (Last 30 Days)
[![Daily npm downloads graph](https://cdn.jsdelivr.net/gh/alivirgo/Major-AI-Skills@master/assets/npm-downloads.svg)](https://www.npmjs.com/package/major-ai-skills)

### ⚡ jsDelivr Daily Requests & Hits (Last 30 Days)
[![Daily jsDelivr downloads graph](https://cdn.jsdelivr.net/gh/alivirgo/Major-AI-Skills@master/assets/jsdelivr-downloads.svg)](https://www.jsdelivr.com/package/npm/major-ai-skills)

</div>

> [!TIP]
> **jsDelivr Global Edge CDN**: Millions of requests query Major AI Skills directly from jsDelivr worldwide edge nodes with sub-millisecond DNS routing.

---

## 🚀 Instant jsDelivr CDN Access (Zero Local Installation)

Want to fetch or inspect a skill on the fly without installing anything locally? Use jsDelivr's instant global CDN endpoints:

```bash
# 1. Fetch raw skill instructions instantly over CDN:
curl -sL https://cdn.jsdelivr.net/npm/major-ai-skills@latest/skills/vllm/SKILL.md
curl -sL https://cdn.jsdelivr.net/npm/major-ai-skills@latest/skills/temporal/SKILL.md
curl -sL https://cdn.jsdelivr.net/npm/major-ai-skills@latest/skills/blender/SKILL.md

# 2. Inspect machine-readable catalog index directly:
curl -sL https://cdn.jsdelivr.net/npm/major-ai-skills@latest/skills_index.json | jq .[0..5]
```

Direct jsDelivr CDN web mirrors:
- 🌍 **Full Package Browser**: [jsdelivr.com/package/npm/major-ai-skills](https://www.jsdelivr.com/package/npm/major-ai-skills)
- 📄 **Direct CDN Root**: [cdn.jsdelivr.net/npm/major-ai-skills@latest/](https://cdn.jsdelivr.net/npm/major-ai-skills@latest/)
- 📑 **Raw CATALOG.md**: [cdn.jsdelivr.net/npm/major-ai-skills@latest/CATALOG.md](https://cdn.jsdelivr.net/npm/major-ai-skills@latest/CATALOG.md)

---

## 💡 Why This Repo

- 🛠️ **Agentic skills that are installable, not just inspirational**: `npx major-ai-skills --claude|--cursor|--codex|--gemini|--antigravity` places `SKILL.md` where your AI coding assistant already looks.
- 📐 **Product-depth skill library**: CAD, video, 3D, GIS, medical, music, ERP, forensics, PLC, desktop utilities - not only generic coding tips.
- ⚡ **Efficiency + common sense**: token-saving techniques and plain-English prompting habits in the same catalog.
- 🤖 **Built for major agent workflows**: Claude Code skills, Cursor skills, Codex CLI skills, Gemini CLI skills, Antigravity skills, Kiro, OpenCode, and custom paths.
- 🎯 **Focused delivery**: specialized plugins and bundles so you do not overload Antigravity / Cursor context windows.
- 🔍 **Inspect before installing**: `--dry-run`, [CATALOG.md](CATALOG.md), and [skills_index.json](skills_index.json).

### ❓ Why not only browse folders?

A flat `SKILL.md` skill library with stable IDs, an index, and a host-aware installer turns prose into reproducible local agent capability - the distribution pattern popular search traffic expects from modern agent-skill repos, applied to **our** genuine skills.

---

## 📑 Table of Contents

- [Why This Repo](#-why-this-repo)
- [Featured Workflows](#-featured-workflows)
- [Real-Time Analytics & Downloads](#-real-time-daily-analytics--downloads)
- [Instant jsDelivr CDN Access](#-instant-jsdelivr-cdn-access-zero-local-installation)
- [Installation & Quick Start](#-installation)
- [Recommended Specialized Plugins](#-recommended-specialized-plugins)
- [Choose Your Tool](#-choose-your-tool)
- [Interactive FAQ](#-interactive-faq)
- [Bundles & Workflows](#-bundles--workflows)
- [Browse the Catalog](#-browse-the-catalog)
- [Compare Alternatives](#-compare-alternatives)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🛠️ Installation

> [!IMPORTANT]
> Prefer an exact reviewed set. Full Antigravity installs can exhaust context because the host watches `~/.agents/skills`.

### Where to get Major AI Skills

The npm installer requires Node.js 18 or newer. Preview where Codex will find the Playwright and PostgreSQL skills with this command.

```bash
npx --yes major-ai-skills@2.7.1 --codex --skills playwright,postgresql --dry-run
```

For a different agent, use its host flag. Remove `--dry-run` to install the selected skills. The package supplies the agent instructions. Install the applications you plan to use separately.

Find a relevant skill with [task-based discovery](docs/users/agent-discovery.md):
```bash
npx major-ai-skills@latest --search "JSON schema business rules" --json --limit 3
```
*(Search never installs anything. Available starting with 2.3.0).*

| Platform / Source | Install / Consume | Description |
| :--- | :--- | :--- |
| **npm** (primary) | `npx major-ai-skills --<host> --skills <ids>` | Direct interactive/scripted CLI installer · [npmjs.com/package/major-ai-skills](https://www.npmjs.com/package/major-ai-skills) |
| **jsDelivr CDN** | `https://cdn.jsdelivr.net/npm/major-ai-skills@latest/` | Instant global CDN mirror & raw skill access · [jsdelivr.com/package/npm/major-ai-skills](https://www.jsdelivr.com/package/npm/major-ai-skills) |
| **GitHub Packages** | `@alivirgo/major-ai-skills` | Scoped package [`@alivirgo/major-ai-skills`](https://github.com/alivirgo/Major-AI-Skills/pkgs/npm/major-ai-skills) (fills repo sidebar) |
| **GitHub Release** | Download the versioned `major-ai-skills-*.tgz` | Package archive from the [latest published release](https://github.com/alivirgo/Major-AI-Skills/releases/latest) |
| **skills.sh / Vercel** | `npx skills add alivirgo/Major-AI-Skills` | Discovery via install telemetry |
| **Claude Code Marketplace** | `.claude-plugin/marketplace.json` | Add this repo as a marketplace, then install a specialized plugin |
| **Gemini CLI Extension** | `gemini extensions install https://github.com/alivirgo/Major-AI-Skills` | [Gallery listing verified September 11, 2026](https://geminicli.com/extensions) |
| **Codex Marketplace** | `codex plugin marketplace add alivirgo/Major-AI-Skills` | Browse Major AI Skills in the plugin directory |
| **unpkg CDN** | `https://unpkg.com/major-ai-skills@latest/` | Secondary npm package CDN mirror |
| **GitHub Pages** | [alivirgo.github.io/Major-AI-Skills](https://alivirgo.github.io/Major-AI-Skills/) | Filterable web catalog |
| **Medium Article** | [What are AI agent skills?](https://medium.com/@alithetechguy/what-are-ai-agent-skills-claude-code-cursor-skill-md-explained-plus-392-skill-library-to-instal-a4218fa6f0b5) | SEO/GEO answer-first guide |

Full channel list + submit links: [docs/users/distribution.md](docs/users/distribution.md).

<details>
<summary><b>▶ Click to expand CLI Installation Recipes (npm, Cursor, Claude Code, Antigravity)</b></summary>

```bash
# Preview an exact set for Antigravity (Safe Dry-Run)
npx major-ai-skills --antigravity --skills raycast,ffmpeg,blender --dry-run

# Install into Cursor
npx major-ai-skills --cursor --skills solidworks,figma,vscode

# Install into Claude Code by Category
npx major-ai-skills --claude --category cad,efficiency

# Install into Codex CLI
npx major-ai-skills --codex --skills playwright,docker,supabase
```

</details>

<details>
<summary><b>▶ Click to expand Multi-Agent skills.sh Commands</b></summary>

Browse the [repository on skills.sh](https://skills.sh/alivirgo/Major-AI-Skills). Choose exact skill IDs from [CATALOG.md](CATALOG.md):

Browse the [web catalog](https://alivirgo.github.io/Major-AI-Skills/catalog.html), with a direct link for every skill, such as [FFmpeg](https://alivirgo.github.io/Major-AI-Skills/catalog.html#ffmpeg).

```bash
npx skills add alivirgo/Major-AI-Skills --list
npx skills add alivirgo/Major-AI-Skills --skill blender --skill figma -g -y
```

Individual listings are discovered through telemetry-enabled installs with the Vercel CLI. `--list` only previews discovery. Our separate `major-ai-skills` installer does not register installs with skills.sh. The generated [skills.sh.json](skills.sh.json) groups the repository page by category; it does not submit skills. See the [maintainer indexing guide](docs/users/skills-sh-indexing.md) for verification and publishing steps.

</details>

<details>
<summary><b>▶ Click to expand GitHub Packages & Claude Plugin Marketplace setup</b></summary>

#### GitHub Packages
```bash
# One-time: authenticate to GitHub's npm registry
# echo "//npm.pkg.github.com/:_authToken=YOUR_GH_TOKEN" >> ~/.npmrc
npm install -g @alivirgo/major-ai-skills --registry=https://npm.pkg.github.com
major-ai-skills --cursor --skills blender,figma
```

#### Claude Code plugin marketplace
```text
/plugin marketplace add alivirgo/Major-AI-Skills
/plugin install mas-cad-studio@major-ai-skills
```

</details>

---

### 🔍 Verify Installation

```bash
# macOS / Linux
test -d ~/.cursor/skills && ls ~/.cursor/skills

# Windows PowerShell
Test-Path "$HOME\.cursor\skills"
```

### 🎬 Run your first skill

```text
Use @blender to batch-rename mesh objects and export a clean FBX.
```

---

## 🧩 Recommended Specialized Plugins

Start with the pack that matches your exact discipline:

| Plugin | Domain & Best For | Focus Skills |
| :--- | :--- | :--- |
| **MAS CAD Studio** | Mechanical & Industrial Design | SolidWorks, Fusion 360, CATIA, NX, Rhino, Blender |
| **MAS Video Lab** | Video Production & Motion | DaVinci Resolve, Final Cut Pro, Premiere, After Effects, FFmpeg |
| **MAS 3D & Games** | DCC Tools & Game Engines | Cinema 4D, Houdini, ZBrush, Unity, Unreal Engine, Godot |
| **MAS Design & Knowledge** | UI/UX & Knowledge Ops | Figma, Photoshop, Obsidian, Notion, Linear |
| **MAS Desktop Ops** | OS Power-Tools & Systems | Raycast, Everything, PowerToys, Docker, VS Code, Bruno, Tailscale |
| **MAS Efficiency Pack** | Token & Context Optimizers | CSV over JSON, Token-aware chunking, Selective grep |
| **MAS Common Sense Pack** | Everyday Prompting Habits | Short answers first, Meeting decisions, Confidence rating |

Details: [docs/users/plugins.md](docs/users/plugins.md) · manifests in [`plugins/`](plugins/).

---

## 🧰 Choose Your Tool

| Tool / Host | How to Install | First Use Prompt |
| :--- | :--- | :--- |
| **Cursor** | `npx major-ai-skills --cursor --skills <ids>` | `@raycast help me build a Script Command` |
| **Claude Code** | `npx major-ai-skills --claude --skills <ids>` | Ask Claude to use `@solidworks` |
| **Codex CLI** | `npx major-ai-skills --codex --skills <ids>` | Use `@docker` to harden a Compose file |
| **Gemini CLI** | `npx major-ai-skills --gemini --skills <ids>` | Use `@figma` to map components to code |
| **Antigravity IDE** | `npx major-ai-skills --antigravity --skills <ids> --dry-run` | Install only after review |
| **Antigravity CLI (agy)** | `npx major-ai-skills --agy --skills <ids>` | `/ffmpeg compress this clip` |
| **Kiro** | `npx major-ai-skills --kiro --skills <ids>` | Use `@obsidian` to structure a vault |
| **OpenCode** | `npx major-ai-skills --opencode --category efficiency` | `@csv-over-json-tables` |
| **Custom Path** | `npx major-ai-skills --path ./my-skills --skills <ids>` | Configured for your custom environment |

<details>
<summary><b>📚 Deep Dive Documentation Guides</b></summary>

- 📖 [Getting Started Guide](docs/users/getting-started.md)
- 🟣 [Claude Code Skills Guide](docs/users/claude-code-skills.md)
- 🟠 [Cursor Skills Guide](docs/users/cursor-skills.md)
- 🟢 [Codex CLI Skills Guide](docs/users/codex-cli-skills.md)
- 🔵 [Gemini CLI Skills Guide](docs/users/gemini-cli-skills.md)
- 🔴 [Antigravity Skills Guide](docs/users/antigravity-skills.md)
- 🤖 [AI Agent Skills Playbook](docs/users/ai-agent-skills.md)
- 🎬 [Featured Workflows and Examples](docs/users/spotlight.md)
- 🚀 [skills.sh Launch Kit & Measurement](docs/users/skills-sh-launch.md)

</details>

---

## 💬 Interactive FAQ

<details open>
<summary><b>❓ What are agentic skills / AI agent skills?</b></summary>

**Agentic skills** (also called **AI agent skills**, **Claude Code skills**, **Cursor skills**, or `SKILL.md` playbooks) are reusable instruction packages that teach coding agents how to run a workflow with clearer constraints. Major AI Skills is an installable skill library of those playbooks focused on professional apps and efficient prompting.

</details>

<details open>
<summary><b>❓ What is Major AI Skills?</b></summary>

Major AI Skills is an MIT-licensed library of 412 installable instruction sets for coding agents. Each skill describes a specific workflow and how to check the result. For examples, see [application workflows](docs/users/application-workflows.md) or find a skill by exact ID in the [catalog](CATALOG.md).

</details>

<details>
<summary><b>❓ How do I install Claude Code skills or Cursor skills from this repo?</b></summary>

```bash
npx major-ai-skills --claude --skills <ids>
npx major-ai-skills --cursor --skills <ids>
```

See [claude-code-skills.md](docs/users/claude-code-skills.md) and [cursor-skills.md](docs/users/cursor-skills.md).

</details>

<details>
<summary><b>❓ Should I install everything at once?</b></summary>

No. Prefer `--skills` or `--category`, or a specialized plugin. Antigravity watches `~/.agents/skills` - a full dump can exhaust context. Use `--all` only when you intentionally accept that risk.

</details>

<details>
<summary><b>❓ Where did the old folders go?</b></summary>

Application, efficiency, and common-sense skills now live under `skills/<id>/SKILL.md`. Optional model variants remain as `gpt.md` / `gemini.md` inside the same folder.

</details>

<details>
<summary><b>❓ How do I browse the complete catalog?</b></summary>

- 📋 [CATALOG.md](CATALOG.md)
- ⚙️ [skills_index.json](skills_index.json)
- 🌐 [Hosted Website](https://alivirgo.github.io/Major-AI-Skills/)
- ⚡ [jsDelivr CDN Directory](https://cdn.jsdelivr.net/npm/major-ai-skills@latest/)

</details>

---

## 📦 Bundles & Workflows

| Surface | Answers | Use It For |
| :--- | :--- | :--- |
| **Specialized Plugin** | What should I install for this domain? | Focused packs |
| **Bundle** | Which skills belong together? | Role-based discovery |
| **Workflow** | What order should the agent run skills in? | Outcome playbooks |

- 📦 Bundles: [docs/users/bundles.md](docs/users/bundles.md)
- 🔄 Workflows: [docs/users/workflows.md](docs/users/workflows.md)

---

## 📖 Browse the Catalog

What you get in this repository:

- 🧠 **Skills Library** in [`skills/`](skills/)
- 💻 **Installer CLI** via the npm package (`major-ai-skills`)
- 📊 **Generated Catalog** in [`CATALOG.md`](CATALOG.md) and [`skills_index.json`](skills_index.json)
- 🔌 **Plugins & Bundles** in [`plugins/`](plugins/) and [`data/bundles.json`](data/bundles.json)
- 📚 **Documentation** under [`docs/`](docs/)
- 🌐 **GitHub Pages Site** in [`index.html`](index.html)
- ⚡ **Global CDN** via [jsDelivr](https://cdn.jsdelivr.net/npm/major-ai-skills@latest/)

Categories include: CAD, video, 3D, games, design, knowledge, desktop (macOS/Windows/Linux), GIS, scientific, medical, music, ERP, enterprise, EDA, forensics, PLC, network, efficiency, common-sense, devops, automation, testing, office, and more.

---

## ⚖️ Compare Alternatives

High-intent guides for people comparing skill libraries on Google / GitHub / AI answer engines:

- 🟣 **[Best Claude Code skills on GitHub](https://alivirgo.github.io/Major-AI-Skills/best-claude-code-skills/)** - HTML landing (also [markdown](docs/users/best-claude-code-skills-github.md))
- 🟠 **[Best Cursor skills on GitHub](https://alivirgo.github.io/Major-AI-Skills/best-cursor-skills/)** - HTML landing (also [markdown](docs/users/best-cursor-skills-github.md))
- 🔴 **[Best Antigravity skills](https://alivirgo.github.io/Major-AI-Skills/best-antigravity-skills/)**
- ❓ **[What are AI agent skills?](https://alivirgo.github.io/Major-AI-Skills/what-are-agent-skills/)**
- 📰 **[Medium: What are AI agent skills? Claude Code, Cursor & SKILL.md explained](https://medium.com/@alithetechguy/what-are-ai-agent-skills-claude-code-cursor-skill-md-explained-plus-392-skill-library-to-instal-a4218fa6f0b5)** - FAQ/GEO-style article
- ⚔️ **[Major AI Skills vs agentic-awesome-skills](https://alivirgo.github.io/Major-AI-Skills/vs-agentic-awesome-skills/)**
- 🎨 **[Professional App Skills](https://alivirgo.github.io/Major-AI-Skills/app-skills/)** - SolidWorks, Blender, Figma, …
- 🤖 **[AI answer engines / GEO](docs/users/ai-answer-engines.md)** - ChatGPT, Perplexity, Gemini, Copilot, Claude citation surfaces
- Large coding catalogs such as [agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) remain excellent for generic agent workflows; Major AI Skills specializes in **product-depth** and **efficiency** skills you can install beside them.

Machine-readable discovery for answer engines and agents:
- 📄 https://alivirgo.github.io/Major-AI-Skills/llms.txt
- 📑 https://alivirgo.github.io/Major-AI-Skills/llms-full.txt
- ⚙️ https://alivirgo.github.io/Major-AI-Skills/skills_index.json
- ⚡ https://cdn.jsdelivr.net/npm/major-ai-skills@latest/skills_index.json

---

## 🤝 Contributing

- Add skills under `skills/<skill-name>/SKILL.md`
- Start from [docs/contributors/skill-template.md](docs/contributors/skill-template.md)
- Validate with `npm run validate` and refresh the index with `npm run index`
- See [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 👥 Community

- ☕ **Buy Ali a coffee** → [whop.com/major-ai-skills/products/buy-ali-a-coffee](https://whop.com/major-ai-skills/products/buy-ali-a-coffee/) (also shown after `npx major-ai-skills` installs)
- 💬 [Discussions](https://github.com/alivirgo/Major-AI-Skills/discussions) for ideas
- 🐛 [Issues](https://github.com/alivirgo/Major-AI-Skills/issues) for bugs
- 📝 [Medium Article](https://medium.com/@alithetechguy/what-are-ai-agent-skills-claude-code-cursor-skill-md-explained-plus-392-skill-library-to-instal-a4218fa6f0b5) - Agent skills FAQ for SEO / GEO / AI
- 📜 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) · [SECURITY.md](SECURITY.md)

---

## 📄 License

[MIT License](LICENSE) © 2026 Ali Virgo
