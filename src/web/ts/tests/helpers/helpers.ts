import type { Page } from '@playwright/test';

// TODO - https://github.com/Laurianne-M/convertor/issues/245
export const loadPage = async ({ page }: { page: Page })  => {
  await page.route('**/v1/**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        success: true,
        base: 'EUR',
        rates: {
          USD: 1.1,
          EUR: 1.0,
          GBP: 0.85,
          CAD: 1.60,
          BTC: 0.000015,
          XAU: 0.00042,
          XAG: 0.035
        }
      }),
    });
  });
  await page.goto('http://localhost:5174/');

  await page.selectOption('#baseCurrency', 'EUR');
  await page.selectOption('#desiredCurrency', 'USD');
}