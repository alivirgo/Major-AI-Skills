# Where to publish / discover Major AI Skills

Channels you can use from this repo. Status reflects what is already live vs what needs one more step.

For current Claude, Gemini, and Codex checks, see the [September 11 marketplace audit](marketplace-readiness.md). Gemini's gallery listing is confirmed; Claude/OpenAI official-directory approval is not. Local fixes must be pushed before GitHub installs receive them.

## Live now (done from this workspace)

| Channel | How users get it | Status |
| --- | --- | --- |
| **npm** | `npx major-ai-skills` | Live - https://www.npmjs.com/package/major-ai-skills |
| **GitHub Packages** | `@alivirgo/major-ai-skills` | Live + public - repo Packages sidebar |
| **GitHub Release** | Versioned package archive | [Latest release](https://github.com/alivirgo/Major-AI-Skills/releases/latest) |
| **GitHub Pages** | Browse + SEO landings | Live - https://alivirgo.github.io/Major-AI-Skills/ |
| **Claude self-marketplace** | `/plugin marketplace add alivirgo/Major-AI-Skills` | Ready (`.claude-plugin/marketplace.json`) |
| **skills.sh** | `npx skills add alivirgo/Major-AI-Skills` | Live via GitHub; ranking grows with installs |
| **GitHub Discussions** | Q&A / discovery pages | Enabled |
| **Gemini CLI gallery** | Topic `gemini-cli-extension` + `gemini-extension.json` | Manifest added; crawler indexes daily after push |
| **Medium** | SEO/GEO explainer article | Live - [What are AI agent skills?](https://medium.com/@alithetechguy/what-are-ai-agent-skills-claude-code-cursor-skill-md-explained-plus-392-skill-library-to-instal-a4218fa6f0b5) |

## Ready to submit (manual click / PR)

| Channel | Action | Link |
| --- | --- | --- |
| **Claude community marketplace** | Maintainer submission and review; not official curation | https://claude.ai/settings/plugins/submit |
| **top-agent-skills.com** | Curated listing | Submission packet: [top-agent-skills-submission.md](top-agent-skills-submission.md) · email curator `aviv@alon.email` (site repo is private) |
| **VoltAgent awesome-agent-skills** | PR after usage matures (they reject brand-new) | https://github.com/VoltAgent/awesome-agent-skills |
| **awesome-claude-skills** | PR under Individual Skills | https://github.com/travisvn/awesome-claude-skills |
| **awesome-claude-code** | PR under Agent Skills | https://github.com/hesreallyhim/awesome-claude-code |
| **localskills.sh** | Account + `localskills publish` | https://docs.localskills.sh/getting-started/ |
| **AI Skillstore** | Security-reviewed marketplace | https://skillstore.io / https://github.com/aiskillstore/marketplace |
| **Product Hunt / Show HN / r/ClaudeAI** | Launch posts | Manual |

## Install / sync tools (no separate "publish" - they consume GitHub)

```bash
# Vercel skills CLI (skills.sh telemetry)
npx skills add alivirgo/Major-AI-Skills --skill blender -g -y

# SkillKit (44 agents)
npx skillkit install alivirgo/Major-AI-Skills

# Gemini CLI extension install
gemini extensions install https://github.com/alivirgo/Major-AI-Skills

# Our installer (any host)
npx major-ai-skills --cursor|--claude|--codex|--gemini|--antigravity --skills <ids>
```

## CDN mirrors of the npm package (automatic)

- https://cdn.jsdelivr.net/npm/major-ai-skills@latest/
- https://unpkg.com/major-ai-skills@latest/

## Repo checklist for discovery

- [x] Generated `skills.sh.json` category groups for canonical skills (`npm run index`)
- [ ] Publish the configuration on the default branch and verify live skill listings using the [skills.sh indexing guide](skills-sh-indexing.md)
- [x] Public repo + MIT + Release + Pages
- [x] Topics (20) including agent-skills / claude-code / cursor / gemini
- [x] `AGENTS.md`, `.claude-plugin/*`, `gemini-extension.json`
- [x] `llms.txt` / `llms-full.txt` for answer engines
- [ ] Push uncommitted marketplace + Gemini files so remotes see them
- [ ] Official Claude directory submission
- [ ] Awesome-list PRs once stars/installs exist

## Publish a release to npm

1. Update the package and lockfile versions, changelog, and release notes. Run `npm run validate`, `npm run index:check`, `npm run marketplaces:check`, and `npm test`.
2. Inspect the archive from `npm pack`. Push the release commit and create a GitHub draft targeting that commit. Attach the archive and check that the draft tag matches the package version.
3. Publish the GitHub release to start the `Publish npm Package` workflow. It runs the release checks again and authenticates through [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/). The trusted publisher for `major-ai-skills` must allow `npm publish` from `alivirgo/Major-AI-Skills` using `publish-npm.yml`.
4. After the workflow succeeds, run `npm view major-ai-skills dist-tags.latest` and `npx --yes major-ai-skills@latest --search ffmpeg --json --limit 1` to verify the public version and installer.

The GitHub Packages mirror is separate. Maintainers update it with `node tools/scripts/publish-github-packages.js`.
