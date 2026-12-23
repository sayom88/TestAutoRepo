import { test as base } from '@playwright/test';
import { FareResultsPage } from '../pages/FareResultsPage';
import { HomePage } from '../pages/HomePage';

type Pages = {
  homePage: HomePage;
  fareResultsPage: FareResultsPage;
};

export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  fareResultsPage: async ({ page }, use) => {
    await use(new FareResultsPage(page));
  },
});

export { expect } from '@playwright/test';
