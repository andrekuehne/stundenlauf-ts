/**
 * Date/time display helpers pinned to Berlin local time (MEZ/MESZ).
 *
 * Stored timestamps stay ISO 8601 UTC; these helpers are only for values shown to
 * people (UI labels, export footers), so the output never depends on the time zone
 * of the browser or machine that renders it.
 */

export const BERLIN_TIME_ZONE = "Europe/Berlin";

const berlinDateFormat = new Intl.DateTimeFormat("de-DE", {
  timeZone: BERLIN_TIME_ZONE,
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const berlinDateTimeFormat = new Intl.DateTimeFormat("de-DE", {
  timeZone: BERLIN_TIME_ZONE,
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function toValidDate(value: Date | string): Date | null {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** "13.12.2026" in Berlin time; unparseable input is returned unchanged. */
export function formatBerlinDate(value: Date | string): string {
  const date = toValidDate(value);
  return date ? berlinDateFormat.format(date) : String(value);
}

/** "13.12.2026, 14:30" in Berlin time; unparseable input is returned unchanged. */
export function formatBerlinDateTime(value: Date | string): string {
  const date = toValidDate(value);
  return date ? berlinDateTimeFormat.format(date) : String(value);
}

/** German-style export timestamp in Berlin time, e.g. "13.12.2026, 14:30 Uhr". */
export function formatExportTimestamp(value: Date): string {
  return `${formatBerlinDateTime(value)} Uhr`;
}
