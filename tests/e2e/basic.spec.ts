import { test, expect } from '@playwright/test';

test('marketing landing pages render', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Start free diagnostic' })).toBeVisible();

  await page.goto('/french/tcf-canada');
  await expect(page.getByRole('heading', { name: /CLB/i })).toBeVisible();
});

test('onboarding flow collects preferences', async ({ page }) => {
  await page.goto('/onboarding');
  await page.getByRole('button', { name: /tcf canada/i }).click();
  await page.getByRole('radio', { name: 'CLB 8' }).check();
  await page.getByRole('button', { name: 'Continue to diagnostic' }).click();
  await expect(page).toHaveURL(/diagnostic/);
});
