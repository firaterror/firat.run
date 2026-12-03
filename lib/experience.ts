import { cacheLife } from "next/cache";

/** First bug bounty report. Everything that says "N years" counts from here. */
export const securityStart = new Date("2022-01-01T00:00:00Z");

const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** Whole years of security research, recomputed daily so the site never goes stale. */
export async function getSecurityYears() {
  "use cache";
  cacheLife("days");

  const now = new Date();
  let years = now.getUTCFullYear() - securityStart.getUTCFullYear();
  const beforeAnniversary =
    now.getUTCMonth() < securityStart.getUTCMonth() ||
    (now.getUTCMonth() === securityStart.getUTCMonth() && now.getUTCDate() < securityStart.getUTCDate());
  if (beforeAnniversary) years -= 1;

  return { years, word: words[years] ?? String(years) };
}
