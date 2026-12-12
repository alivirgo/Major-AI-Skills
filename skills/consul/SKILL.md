---
name: consul
description: "Operate Consul service registration and discovery, health checks, ACLs, service mesh intentions, and Raft quorum."
category: devops
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["consul", "hashicorp", "service-discovery", "service-mesh", "acl", "kv", "health-checks", "connect"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Consul

Use **Consul 2.1.1** as the current release reference. Record the agent and server versions, datacenter, and namespace or partition where supported. Review the 2.1 upgrade guide before enabling feature-gated changes in a mixed-version deployment. [2.1.1 release](https://github.com/hashicorp/consul/releases/tag/v2.1.1) · [2.1 upgrade guide](https://developer.hashicorp.com/consul/docs/upgrade/instructions/upgrade-to-2-1-x)

- Identify whether the caller uses DNS, the HTTP health catalog, or a service mesh upstream. Registration, passing health, ACL visibility, and permission to connect are separate conditions.
- Register a stable instance ID with a check that reflects readiness for the traffic being sent. The check runs from its configured agent context. Verify its destination there. Use the passing health endpoint with the same scope and ACL identity as the consumer.
- For mesh failures, compare service identities, proxies, upstream configuration, intentions, and protocol. Verify that the connection actually traverses the intended proxy before changing policy.
- Check Raft peers and leadership before changing server membership. Retain a majority and use the documented upgrade sequence. Take and verify snapshots according to the deployment's recovery procedure. Avoid putting credentials into Consul KV.

See [the discovery check and TTL fixture](gpt.md) and [diagnostics](gemini.md).
