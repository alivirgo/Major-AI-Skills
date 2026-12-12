---
title: "Elasticsearch mapping and alias checks"
description: "Create a small disposable index and test alias-backed search."
category: "DevOps / Search"
tags: ["elasticsearch", "bulk", "ilm", "gpt-codex"]
---

# Verify a mapping with an actual query

Run this in Kibana Dev Tools on a disposable Elasticsearch cluster, using names that are unused there.

~~~text
PUT skill-events-v1
{
  "mappings": {
    "dynamic": "strict",
    "properties": {
      "message": { "type": "text" },
      "service": { "type": "keyword" }
    }
  },
  "aliases": { "skill-events": { "is_write_index": true } }
}

PUT skill-events/_doc/event-1?refresh=wait_for&require_alias=true
{ "message": "Cache primed successfully", "service": "web" }

GET skill-events/_search
{
  "query": {
    "bool": {
      "must": [{"match": {"message": "cache primed"}}],
      "filter": [{"term": {"service": "web"}}]
    }
  }
}
~~~

Expect document `event-1`. A write containing an undeclared field should be rejected. For a cutover after rebuilding an index, send the old alias removal and new alias addition in one `POST /_aliases` request. Set `must_exist: true` on the removal so a wrong old target fails the operation. Preserve any filter, routing, or write-index settings when transferring the alias. [Alias API](https://www.elastic.co/docs/api/elasticsearch/operation/operation-indices-update-aliases)
