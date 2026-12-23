import { expect, test } from '../fixtures/test';
import { routes } from '../test-data/routes';
import { today } from '../utils/date';

test.describe('Fare search: one way, 1 adult, guest', () => {
  for (const { from, to } of routes) {
    test(`${from.code} to ${to.code} for today`, { tag: '@smoke' }, async ({ homePage, fareResultsPage }) => {
      const date = today();

      await test.step('Launch the booking website', async () => {
        await homePage.goto();
        await expect(homePage.origin).toBeVisible();
        const layout = await homePage.layoutInfo.textContent();
        test.info().annotations.push({ type: 'layout', description: layout?.trim() });
      });

      await test.step('Check the search is one way, 1 adult, Economy', async () => {
        await homePage.oneWay.click();
        await expect(homePage.returnDate).toBeDisabled();
        await expect(homePage.selected(homePage.adults)).toHaveText('1');
        await expect(homePage.selected(homePage.children)).toHaveText('0');
        await expect(homePage.selected(homePage.infants)).toHaveText('0');
        await expect(homePage.selected(homePage.cabin)).toHaveText('Economy');
      });

      await test.step(`Enter origin ${from.code} and destination ${to.code}`, async () => {
        await homePage.selectRoute(from, to);
        await expect(homePage.selected(homePage.origin)).toContainText(from.code);
        await expect(homePage.selected(homePage.destination)).toContainText(to.code);
      });

      await test.step(`Select today's date, ${date.iso}`, async () => {
        await homePage.selectDepartureDate(date.iso);
        await expect(homePage.departureDate).toHaveValue(date.iso);
      });

      await test.step('Submit the search', async () => {
        await homePage.search();
      });

      await test.step('Fare results match the search', async () => {
        await expect(fareResultsPage.routeHeading(from, to)).toBeVisible();
        await expect(fareResultsPage.modifySearch).toBeVisible();

        const details = fareResultsPage.searchDetails(date.long);
        await expect(details).toContainText('1 traveller');
        await expect(details).toContainText('Economy');
        await expect(fareResultsPage.tripSummary).toContainText(`${from.code} → ${to.code}`);
        await expect(fareResultsPage.tripSummary).toContainText('1 adult');

        await expect(fareResultsPage.selectButtons.first()).toBeEnabled();
        await expect(fareResultsPage.fares.first()).toHaveText(/₹[1-9][\d,]*\s*per adult/);
      });
    });
  }
});
