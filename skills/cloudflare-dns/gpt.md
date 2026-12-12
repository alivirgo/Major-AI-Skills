---
title: "Cloudflare DNS inspection and change previews"
description: "Inspect Cloudflare DNS records and preview API writes with cf."
category: "DNS & Edge Networking"
tags: ["cloudflare", "dns", "proxy", "ttl", "api-token", "gpt-codex"]
---

# Inspect and preview

Confirm the live zone and inspect all matching records. The first command returns the zone ID. The second returns one page. Keep stdout as JSON and read pagination metadata on stderr separately if the result spans pages.

~~~sh
cf zones list --name example.com
cf dns records list --zone example.com --name www.example.com --type A
dig @"${CF_AUTHORITATIVE_NS:?set the assigned nameserver}" www.example.com A +noall +answer
~~~

Set `CF_AUTHORITATIVE_NS` to one of the nameservers assigned to the zone. Match the returned record ID to the exact old value before preparing an edit. For a new record, preview the request with `--dry-run` and the actual zone ID. The preview works without credentials and performs no write.

~~~sh
cf dns records create --zone "$CF_ZONE_ID" \
  --body '{"type":"A","name":"preview.example.com","content":"192.0.2.10","proxied":false,"ttl":300}' \
  --dry-run
~~~

Use the real hostname and value when preparing the approved change. For a read-only audit, use a zone-scoped DNS Read token. Where an API script sends a write, parse both the HTTP status and the API result before reporting success. On an ambiguous network failure after creating a record, list the records again before retrying the create. [cf resource guide](https://developers.cloudflare.com/cf/get-started/resources/)
