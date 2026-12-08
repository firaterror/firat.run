// Single source of truth for everything personal on the site.
// Edit here, not in components.

export const site = {
  name: "Firat Yilmaz",
  firstName: "Firat",
  role: "Security researcher & developer",
  location: "Ottawa, Canada",
  timeZone: "America/Toronto",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Firat Yilmaz is a security researcher and developer in Ottawa. He finds vulnerabilities for companies like Spotify and Sony, and builds full-stack products with Next.js.",
  email: "firathc00@gmail.com",
} as const;

export const nav = [
  { href: "/", label: "Home", shortcut: "1" },
  { href: "/writing", label: "Writing", shortcut: "2" },
  { href: "/work", label: "Work", shortcut: "3" },
  { href: "/bookmarks", label: "Bookmarks", shortcut: "4" },
] as const;

export const links = [
  { label: "HackerOne", href: "https://hackerone.com/error?type=user" },
  { label: "GitHub", href: "https://github.com/firaterror" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/firattt" },
  { label: "Email", href: `mailto:${site.email}` },
] as const;

/** The few names shown on the home and work pages. */
export const acknowledgedBy = [
  "Spotify",
  "Sony",
  "Sephora",
  "Hugging Face",
  "Lichess",
] as const;

/** Every program that acknowledged or paid for a report. Shown on /acknowledgments, sorted A–Z. */
export const acknowledgments = [
  "Buildium",
  "Calendly",
  "Cameo",
  "Chegg",
  "Cloud Imperium Games",
  "Colourbox ApS",
  "Compass",
  "Dice",
  "Duolingo",
  "Flat",
  "Harry's",
  "Highnote",
  "Hugging Face",
  "Jotform",
  "Lichess",
  "MANSCAPED",
  "Naked Wines",
  "Overwolf",
  "Pipedrive",
  "Printful",
  "Replit",
  "Scratch",
  "Sephora",
  "Sony",
  "Spotify",
  "Trendyol",
  "Trustpilot",
  "Typeform",
] as const;
