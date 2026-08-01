/**
 * Single source of truth for locale/currency/date formatting.
 *
 * This package existed only as an empty scaffold (a `dist/.keep` file, no
 * `package.json`, no `src/`) — every app reimplemented `formatCurrency`
 * independently instead. One app (fuel-tracker) had no formatter at all and
 * rendered raw `₹{amount}` with no digit grouping; another two drifted to
 * different decimal precision and date-locale strings for the same kind of
 * value within a single app. Building this out doesn't retroactively migrate
 * every existing (now internally consistent) formatter, but it gives fuel-
 * tracker — and anything written from here on — one real implementation to
 * import instead of another one to invent.
 */

export const LOCALE = "en-IN";
export const CURRENCY = "INR";

/**
 * `₹1,23,456.00` — Indian digit grouping, 2 decimal places, always a
 * magnitude (direction is conveyed by surrounding label/color, not a sign on
 * the number itself, matching the convention already used across the apps
 * that do format money — CreditCards/Dashboard/StatementDetail/Transactions).
 */
export function formatCurrency(amount) {
  const value = Number(amount);
  return `₹${Math.abs(Number.isFinite(value) ? value : 0).toLocaleString(
    LOCALE,
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  )}`;
}

/**
 * `5 Jan 2026` — day-first, matching how every app that formats a date already
 * renders one (the one exception, expense-tracker's `insightsService.js`,
 * used `en-US` and has been corrected to call this convention directly).
 */
export function formatDate(value, options) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(LOCALE, {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...options,
  });
}
