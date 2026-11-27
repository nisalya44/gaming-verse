/** Date helpers. Everything is handled in UTC so server and browser agree. */
export const todayISO = () => new Date().toISOString().slice(0, 10);

const formatter = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options });

const full = formatter({ day: "numeric", month: "short", year: "numeric" });
const monthYear = formatter({ month: "long", year: "numeric" });
const dayMonth = formatter({ day: "numeric", month: "short" });

const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);
export const formatDate = (iso: string) => full.format(toDate(iso));
export const formatMonthYear = (iso: string) => monthYear.format(toDate(iso));
export const formatDayMonth = (iso: string) => dayMonth.format(toDate(iso));
export const yearOf = (iso: string) => iso.slice(0, 4);

export function daysUntil(iso: string, today: string) {
  return Math.round((toDate(iso).getTime() - toDate(today).getTime()) / 86_400_000);
}

export const formatRating = (rating: number | null) => (rating === null ? "Not rated" : rating.toFixed(1));
