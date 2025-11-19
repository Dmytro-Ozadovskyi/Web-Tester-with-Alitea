import { test, expect } from '@playwright/test';

test('Verify Client Work page', async ({ page }) => {
  // Navigate to the EPAM website
  await page.goto('https://www.epam.com/');

  // Accept cookies
  await page.getByRole('button').first().click();

  // Select "Services" from the header menu
  await page.getByRole('link', { name: 'Services', exact: true }).click();

  // Click the "Explore Our Client Work" link
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Verify that the "Client Work" text is visible on the page
  await expect(page.getByText('Client Work')).toBeVisible();

  // Close the browser
  await page.close();
});