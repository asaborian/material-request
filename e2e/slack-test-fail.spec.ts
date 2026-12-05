import { expect, test } from '@playwright/test';

test('intentional failure for Slack notification check', () => {
  expect(true).toBe(false);
});
