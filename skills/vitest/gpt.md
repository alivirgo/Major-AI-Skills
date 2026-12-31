---
title: "Test a debounce without sleeping"
description: "Exercise the last-call-wins behavior of a debounce function with fake timers and include untested files in coverage."
category: "Testing / Vitest"
tags: ["vitest", "coverage", "mocks", "gpt-codex"]
---

# Test a debounce without sleeping

Save as `src/search.ts` in a scratch project. The function delays the most recent search until the input has been quiet for 250 ms.

```ts
export function makeSearch(send: (term: string) => void) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (term: string) => {
    clearTimeout(timer);
    timer = setTimeout(() => send(term), 250);
  };
}
```

Save this as `src/search.test.ts`. The second call comes 100 ms after the first. At 349 ms the first timer would already have fired if cancellation were broken.

```ts
import { afterEach, expect, test, vi } from 'vitest';
import { makeSearch } from './search';

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
});

test('debounce sends only the latest term after 250 quiet ms', async () => {
  vi.useFakeTimers();
  const send = vi.fn();
  const search = makeSearch(send);

  search('po');
  await vi.advanceTimersByTimeAsync(100);
  search('post');
  await vi.advanceTimersByTimeAsync(249);
  expect(send).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  expect(send).toHaveBeenCalledTimes(1);
  expect(send).toHaveBeenCalledWith('post');
});
```

Run `npx vitest run src/search.test.ts`. Temporarily omit `clearTimeout(timer)` in the scratch function to confirm the early-call assertion catches the bug. Restore it before measuring coverage.

## Cover files the tests missed

Use a matching version of `@vitest/coverage-v8`. The example was checked with Vitest 5.1.2. In a scratch project, save the ESM configuration as `vitest.config.mts`. In an existing project, merge these options into its Vitest configuration, preserving any Vite plugins and aliases. A standalone Vitest configuration takes precedence over a Vite configuration.

```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.test.ts', 'src/**/*.d.ts'],
      reporter: ['text', 'lcov'],
    },
  },
});
```

Run `npx vitest run --coverage`. Look for `search.ts` in `coverage/lcov.info`. The terminal summary may omit fully covered files. Add an unimported source file in the scratch project to check that it appears with zero coverage. Set project thresholds from the reviewed baseline. [Coverage](https://vitest.dev/guide/coverage.html)
