import Image from "next/image";
import { documentToReactComponents, type Options } from "@contentful/rich-text-react-renderer";
import { BLOCKS, INLINES, MARKS, type Block, type Document, type Inline, type Text } from "@contentful/rich-text-types";
import { Fragment, type ReactNode } from "react";
import { slugify } from "@/lib/format";
import { CopyButton } from "./copy-button";

const textOf = (node: Block | Inline | Text): string =>
  node.nodeType === "text" ? (node as Text).value : (node as Block).content.map(textOf).join("");

/** A paragraph whose every text run carries the code mark is a code block. */
function isCodeParagraph(node: Block) {
  const texts = node.content.filter((c) => c.nodeType === "text") as Text[];
  return (
    texts.length > 0 &&
    texts.length === node.content.length &&
    texts.every((t) => t.marks.some((m) => m.type === MARKS.CODE))
  );
}

function Heading({ as: Tag, node, children }: { as: "h2" | "h3"; node: Block; children: ReactNode }) {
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

const options: Options = {
  renderText: (text) =>
    text.split("\n").map((line, i, arr) => (
      <Fragment key={i}>
        {line}
        {i < arr.length - 1 && <br />}
      </Fragment>
    )),
  renderNode: {
    [BLOCKS.PARAGRAPH]: (node, children) => {
      if (isCodeParagraph(node as Block)) {
        const code = textOf(node as Block);
        return (
          <figure className="group/code relative rounded-xl border border-line bg-surface">
            <div className="absolute top-1.5 right-1.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover/code:opacity-100 sm:focus-within:opacity-100">
              <CopyButton text={code} />
            </div>
            <pre>
              <code>{code}</code>
            </pre>
          </figure>
        );
      }
      return <p>{children}</p>;
    },
    [BLOCKS.HEADING_2]: (node, children) => <Heading as="h2" node={node as Block}>{children}</Heading>,
    [BLOCKS.HEADING_3]: (node, children) => <Heading as="h3" node={node as Block}>{children}</Heading>,
    [BLOCKS.HEADING_4]: (node, children) => <Heading as="h3" node={node as Block}>{children}</Heading>,
    [BLOCKS.EMBEDDED_ASSET]: (node) => {
      const file = node.data?.target?.fields?.file;
      if (!file?.url || !file.contentType?.startsWith("image/")) return null;
      const title: string = node.data.target.fields.title ?? "";
      const desc: string = node.data.target.fields.description ?? "";
      return (
        <figure>
          <Image
            src={`https:${file.url}`}
            alt={desc || title}
            width={file.details?.image?.width ?? 1280}
            height={file.details?.image?.height ?? 720}
            sizes="(min-width: 640px) 576px, 100vw"
            className="h-auto w-full"
          />
          {title && <figcaption className="mt-2 text-center text-[13px] text-fg-3">{title}</figcaption>}
        </figure>
      );
    },
    [INLINES.HYPERLINK]: (node, children) => {
      const href: string = node.data.uri;
      const external = /^https?:\/\//.test(href);
      return (
        <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
          {children}
        </a>
      );
    },
  },
};

export function RichText({ document }: { document: Document }) {
  return <div className="prose">{documentToReactComponents(document, options)}</div>;
}
