---
name: obsidian
description: "Edit Obsidian vaults while preserving Markdown links, note properties, and queries."
category: knowledge
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["obsidian", "dataview", "templater", "markdown", "uri-scheme", "pkm", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Obsidian

Use the public Desktop 1.15 series. The 1.16 builds are early access. Check the app and installer versions separately when diagnosing CLI behavior. [Release notes](https://obsidian.md/changelog/)

## Find the right note
Resolve the vault and exact folder-relative path. Two notes named Meeting.md can coexist. Use the app for renames with automatic link updates enabled. For filesystem edits, account for wikilinks, Markdown links, aliases, headings, block IDs, and embeds. Search for percent-encoded paths as well as ordinary paths.

## Edit properties and tables
Keep YAML types intact. A date, list of tags, and quoted wikilink can be interpreted differently. Try the change on one note in a duplicate vault. Check Properties and a Bases view afterward. A type change can silently remove a row from a filtered view.

## Verify a vault change
Use a fixture with duplicate basenames, an embedded image, and a notes table. Confirm each link opens the intended file. Run an automated append twice and check that the entry appears once. [Obsidian CLI](https://help.obsidian.md/cli)
