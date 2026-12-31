---
name: gitignore-respecting-search
description: "Search a repository with ripgrep or Git, include the right tracked and untracked files, and explain missing matches caused by ignore rules."
category: efficiency
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["ripgrep", "grep-search", "gitignore", "search-filtering", "token-optimization", "agent-runtime"]
tools: ["claude", "cursor", "gemini", "codex", "lmstudio"]
---

# Find a symbol without searching build output

Start at the directory you intend to search. `git rev-parse --show-toplevel` identifies the repository root. The examples use flags shared by ripgrep 15.2 and 16.0. Check `rg --version` and `rg --type-list` if the installed tool behaves differently. [ripgrep releases](https://github.com/BurntSushi/ripgrep/releases)

## Choose the file set

| Question | Command |
| --- | --- |
| Which visible files mention a literal? | `rg -l -F -- 'account.id' .` |
| Where does the TypeScript source use it? | `rg -n -F -t ts -- 'account.id' src` |
| Which hidden workflow files run a command? | `rg --hidden -n -F -- 'npm ci' .github/workflows` |
| What does the tracked working tree contain? | `git grep -n -F -e 'account.id' -- .` |
| What was staged for commit? | `git grep --cached -n -F -e 'account.id' -- .` |
| Which files are tracked or untracked and visible to Git? | `git ls-files --cached --others --exclude-standard` |

Use `-F` for punctuation that should match literally. The `--` in ripgrep examples keeps a search like `--dry-run` from becoming an option. For a regular expression, omit `-F` and quote the pattern for the shell. Start with matching paths, then inspect focused lines. `--max-count 5` limits matching lines per file. It can still return thousands of lines across a large tree.

## A file you expected is missing

1. Check spelling, working directory and case. Run `rg --files src` without the type filter to see whether the file is even a candidate.
2. For an omitted path, try `git check-ignore -v --no-index -- src/generated/client.ts`. The result names a Git pattern that would match even if the file is tracked. Check tracked status separately with `git ls-files -- src/generated/client.ts`.
3. Inspect nested `.ignore` and `.rgignore` rules, hidden directories and symlinks. Use `rg --debug --files src` to see filtering decisions. Git and ripgrep consult different sets of rules.
4. To inspect a specific ignored file deliberately, pass its path explicitly. To include hidden source across a tree, use `--hidden -g '!.git'`. Keep dependency and generated paths excluded when irrelevant. Directories named `dist` or `node_modules` need an applicable rule to be skipped.

If the search is empty, report the scope and filters. A normal ripgrep search exits 1 on no matches and 2 on errors. In particular, a permissions error can leave partial matches in stdout. [Filtering guide](https://github.com/BurntSushi/ripgrep/blob/master/GUIDE.md) · [Git ignore diagnostics](https://git-scm.com/docs/git-check-ignore)

## Use the result from Python

For automation, preserve paths with spaces, newlines and non-ASCII characters. This helper collects only filenames and raises on an incomplete search. Pass a directory as `root`.

```python
import os
import subprocess

def matching_paths(root, literal):
    if not literal:
        raise ValueError("Provide a nonempty search term")
    result = subprocess.run(
        ["rg", "--no-config", "--files-with-matches", "--null",
         "--fixed-strings", "--", literal, "."],
        cwd=root, capture_output=True,
    )
    if result.returncode == 1:
        return []
    result.check_returncode()
    return [os.fsdecode(p) for p in result.stdout.split(b"\0") if p]
```

Try a tracked file, an untracked file with a space in its name, and an ignored generated copy, all containing the same literal. The first two should appear. A missing literal should return an empty list.
