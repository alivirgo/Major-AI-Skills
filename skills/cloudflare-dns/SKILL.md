---
name: cloudflare-dns
description: "Manage Cloudflare DNS records and delegation with the cf CLI or API v4, and verify proxy status, mail routing, and DNS changes."
category: network
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["cloudflare", "dns", "cdn", "records", "ttl", "proxy", "dnssec", "api-token"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Cloudflare DNS

Cloudflare DNS is a hosted service. These examples use [DNS record API v4](https://developers.cloudflare.com/api/dns/records/) and **Cloudflare CLI 1.1.0**. Check the installed CLI with `cf --version`. Use the workflow already managing the zone, including Terraform if it owns the records.

1. Confirm the account, zone ID, and delegation. Find the record by type and fully qualified name, then identify the individual record ID and value. Multiple A, AAAA, MX, or TXT records can legitimately share a name. Keep the old content, TTL, priority, proxy status, and any settings needed to reverse the specific change.
2. Check what the record does before setting `proxied`. Proxying applies to eligible A, AAAA, and CNAME records. Mail hosts used by MX records generally need DNS-only answers. At a name with multiple A or AAAA records, Cloudflare treats the set as proxied if any of them are proxied. Proxied records normally use Auto TTL, which defaults to 300 seconds.
3. For a targeted API edit, use the record ID with `PATCH /zones/{zone_id}/dns_records/{record_id}` and send only intended fields. Check the response and read the record back. If a batch changes several records, plan for intermediate DNS answers while the changes propagate.
4. Compare the Cloudflare authoritative answer with a recursive resolver. A proxied hostname normally returns Cloudflare addresses, and flattening can turn a CNAME lookup into address answers. For a web cutover, check the hostname over HTTPS after validating DNS so origin and certificate failures are visible.

[Proxy status](https://developers.cloudflare.com/dns/proxy-status/) · [Record batches](https://developers.cloudflare.com/dns/manage-dns-records/how-to/batch-record-changes/) · [CLI and authoritative checks](gpt.md)
