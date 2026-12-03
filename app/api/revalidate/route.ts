import { revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";

/**
 * Contentful webhook target. In Contentful: Settings → Webhooks → add
 *   URL:     https://<your-domain>/api/revalidate
 *   Trigger: Entry publish / unpublish / delete
 *   Header:  x-revalidate-secret: <CONTENTFUL_REVALIDATE_SECRET>
 */
export async function POST(request: Request) {
  const secret = process.env.CONTENTFUL_REVALIDATE_SECRET;
  const given = Buffer.from(request.headers.get("x-revalidate-secret") ?? "");
  const expected = Buffer.from(secret ?? "");

  if (!secret || given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return Response.json({ ok: false }, { status: 401 });
  }

  revalidateTag("posts", "max");
  return Response.json({ ok: true });
}
