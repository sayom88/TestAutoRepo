export const timeZone = process.env.TIMEZONE || 'Asia/Kolkata';

/** Today's date in the configured time zone, wherever the test runs (CI machines use UTC). */
export function today() {
  const now = new Date();
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('en-GB', { timeZone, ...options }).format(now);

  const day = part({ day: 'numeric' });
  const year = part({ year: 'numeric' });
  return {
    /** Value for a date input, e.g. 2026-12-23 */
    iso: `${year}-${part({ month: 'numeric' }).padStart(2, '0')}-${day.padStart(2, '0')}`,
    /** As shown on the results page, e.g. 23 December 2026 */
    long: `${day} ${part({ month: 'long' })} ${year}`,
  };
}
