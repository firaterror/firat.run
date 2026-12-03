const short = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const long = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** "Dec 1" */
export const formatShortDate = (iso: string) => short.format(new Date(iso));

/** "December 1, 2026" */
export const formatLongDate = (iso: string) => long.format(new Date(iso));

export const yearOf = (iso: string) => new Date(iso).getUTCFullYear();

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}
