/** The reading column every page except /bookmarks sits in. */
export default function MainLayout({ children }: LayoutProps<"/">) {
  return <main className="mx-auto max-w-[640px] px-5 pt-8 pb-28 sm:px-8 lg:max-w-[800px] lg:pt-24">{children}</main>;
}
