import type { Locator, Page } from '@playwright/test';
import type { Airport } from '../test-data/routes';

export class FareResultsPage {
  readonly modifySearch: Locator;
  readonly tripSummary: Locator;
  readonly selectButtons: Locator;
  /** One per flight, e.g. "₹6,369 per adult" */
  readonly fares: Locator;

  constructor(private readonly page: Page) {
    this.modifySearch = page.getByRole('button', { name: 'Modify search' });
    this.tripSummary = page.getByRole('complementary');
    this.selectButtons = page.getByRole('button', { name: 'Select', exact: true });
    this.fares = page.getByText('per adult', { exact: true }).locator('..');
  }

  routeHeading(from: Airport, to: Airport) {
    return this.page.getByRole('heading', { name: `${from.city} → ${to.city}`, exact: true });
  }

  /** The line under the heading: date, travellers and cabin. */
  searchDetails(date: string) {
    return this.page.getByRole('main').getByRole('paragraph').filter({ hasText: date });
  }
}
