---
title: "Ansible local convergence test"
description: "Use Ansible 15.1.0 to validate a template, preview a change, and check that a second apply converges."
category: "Infrastructure Automation"
tags: ["ansible", "playbooks", "check-mode", "idempotency", "templates"]
---

# Ansible local convergence test

Run this in a disposable project directory on a supported Ansible controller. Create `templates/` and `out/`. The example uses only built-in modules and writes one JSON file under the project. It requires Python on the local managed host, which is the same machine as the controller in this example.

Save as `site.yml`:

```yaml
---
- name: Install local service settings
  hosts: localhost
  connection: local
  gather_facts: false
  vars:
    ansible_python_interpreter: "{{ ansible_playbook_python }}"
    listen_port: 8080

  tasks:
    - name: Check the requested port
      ansible.builtin.assert:
        that:
          - listen_port is integer
          - listen_port >= 1
          - listen_port <= 65535
        fail_msg: "listen_port must be an integer from 1 to 65535"

    - name: Install validated settings
      ansible.builtin.template:
        src: settings.json.j2
        dest: "{{ playbook_dir }}/out/service.json"
        mode: "0644"
        validate: "{{ ansible_playbook_python | quote }} -m json.tool %s"
```

Save as `templates/settings.json.j2`:

```jinja2
{
  "listen_port": {{ listen_port | to_json }}
}
```

```sh
ansible-playbook -i localhost, site.yml --syntax-check
ansible-playbook -i localhost, site.yml --check --diff
ansible-playbook -i localhost, site.yml
ansible-playbook -i localhost, site.yml
```

On a fresh fixture, the preview predicts one changed task and leaves `out/service.json` absent. The first apply installs it. The second apply reports `changed=0`. To exercise the validator, introduce a JSON syntax error in the template, run a real apply, and confirm it fails while the installed file stays intact. The staged filename is substituted for `%s`. Ansible invokes the validator directly, so shell pipes and redirections in `validate` do not work. [Template module](https://docs.ansible.com/projects/ansible-core/2.22/collections/ansible/builtin/template_module.html)

## Adapt the test to a real role

Use a target with the same connection type, service package, validation binary, and privilege escalation as the deployment. Test the full handler path when the config changes, then run an unchanged apply and verify there is no reload. Validate service-wide configuration with a command that can read the complete candidate or an isolated configuration tree. A syntax check on a single fragment cannot catch interactions with the rest of the service configuration.

When core 2.22 is the first upgrade since 2.18 or earlier, test templating and conditionals under the current engine. Fix the source types and expressions that relied on implicit coercion. Keep a small staging run with the same variables and collections as the job. [Ansible porting guides](https://docs.ansible.com/projects/ansible/15/porting_guides/core_porting_guides.html)
