import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { KeyboardNav } from "@/components/keyboard-nav";
import { MobileHeader } from "@/components/mobile-header";
import { Sidebar } from "@/components/sidebar";
import { themeScript } from "@/components/theme-toggle";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, url: site.url, siteName: site.name, type: "website" },
  alternates: { types: { "application/rss+xml": "/writing/feed.xml" } },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0d", // the head script swaps this when light mode is saved
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="lg:flex">
          <Sidebar />
          <div className="min-w-0 flex-1">
            <MobileHeader />
            <main className="mx-auto max-w-[640px] px-5 pt-8 pb-28 sm:px-8 lg:pt-24">{children}</main>
          </div>
        </div>
        <KeyboardNav />
      </body>
    </html>
  );
}
