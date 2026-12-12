---
title: "Ansible run diagnostics"
description: "Trace Ansible 15 and core 2.22 failures through inventory, transport, variables, check mode, and handlers."
category: "Infrastructure Automation"
tags: ["ansible", "diagnostics", "inventory", "idempotency", "vault"]
---

# Ansible run diagnostics

Start with the first failing task, target or delegated host, and message. Record the controller's core version and whether the command used check mode. A recap summarizes the outcome and usually omits the evidence needed to fix it.

| Signal | Next evidence |
| --- | --- |
| No hosts matched | Compare the inventory graph with the play pattern and limit. Check that the inventory plugin loaded and returned the expected groups. |
| `UNREACHABLE` | Identify the connection plugin, resolved host, remote user, and jump host. Reproduce the connection to one target and inspect a redacted verbose trace. |
| SSH succeeds but a module fails to start | Check the target Python path, module requirements, and escalation context. For Windows, check the configured transport, PowerShell environment, and collection. |
| A role or module resolves differently in CI | Compare the collection search paths and installed versions from inside the execution environment. An identical short module name can resolve differently across projects. |
| Preview succeeds but apply fails | Check whether the task supports check mode, whether a prior task registered data only on apply, and whether the real config validator ran. Use one disposable target to reproduce. |
| A handler runs every time | Find the task that notified it and inspect why it reported a change. Check for unstable templates, commands that always report changes, or outside processes rewriting the file. |
| Vault decryption fails | Check the selected Vault identity, encrypted file, and mounted credential source. Use a redacted trace and keep the Vault password out of the transcript. |

When an upgrade changes log output, check core 2.22 secret masking before fixing parsers that expected the old placeholder. Avoid sharing unreviewed `--diff`, `-vvv`, or `ansible-inventory --host` output from secret-bearing runs. [Secret masking](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_secret_masking.html)
