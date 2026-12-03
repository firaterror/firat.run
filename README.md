# firat — personal site

Next.js 16 (App Router, Cache Components) · Tailwind CSS 4 · Contentful · Motion

```bash
npm install
npm run dev        # http://localhost:3000
```

The site runs without any setup: until Contentful is configured, the blog serves one local
sample post (`lib/content.ts`).

## Editing

| What                                    | Where                       |
| --------------------------------------- | --------------------------- |
| Name, role, links, nav, companies list  | `lib/site.ts`               |
| Home intro                              | `app/page.tsx`              |
| Experience, projects, toolbox           | `app/work/page.tsx`         |
| Colors, type, prose styles              | `app/globals.css`           |

## Contentful

1. Create a space, then a content type with id **`post`**:

   | Field          | ID              | Type                      |
   | -------------- | --------------- | ------------------------- |
   | Title          | `title`         | Short text, required      |
   | Slug           | `slug`          | Short text, required, unique |
   | Excerpt        | `excerpt`       | Long text                 |
   | Published date | `publishedDate` | Date & time, required     |
   | Body           | `body`          | Rich text                 |
   | External URL   | `externalUrl`   | Short text (optional — for posts on Medium; they link out instead of getting a page) |

2. Copy `.env.example` to `.env.local` and fill in the Space ID and the **Content Delivery API**
   token (Settings → API keys).

3. Optional, for instant updates after publishing: Settings → Webhooks →
   `POST https://<domain>/api/revalidate` with header
   `x-revalidate-secret: <CONTENTFUL_REVALIDATE_SECRET>`, triggered on entry publish/unpublish.
   Without it, content refreshes within an hour.

In the rich text editor, a paragraph formatted entirely as `code` renders as a code block with a
copy button. H2/H3 headings get anchor links. Embedded images are served through `next/image`.

## Design notes

- One neutral ramp and no accent color: hierarchy comes from contrast, weight and spacing.
  Light and dark follow the system setting.
- Feedback on pointer-down (`.pressable`); the active nav pill moves on a critically damped
  spring; the mobile menu grows out of its button and shrinks back into it.
- Respects `prefers-reduced-motion`, `prefers-reduced-transparency` and `prefers-contrast`.
- Keys `1` `2` `3` switch sections.
- RSS at `/writing/feed.xml`, sitemap at `/sitemap.xml`.
