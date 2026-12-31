---
title: "A cart with two Remove buttons"
description: "Run a self-contained cart test and verify which request a button sends and which row is removed."
category: "Testing / Playwright"
tags: ["playwright", "e2e", "fixtures", "ci", "gpt-codex"]
---

# A cart with two Remove buttons

Save as `cart.spec.ts`. All requests for the reserved test origin are fulfilled by this spec. The local page mimics a cart whose rows share the same button label.

```ts
import { test, expect } from '@playwright/test';

test('removing the mug leaves the pen in the cart', async ({ page }) => {
  const deleted: string[] = [];
  await page.route('https://cart.invalid/**', async route => {
    const request = route.request();
    const path = new URL(request.url()).pathname;
    if (request.method() === 'DELETE') {
      deleted.push(path);
      await route.fulfill({ status: 204 });
      return;
    }
    if (path !== '/') {
      await route.fulfill({ status: 404 });
      return;
    }
    await route.fulfill({
      contentType: 'text/html',
      body: `<ul>
        <li>Pen <button data-id="pen">Remove</button></li>
        <li>Mug <button data-id="mug">Remove</button></li>
      </ul>
      <script>
        document.querySelectorAll('button').forEach(button => {
          button.onclick = async () => {
            const response = await fetch('/items/' + button.dataset.id,
                                         { method: 'DELETE' });
            if (response.ok) button.closest('li').remove();
          };
        });
      </script>`,
    });
  });

  await page.goto('https://cart.invalid/');
  const rows = page.getByRole('listitem');
  await expect(rows).toHaveCount(2);
  const mug = rows.filter({ hasText: 'Mug' });
  await mug.getByRole('button', { name: 'Remove' }).click();
  await expect(mug).toHaveCount(0);
  await expect(rows).toHaveText(['Pen Remove']);
  expect(deleted).toEqual(['/items/mug']);
});
```

Run `npx playwright test cart.spec.ts`. In this fixture, change only the mug's `data-id` to `pen`. The correct row still disappears, but the last assertion catches the wrong request. Restore the ID and confirm the test passes.

For a real cart, replace the HTML fixture with navigation to the seeded application. Register any response wait before the click and match both the request method and path. If a service worker handles requests, consider blocking it in a dedicated route-mocking project and testing worker behavior separately. [Network events](https://playwright.dev/docs/network)
