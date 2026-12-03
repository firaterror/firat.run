import Link from "next/link";
import { PageHeader } from "@/components/ui";

export default function NotFound() {
  return (
    <PageHeader title="Nothing here">
      This page doesn’t exist, or it moved.{" "}
      <Link href="/" className="link">
        Go home
      </Link>
      .
    </PageHeader>
  );
}
