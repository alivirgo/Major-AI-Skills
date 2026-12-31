---
name: vscode
description: "Configure VS Code workspace settings, tasks, debuggers, and remote development environments."
category: development
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["vscode", "extensions-api", "tasks", "launchjson", "settings", "cli", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Visual Studio Code

Use VS Code 1.150 Stable as the current baseline. Record code --version and whether the editor is connected to WSL, SSH, or a Dev Container. Extension versions and locations can differ from the desktop client. [1.150 release](https://code.visualstudio.com/updates/v1_150)

## Edit the right configuration
Inspect the .code-workspace file and the relevant folder's .vscode settings. Preserve JSON with Comments and unrelated launch or task entries. Use an explicitly named workspace folder in variable references for a multi-root workspace. Keep host-specific executable paths in user settings when collaborators use different platforms.

## Wire a task to a debugger
Check which host runs the build task and which hosts the debug adapter and target. Match preLaunchTask to the task label. For background tasks, provide a problem matcher that signals readiness. For an attached process, map local and remote source roots when the paths differ.

## Verify
Open the actual workspace, execute the task from the command palette, and start the named launch configuration. Confirm the debugger stops on a source breakpoint and the build exit code or errors reach Problems. Run shell commands in the same remote context to reproduce path failures. [Tasks](https://code.visualstudio.com/docs/debugtest/tasks)
