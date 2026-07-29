import { test, expect } from '@playwright/test';

test('EPAM Services -> Explore Our Client Work displays Client Work page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1200 });
  await page.goto('https://www.epam.com/');

  const acceptAllCookiesButton = page.getByRole('button', { name: 'Accept All' });
  if (await acceptAllCookiesButton.isVisible().catch(() => false)) {
    await acceptAllCookiesButton.click();
  }

  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Services', exact: true })
    .nth(1)
    .click();

  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page).toHaveURL('https://www.epam.com/services/client-work');
  await expect(
    page.getByRole('heading', { name: 'Client Work', exact: true })
  ).toBeVisible();
});
