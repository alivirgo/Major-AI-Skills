---
name: ansible
description: "Write and troubleshoot Ansible playbooks, roles, and inventory. Verify check mode, idempotency, rolling updates, collection resolution, and Vault handling."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["ansible", "playbooks", "roles", "collections", "vault", "check-mode", "idempotency", "inventory"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Ansible

Use **Ansible 15.1.0** and **ansible-core 2.22.1** as the current reference. The community package includes a curated collection set. A core-only controller needs the project's external collections installed separately. Check `ansible --version` for the actual core, Python, configuration, and search paths, and `ansible-galaxy collection list` for the available collection versions and locations. Core 2.22 requires Python 3.13–3.15 on the controller. [Release announcement](https://forum.ansible.com/t/release-announcement-ansible-community-package-15-1-0/46866) · [Python support matrix](https://docs.ansible.com/projects/ansible/latest/reference_appendices/release_and_maintenance.html)

## Confirm the inventory and execution environment

Use the same configuration, execution environment, inventory sources, and collection versions as the job you are changing. Check the groups with `ansible-inventory -i <inventory> --graph`. Run the actual playbook's `--list-hosts` with its intended `--limit` before applying. Check delegated tasks and inventory-changing tasks separately. A host limit bounds play targets and can still leave a task delegating work elsewhere.

Use fully qualified collection names in task files, and pin external collections that the project installs in `requirements.yml` or its execution environment. Keep environment-specific values in inventory variables and overridable role defaults with the role. When a value looks wrong, follow its actual source before adding another override.

## Make the play converge

- Use a module that expresses the final state when one exists. For commands, use `argv` to pass arguments directly. Give a mutating command a real state check or an appropriate `creates` or `removes` guard. Set `changed_when: false` for a read-only command. Changing the recap alone cannot make a write idempotent.
- Validate a configuration candidate before replacement when the service provides a suitable validator. Notify a handler from the task that changes the configuration and verify the service after the handler runs. Use `meta: flush_handlers` when a following health check needs to observe the reload in the same play.
- Run syntax checks and check mode against a controlled inventory, then apply to a disposable target and run it again. Check mode simulates only supported actions. Tasks that explicitly set `check_mode: false` can still run, and conditions based on registered results can behave differently. Use `--diff` only where the before and after content is safe to show.
- For a rolling update, choose `serial` and failure handling based on the service's availability requirements. Test the health check and failure path on one target before widening the rollout. Ansible does not automatically roll back earlier successful tasks or batches.

## Handle secrets on the controller

Use the project's Vault identities or credential store. Keep decrypted values out of diffs, inventory dumps, and debug output. Core 2.22 masks registered secrets in its output paths. Review custom callbacks that write to files or external systems and apply `mask_secrets()` to text they emit directly. Test with harmless fixture secrets when upgrading. [Check and diff mode](https://docs.ansible.com/projects/ansible-core/2.22/playbook_guide/playbooks_checkmode.html) · [Core 2.22 porting guide](https://docs.ansible.com/projects/ansible/15/porting_guides/porting_guide_core_2.22.html)

See [a local convergence test](gpt.md) for a full example and [run diagnostics](gemini.md) for connection, variable, and handler failures.
