import type { Locator, Page } from '@playwright/test';
import type { Airport } from '../test-data/routes';

/**
 * The search form. By default the site rewords the origin, destination and date
 * labels and the search button on every load ("Starting point" / "Your origin",
 * "See fares" / "Let's go"), so those are located by role and order, not by text.
 */
export class HomePage {
  readonly oneWay: Locator;
  readonly origin: Locator;
  readonly destination: Locator;
  readonly departureDate: Locator;
  readonly returnDate: Locator;
  readonly adults: Locator;
  readonly children: Locator;
  readonly infants: Locator;
  readonly cabin: Locator;
  readonly searchButton: Locator;
  /** Footer text naming the layout in use, needed to replay a failure. */
  readonly layoutInfo: Locator;

  constructor(private readonly page: Page) {
    const main = page.getByRole('main');
    const airports = main.getByRole('combobox').filter({ hasText: '(DEL)' });
    const dates = main.locator('input[type="date"]');

    this.oneWay = main.getByRole('button', { name: 'One way' });
    this.origin = airports.nth(0);
    this.destination = airports.nth(1);
    this.departureDate = dates.nth(0);
    this.returnDate = dates.nth(1);
    this.adults = main.getByLabel('Adults');
    this.children = main.getByLabel('Children');
    this.infants = main.getByLabel('Infants');
    this.cabin = main.getByLabel('Cabin');
    this.searchButton = this.cabin.locator('xpath=following::button[1]');
    this.layoutInfo = page.getByText(/Test mode:/).last();
  }

  /** @param layout optional site layout, e.g. "v1" or "chaos-880594" */
  async goto(layout = process.env.LAYOUT) {
    await this.page.goto(layout ? `/#${layout}` : '/');
  }

  async selectRoute(from: Airport, to: Airport) {
    await this.origin.selectOption({ label: `${from.city} (${from.code})` });
    await this.destination.selectOption({ label: `${to.city} (${to.code})` });
  }

  async selectDepartureDate(isoDate: string) {
    await this.departureDate.fill(isoDate);
  }

  async search() {
    await this.searchButton.click();
  }

  /** The option currently chosen in a dropdown. */
  selected(dropdown: Locator) {
    return dropdown.locator('option:checked');
  }
}
