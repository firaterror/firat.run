import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "./icons";

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mb-12">
      <h1 className="text-[22px] leading-[1.25] font-semibold tracking-[-0.022em] text-balance text-fg">{title}</h1>
      {children && <div className="mt-2 text-[15px] text-pretty text-fg-2">{children}</div>}
    </header>
  );
}

export function Section({
  title,
  action,
  children,
  className = "",
}: {
  title: string;
  action?: { href: string; label: string };
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`mt-14 ${className}`}>
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-[13px] font-medium text-fg-3">{title}</h2>
        {action && (
          <Link href={action.href} className="pressable rounded text-[13px] text-fg-3 hover:text-fg">
            {action.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

/** Inline outbound link with a small arrow that nudges on hover. */
export function External({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center gap-0.5 text-fg-2 transition-colors hover:text-fg ${className}`}
    >
      {children}
      <ArrowUpRight className="text-fg-3 transition-transform duration-200 ease-out-quint group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-fg-2" />
    </a>
  );
}
