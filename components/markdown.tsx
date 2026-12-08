import type { Element, ElementContent } from "hast";
import type { ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { slugify } from "@/lib/format";
import { CopyButton } from "./copy-button";

/** Plain text of a hast node, for heading ids and the copy button. */
const textOf = (node: ElementContent | Element | undefined): string =>
  !node ? "" : node.type === "text" ? node.value : "children" in node ? node.children.map(textOf).join("") : "";

function Heading({ as: Tag, node, children }: { as: "h2" | "h3"; node?: Element; children: ReactNode }) {
  const id = slugify(textOf(node));
  return (
    <Tag id={id} className="group relative">
      <a
        href={`#${id}`}
        aria-hidden
        tabIndex={-1}
        className="absolute top-0 -left-5 hidden w-5 font-normal text-fg-3 no-underline! opacity-0 transition-opacity group-hover:opacity-100 sm:block"
      >
        #
      </a>
      {children}
    </Tag>
  );
}

// The page title is the only h1, so Markdown headings shift to h2 and below.
const components: Components = {
  h1: ({ node, children }) => <Heading as="h2" node={node}>{children}</Heading>,
  h2: ({ node, children }) => <Heading as="h2" node={node}>{children}</Heading>,
  h3: ({ node, children }) => <Heading as="h3" node={node}>{children}</Heading>,
  h4: ({ node, children }) => <Heading as="h3" node={node}>{children}</Heading>,
  pre: ({ node, children }) => {
    const code = textOf(node).replace(/\n$/, "");
    return (
      <figure className="group/code relative rounded-xl border border-line bg-surface">
        <div className="absolute top-1.5 right-1.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover/code:opacity-100 sm:focus-within:opacity-100">
          <CopyButton text={code} />
        </div>
        <pre>{children}</pre>
      </figure>
    );
  },
  a: ({ href = "", children }) => {
    const external = /^https?:\/\//.test(href);
    return (
      <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
      </a>
    );
  },
  img: ({ src, alt = "" }) => {
    if (typeof src !== "string" || !src) return null;
    // Contentful's Markdown editor inserts images as //images.ctfassets.net/...
    const url = src.startsWith("//") ? `https:${src}` : src;
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt={alt} loading="lazy" decoding="async" className="h-auto w-full" />;
  },
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
};

/** Renders a post written in Markdown. Raw HTML in the source shows as text and never runs. */
export function Markdown({ source }: { source: string }) {
  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {source}
      </ReactMarkdown>
    </div>
  );
}
