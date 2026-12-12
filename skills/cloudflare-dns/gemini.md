---
title: "Cloudflare DNS diagnostics"
description: "Trace delegation, caching, proxy, and mail DNS differences."
category: "DNS & Edge Networking"
tags: ["cloudflare", "dns", "gemini", "diagnostics", "proxy", "ttl"]
---

# Trace a DNS discrepancy

Compare delegation, the Cloudflare authoritative answer, and the affected recursive resolver's answer. Record the query type and TTL at each hop. If only the recursive result is stale, inspect the remaining TTL or the cached negative response before editing the zone again.

- **SERVFAIL after a nameserver move.** Check the parent delegation and whether its DS record matches the DNSSEC configuration of the serving provider.
- **The returned IP differs from the dashboard.** Check whether the name or a related record is proxied. Compare the hostname over HTTPS when testing the web path.
- **A third-party CNAME validator cannot see the record.** Check flattening and proxy status, then verify what exact query type the validator expects.
- **Mail delivery failed after a change.** Inspect the MX priority and target first, then the target's address records. Check TXT records at the exact policy or selector name used by the mail provider.
