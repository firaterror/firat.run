import Link from "next/link";
import { PageHeader } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-[640px] px-5 pt-8 pb-28 sm:px-8 lg:max-w-[800px] lg:pt-24">
      <PageHeader title="Nothing here">
        This page doesn’t exist, or it moved.{" "}
        <Link href="/" className="link">
          Go home
        </Link>
        .
      </PageHeader>
    </main>
  );
}
