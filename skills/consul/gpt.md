---
title: "Consul passing-only discovery"
description: "Exercise service registration and passing-only discovery against Consul 2.1.1."
category: "Service Discovery & Mesh"
tags: ["consul", "acl", "health-checks", "service-discovery", "gpt-codex", "connect"]
---

# Verify passing-only discovery

Use a disposable local Consul agent. Save this as `fixture.hcl`. The TTL check starts critical and becomes passing when updated. A real TTL check needs updates from the component responsible for the health signal.

~~~hcl
service {
  id      = "skill-demo-1"
  name    = "skill-demo"
  address = "127.0.0.1"
  port    = 8080

  check {
    id   = "skill-demo-ttl"
    name = "Fixture TTL"
    ttl  = "5m"
  }
}
~~~

~~~sh
consul services register fixture.hcl
curl -fsS 'http://127.0.0.1:8500/v1/health/service/skill-demo?passing=true'
curl -fsS -X PUT 'http://127.0.0.1:8500/v1/agent/check/pass/skill-demo-ttl'
curl -fsS 'http://127.0.0.1:8500/v1/health/service/skill-demo?passing=true'
~~~

The first result should be an empty array once catalog registration is visible. The second should contain service ID `skill-demo-1` after the health update reaches the catalog. Allow a short bounded wait for agent-to-catalog propagation. When loading definitions from the agent's config directory, run `consul validate` against the complete agent configuration. In production, pass the caller's authorized ACL token through its supported configuration and inspect the response headers for ACL filtering. [Consul health API](https://developer.hashicorp.com/consul/api-docs/health)
