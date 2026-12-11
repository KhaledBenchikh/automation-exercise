import { test as base, expect } from '@playwright/test';

const adHosts = [
  'doubleclick.net',
  'googlesyndication.com',
  'googleadservices.com',
  'adservice.google.com',
];

export const test = base.extend<{ blockAds: void }>({
  blockAds: [
    async ({ context }, use) => {
      await context.route(
        (url) =>
          adHosts.some(
            (host) => url.hostname === host || url.hostname.endsWith(`.${host}`),
          ),
        (route) => route.abort(),
      );
      await use();
    },
    { auto: true },
  ],
});

export { expect };
