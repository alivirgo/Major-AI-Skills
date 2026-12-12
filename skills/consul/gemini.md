---
title: "Consul discovery and mesh diagnostics"
description: "Distinguish missing registration, unhealthy service, ACL filtering, and mesh denial."
category: "Service Discovery & Mesh"
tags: ["consul", "gemini", "diagnostics", "acl", "raft", "health-checks"]
---

# Diagnose from the consumer's vantage point

- **The catalog returns no passing instances.** Compare the unfiltered service health result with the passing-only result in the same datacenter. Inspect service and node checks.
- **A UI user sees instances the client cannot see.** Use the caller's scope and identity. Check `X-Consul-Results-Filtered-By-ACLs` on health responses before changing the registration.
- **HTTP discovery works but DNS is empty.** Inspect the client's DNS forwarding path, domain and datacenter suffix, DNS TTL, and DNS agent token.
- **Discovery works but the connection fails.** Check the advertised address and port, then the relevant proxy listeners, intentions, and service identity when using mesh.
- **Leadership changes repeatedly.** Collect peer and server logs from the same time window. Compare network reachability and disk latency before touching Raft membership.
