import type { Metadata } from "next";
import Link from "next/link";
import { FileDown, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Corporate Stays & B2B Solutions",
  description:
    "Monthly & long-stay corporate housing contracts, bulk suite allocations, GST-compliant invoicing, and relocation support in Gurugram.",
  alternates: { canonical: "/corporate-stays" },
};

export default function CorporateStaysPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8653E]">
          B2B Corporate Solutions
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C1A17] sm:text-5xl">
          Corporate Stays Built for Enterprise Teams
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-600">
          We partner exclusively with companies, HR & relocation teams, consulting firms, and corporate travel desks to deliver predictable, GST-compliant extended stays in Sector 51, Gurugram.
        </p>
        <div className="mt-7 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-sm bg-[#1C1A17] px-6 py-3 text-sm font-semibold text-[#FAF7F2] hover:bg-[#2A2622]"
          >
            Request Corporate Agreement
          </Link>
          <a
            href="/downloads/royalens-corporate-rate-card-placeholder.txt"
            download
            className="inline-flex items-center gap-2 rounded-sm border border-[#1C1A17] px-6 py-3 text-sm font-semibold text-[#1C1A17] hover:bg-[#1C1A17]/5"
          >
            <FileDown className="h-4 w-4 text-[#A8653E]" />
            Download Corporate Rate Card (Placeholder)
          </a>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.corporateFeatures.map((feat) => (
          <div
            key={feat.title}
            className="rounded-sm border border-[#1C1A17]/10 bg-white p-6 shadow-xs"
          >
            <CheckCircle2 className="h-5 w-5 text-[#A8653E]" />
            <h2 className="mt-4 font-serif text-lg font-semibold text-[#1C1A17]">
              {feat.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {feat.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
