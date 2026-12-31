---
name: trello
description: "Find and move Trello cards and map board-specific labels and custom fields with REST v1."
category: productivity
risk: safe
source: self
source_type: self
date_added: "2026-08-26"
tags: ["trello", "kanban", "boards", "butler", "productivity", "claude"]
tools: ["claude", "cursor", "gemini", "codex"]
---

# Trello

Use the Trello /1 API and check the authentication requirements for each endpoint. Some card operations are restricted by the app authentication type. [Trello REST API](https://developer.atlassian.com/cloud/trello/rest/api-group-cards/)

## Locate the card and target
Resolve card, board, and list IDs and verify whether any are closed. Treat the short number on a card as board-local. When moving cards across boards, check how labels, members, and custom fields should map. Fetch option IDs from the destination board instead of inferring them from visible text.

## Move or edit
For a single card, use PUT /1/cards/{id} with the destination idList. Use the endpoint's documented positioning rules if exact order matters. For list-type custom field items, set idValue to the option ID. Confirm the remote state after a timeout before creating a card or posting another comment.

## Verify
Use two boards with a list named Done and a similarly named custom field. Move one test card and read its idBoard, idList, and custom field items. Check the expected membership and checklist content. [Custom field guide](https://developer.atlassian.com/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)
