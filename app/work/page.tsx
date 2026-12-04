import type { Metadata } from "next";
import type { ReactNode } from "react";
import { External, PageHeader, Section } from "@/components/ui";
import { getSecurityYears } from "@/lib/experience";
import { acknowledgedBy } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Security research, projects, education and tools.",
};

function Entry({
  id,
  when,
  title,
  subtitle,
  links,
  children,
}: {
  id?: string;
  when?: string;
  title: string;
  subtitle: ReactNode;
  links?: { label: string; href: string }[];
  children?: ReactNode;
}) {
  return (
    <article id={id} className="scroll-mt-20 border-t border-line py-6">
      <div className="flex items-baseline justify-between gap-6">
        <h3 className="text-[15px] leading-6 font-semibold tracking-[-0.01em] text-fg">{title}</h3>
        {when && <span className="nums shrink-0 text-[13px] text-fg-3">{when}</span>}
      </div>
      <p className="text-[14px] leading-6 text-fg-3">{subtitle}</p>
      {children && <div className="mt-3 space-y-3 text-[15px] leading-[1.7] text-pretty text-fg-2">{children}</div>}
      {links && (
        <div className="mt-4 flex gap-5 text-[13px]">
          {links.map((l) => (
            <External key={l.href} href={l.href}>
              {l.label}
            </External>
          ))}
        </div>
      )}
    </article>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-fg-3" aria-label="Built with">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

const toolbox = [
  ["Languages", "TypeScript, JavaScript, Python, SQL, GraphQL, HTML, CSS"],
  ["Frameworks", "React, Next.js, Node.js, Flask, Tailwind CSS"],
  ["Data", "PostgreSQL, Supabase, Firebase, MongoDB"],
  ["Tools", "Burp Suite, Git, Linux, Figma, Jira, OpenAI, Claude"],
] as const;

export default async function WorkPage() {
  const { years } = await getSecurityYears();
  return (
    <>
      <PageHeader title="Work">
        Half of it is breaking software, the other half is building it.
      </PageHeader>

      <Section title="Security" className="mt-0!">
        <Entry
          id="security"
          when={`2022 — now · ${years} yrs`}
          title="Independent security researcher"
          subtitle={
            <>
              <External href="https://hackerone.com/error?type=user">HackerOne</External> and vulnerability disclosure programs
            </>
          }
        >
          <p>
            Acknowledged and paid by more than 30 companies for vulnerabilities reported through their bug
            bounty and disclosure programs, including{" "}
            {acknowledgedBy.slice(0, -1).join(", ")} and {acknowledgedBy.at(-1)}.
          </p>
          <p>
            Findings include cross-site scripting, race conditions, broken object-level authorization, IDOR and
            account takeover.
          </p>
        </Entry>
        <Entry
          title="InfoSec Write-ups"
          subtitle="Technical writer"
          links={[{ label: "Medium", href: "https://medium.com/@fiirat" }]}
        >
          <p>Early write-ups on security research and vulnerability findings, from when I started bug hunting in high school.</p>
        </Entry>
      </Section>

      <Section title="Projects">
        <Entry
          id="sistem"
          title="Sistem"
          subtitle="Developer · AI sales-execution SaaS"
          links={[
            { label: "Live", href: "https://sistem-iota.vercel.app" },
            { label: "Source", href: "https://github.com/firaterror/sistem" },
          ]}
        >
          <p>
            Built the full stack: authentication, onboarding, billing and admin dashboards. Integrated the Meta
            Graph API for social platforms and Stripe for payments, on a Supabase backend using Postgres, Auth
            and row-level security. Added logging to catch failures before users did.
          </p>
          <Stack items={["Next.js", "TypeScript", "Supabase", "Stripe", "Meta Graph API", "Tailwind", "Vercel"]} />
        </Entry>
      </Section>

      <Section title="Education">
        <Entry
          id="education"
          when="2027"
          title="Algonquin College"
          subtitle="Computer Engineering, Computing Science · graduating May 2027"
        />
      </Section>

      <Section title="Toolbox">
        <dl className="border-t border-line">
          {toolbox.map(([k, v]) => (
            <div key={k} className="grid gap-x-6 border-b border-line py-3 sm:grid-cols-[7.5rem_1fr]">
              <dt className="text-[13px] leading-6 text-fg-3">{k}</dt>
              <dd className="text-[14px] leading-6 text-fg-2">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
