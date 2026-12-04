import Link from "next/link";
import { PostList } from "@/components/post-list";
import { External, Section } from "@/components/ui";
import { getPosts } from "@/lib/content";
import { getSecurityYears } from "@/lib/experience";
import { acknowledgedBy, links } from "@/lib/site";

const highlights = [
  { href: "/work#sistem", title: "Sistem", detail: "AI sales-execution SaaS", meta: "" },
  { href: "/work#security", title: "Security research", detail: "HackerOne & disclosure programs", meta: "2022 — now" },
  { href: "/work#education", title: "Algonquin College", detail: "Computer Engineering", meta: "2027" },
];

export default async function Home() {
  const posts = (await getPosts()).slice(0, 5);
  const { word: years } = await getSecurityYears();

  return (
    <>
      <h1 className="max-w-[30ch] text-[24px] leading-[1.25] font-semibold tracking-[-0.024em] text-balance text-fg sm:text-[26px]">
        I find security vulnerabilities, and build software that holds up.
      </h1>

      <div className="mt-6 space-y-4 text-[15.5px] leading-[1.7] text-pretty text-fg-2">
        <p>
          I’m Firat, a Computer Engineering student at Algonquin College in Ottawa. I have over {years} years of hands-on manual penetration testing experience
          and have reported vulnerabilities to more than 30 companies through bug bounty and disclosure programs. My primary areas of focus include XSS,
          race conditions, IDOR, broken object-level authorization, and account takeovers.
        </p>
        <p>
          Knowing how things break changed how I build them. Lately that’s{" "}
          <Link href="/work#sistem" className="link">
            Sistem
          </Link>
          , an AI sales-execution product where I built auth, onboarding, billing and admin on Next.js,
          Supabase and Stripe.
        </p>
      </div>

      {/* The sidebar carries these on desktop. */}
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[14px] lg:hidden">
        {links.map((l) =>
          l.href.startsWith("http") ? (
            <External key={l.label} href={l.href}>
              {l.label}
            </External>
          ) : (
            <a key={l.label} href={l.href} className="text-fg-2 transition-colors hover:text-fg">
              {l.label}
            </a>
          ),
        )}
      </div>

      <Section title="Acknowledged by" action={{ href: "/acknowledgments", label: "View all" }}>
        <p className="text-[15px] leading-[1.7] text-fg-2">
          {acknowledgedBy.map((name, i) => (
            <span key={name}>
              <span className="text-fg">{name}</span>
              {i < acknowledgedBy.length - 1 && <span className="px-2 text-fg-3">·</span>}
            </span>
          ))}
          <span className="text-fg-3"> and more than 25 others</span>
        </p>
      </Section>

      <Section title="Writing" action={{ href: "/writing", label: "All writing" }}>
        <PostList posts={posts} />
      </Section>

      <Section title="Work" action={{ href: "/work", label: "More" }}>
        <ul>
          {highlights.map((h) => (
            <li key={h.title}>
              <Link
                href={h.href}
                className="pressable -mx-2.5 flex items-baseline gap-6 rounded-lg px-2.5 py-2 hover:bg-hover active:bg-active"
              >
                <span className="min-w-0 flex-1">
                  <span className="text-[15px] font-[450] text-fg">{h.title}</span>
                  <span className="ml-2 hidden text-[14px] text-fg-3 sm:inline">{h.detail}</span>
                </span>
                {h.meta && <span className="nums shrink-0 text-[13px] text-fg-3">{h.meta}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
