---
title: "Review a support attachment"
description: "Inspect screenshots, PDFs and shared traces for visible, hidden and contextual identifiers."
category: "AI Workflows / Privacy"
tags: ["pii", "redaction", "gemini", "privacy-review"]
---

# Review a support attachment

First decide whether the recipient needs an image. For a failed notification, the event sequence and error code often answer the question. Omit the screenshot if it adds no evidence.

For a necessary screenshot, work from a copy. Check the browser address bar, tab titles, account menu, avatars, notification popups, side panels and reflected identifiers in error text. Keep enough surrounding detail to show the failure. Use an irreversible redaction operation on the export and reopen it in a separate viewer.

For PDFs, verify text selection, search, annotations, attachments, document properties and any OCR layer. A rectangle over a name can leave selectable text underneath. Search for a distinctive synthetic marker in a test file to validate the export process. For an image, check the filename, embedded metadata and any thumbnail.

Compare the artifact with its caption and ticket together. A generalized job title in one and a small office location in the other can identify a person. Report the affected page or region and category. Keep the identifier out of the report.
