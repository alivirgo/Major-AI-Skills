---
name: abbreviated-git-status
description: "Read compact Git status, separate staged and unstaged edits, spot conflicts, and parse porcelain output safely across renames and unusual paths."
category: efficiency
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["git", "git-status", "porcelain", "token-optimization", "cli-automation", "agentic-coding"]
tools: ["claude", "cursor", "gemini", "codex", "lmstudio"]
---

# Read Git status before editing or committing

Run `git status --short --branch --untracked-files=normal` for an overview. Use `--untracked-files=all` when a directory summary could hide a file you intend to deliver. To check a subdirectory, add a pathspec such as `-- src/` and state that scope in the summary.

```text
## feature/cart...origin/feature/cart [ahead 1]
MM cart.ts
 M cart.test.ts
R  old name.md -> guide.md
?? fixtures/
```

Here the next ordinary commit would include the staged version of `cart.ts` and the rename. The later edits to `cart.ts`, changes to its test and the new fixtures still need review. The ahead count compares local refs. Check when the remote-tracking ref was last refreshed before describing the remote.

## Read both columns

For ordinary tracked paths, the first column compares the index with HEAD. The second compares the working tree with the index. A space means no change in that column. Keep leading spaces when copying the output.

| Code | Interpretation |
| --- | --- |
| `M ` or ` M` | A modification is staged or unstaged, respectively. |
| `MM` or `AM` | More edits followed the staged change or addition. Inspect both diffs. |
| `D ` or ` D` | A deletion is staged or exists only in the working tree. |
| `R ` or `C ` | Git detected a staged rename or copy. |
| `T` in either column | The file type changed, for example from a regular file to a symlink. |
| `??` or `!!` | Untracked or ignored. Use `--ignored` to request ignored paths. |

Conflicts have separate semantics. `DD`, `AU`, `UD`, `UA`, `DU`, `AA` and `UU` are unmerged. Run `git ls-files --unmerged` to inspect index stages. Full `git status` also reports an ongoing rebase, merge or cherry-pick and its next step.

For a partially staged file, compare `git diff --cached -- cart.ts` and `git diff -- cart.ts`. Staging the whole file could accidentally include someone else's later work. For a submodule, inspect the nested working tree as well as the recorded commit.

## Parse filenames without guessing

Use porcelain v2 with NUL delimiters in automation. This Python 3 helper returns branch headers and one record per path. In v2, a dot replaces the blank status column. The rename destination comes first and the original name follows as a separate NUL-delimited field. [Git status format](https://git-scm.com/docs/git-status)

```python
import os
import subprocess

def read_status(root):
    raw = subprocess.check_output([
        "git", "status", "--porcelain=v2", "--branch", "-z",
        "--untracked-files=all", "--renames",
    ], cwd=root)
    fields = iter(raw.split(b"\0"))
    branch, changes = {}, []
    for record in fields:
        if not record:
            continue
        kind = record[:1]
        if kind == b"#":
            key, value = record[2:].split(b" ", 1)
            branch[key.decode("ascii")] = os.fsdecode(value)
        elif kind in (b"?", b"!"):
            changes.append({"xy": kind.decode() * 2, "path": os.fsdecode(record[2:])})
        elif kind in (b"1", b"2", b"u"):
            parts = record.split(b" ", {b"1": 8, b"2": 9, b"u": 10}[kind])
            row = {"xy": parts[1].decode(), "path": os.fsdecode(parts[-1]),
                   "conflict": kind == b"u", "submodule": parts[2].decode()}
            if kind == b"2":
                row["original"] = os.fsdecode(next(fields))
            changes.append(row)
        else:
            raise ValueError(f"Unknown Git status record {kind!r}")
    return branch, changes
```

Check the helper in a scratch repository with a staged rename, an edited staged file, and an untracked filename containing spaces. Confirm that a both-added conflict returns one conflict record. Treat `branch.head` equal to `(detached)` and `branch.oid` equal to `(initial)` as valid states. An absent upstream field gives no ahead or behind count.
