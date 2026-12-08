import type { SVGProps } from "react";

// Hand-tuned 16px stroke icons, drawn on a 16×16 grid so strokes land on
// half-pixels and stay crisp at 1x.
type P = SVGProps<SVGSVGElement>;

const base = (props: P): P => ({
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  ...props,
});

export const HomeIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M2.5 7 8 2.5 13.5 7v6a.5.5 0 0 1-.5.5h-3v-4h-4v4H3a.5.5 0 0 1-.5-.5V7Z" />
  </svg>
);

export const WritingIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M10.5 2.5 13.5 5.5 6 13H3v-3l7.5-7.5Z" />
    <path d="M9 4l3 3" />
  </svg>
);

export const WorkIcon = (props: P) => (
  <svg {...base(props)}>
    <rect x="2" y="4.5" width="12" height="9" rx="1.5" />
    <path d="M5.5 4.5V3.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1" />
    <path d="M2 8.5h12" />
  </svg>
);

export const BookmarkIcon = (props: P) => (
  <svg {...base(props)}>
    <path d="M4 2.5h8a.5.5 0 0 1 .5.5v10.5L8 10.75 3.5 13.5V3a.5.5 0 0 1 .5-.5Z" />
  </svg>
);

export const LinkIcon = (props: P) => (
  <svg {...base({ width: 12, height: 12, viewBox: "0 0 12 12", ...props })}>
    <path d="M5 7a2.25 2.25 0 0 0 3.2.1l1.6-1.6a2.25 2.25 0 0 0-3.2-3.2l-.6.6" />
    <path d="M7 5a2.25 2.25 0 0 0-3.2-.1L2.2 6.5a2.25 2.25 0 0 0 3.2 3.2l.6-.6" />
  </svg>
);

export const ArrowUpRight = (props: P) => (
  <svg {...base({ width: 12, height: 12, viewBox: "0 0 12 12", ...props })}>
    <path d="M3.5 8.5l5-5M4.5 3.5h4v4" />
  </svg>
);

export const ArrowLeft = (props: P) => (
  <svg {...base({ width: 14, height: 14, viewBox: "0 0 14 14", ...props })}>
    <path d="M11 7H3M6.5 3.5 3 7l3.5 3.5" />
  </svg>
);

export const CopyIcon = (props: P) => (
  <svg {...base({ width: 14, height: 14, viewBox: "0 0 14 14", ...props })}>
    <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" />
    <path d="M9.5 4.5v-1a1 1 0 0 0-1-1h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h1" />
  </svg>
);

export const CheckIcon = (props: P) => (
  <svg {...base({ width: 14, height: 14, viewBox: "0 0 14 14", ...props })}>
    <path d="M3 7.5 5.75 10 11 4" />
  </svg>
);

export const RssIcon = (props: P) => (
  <svg {...base({ width: 12, height: 12, viewBox: "0 0 12 12", ...props })}>
    <path d="M2.5 2.5a7 7 0 0 1 7 7M2.5 5.5a4 4 0 0 1 4 4" />
    <circle cx="3" cy="9" r=".75" fill="currentColor" stroke="none" />
  </svg>
);

export const navIcons = {
  "/": HomeIcon,
  "/writing": WritingIcon,
  "/work": WorkIcon,
  "/bookmarks": BookmarkIcon,
} as const;
