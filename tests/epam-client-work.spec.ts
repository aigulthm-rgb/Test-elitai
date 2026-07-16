import { test, expect } from '@playwright/test';

test.describe('EPAM site - Client Work navigation', () => {
  test('navigates to Client Work from Services menu', async ({ page }) => {
    // 1. Navigate to https://www.epam.com/
    await page.goto('https://www.epam.com/');

    // Ensure header is visible
    const servicesMenu = page.getByRole('link', { name: /Services/i });
    await servicesMenu.waitFor({ state: 'visible', timeout: 10000 });

    // 2. Select "Services" from the header menu
    await servicesMenu.hover();

    // 3. Click the "Explore Our Client Work" link.
    const exploreClientWork = page.getByRole('link', { name: /Explore Our Client Work/i });
    await exploreClientWork.click();

    // 4. Verify that the "Client Work" text is visible on the page.
    const clientWorkHeading = page.getByText('Client Work', { exact: false });
    await expect(clientWorkHeading).toBeVisible({ timeout: 10000 });
  });
});
