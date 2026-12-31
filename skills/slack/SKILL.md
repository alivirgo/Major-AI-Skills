---
name: slack
description: "Find Slack conversations and threads and prepare or send authorized messages with the Slack Web API."
category: productivity
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["slack", "web-api", "block-kit", "bolt", "chatops", "events-api", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Slack

Slack Web API methods evolve independently. Check scopes and method limits for the current app class and installation. In particular, history and replies have tighter limits for some commercial apps outside the Marketplace. [History method](https://docs.slack.dev/reference/methods/conversations.history/)

## Resolve the conversation
Record the workspace and channel ID. A display name can be duplicated across workspaces or changed after the integration is deployed. Store message timestamps as strings. To reply to a thread, use the parent's ts as thread_ts. Check history or replies according to whether the task concerns top-level messages or a thread.

## Prepare or send
Show message text, destination, and thread context for drafts. Send only when authorized. Include accessible fallback text when posting Block Kit content. Inspect the API's ok field because an HTTP 200 can contain an error. Follow Retry-After on 429 responses and confirm what happened before replaying an ambiguous message write.

## Verify
Check the channel and message timestamp in the response. Get a permalink or read back the parent thread where the permissions allow. Test against two channels with similar names and a thread with an existing reply. [Post message](https://docs.slack.dev/reference/methods/chat.postMessage/)
