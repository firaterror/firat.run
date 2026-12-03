import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { acknowledgments } from "@/lib/site";

export const metadata: Metadata = {
  title: "Acknowledgments",
  description: "Companies that acknowledged or rewarded vulnerabilities reported by Firat Yilmaz.",
};

export default function AcknowledgmentsPage() {
  return (
    <>
      <PageHeader title="Acknowledgments">
        Companies that acknowledged or rewarded vulnerabilities I reported through their bug bounty and
        disclosure programs since 2022.
      </PageHeader>

      <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
        {acknowledgments.map((name) => (
          <li key={name} className="border-b border-line py-2.5 text-[15px] font-[450] text-fg">
            {name}
          </li>
        ))}
        <li className="border-b border-line py-2.5 text-[15px] text-fg-3">and more</li>
      </ul>
    </>
  );
}
