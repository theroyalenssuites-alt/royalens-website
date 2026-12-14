import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for The Royalens Suites & Service Apartments, Gurugram.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="font-serif text-3xl font-semibold text-[#1C1A17] sm:text-4xl">
        Terms & Conditions
      </h1>
      <p className="mt-3 text-xs text-gray-500">Last updated: 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-gray-700">
        <section>
          <h2 className="font-serif text-lg font-semibold text-[#1C1A17]">1. B2B Corporate Engagement</h2>
          <p className="mt-2">
            {siteConfig.brand.fullName} operates as a B2B corporate serviced apartment provider. All bookings, allocations, and tariffs are governed by formal corporate agreements or confirmed rate cards.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-lg font-semibold text-[#1C1A17]">2. Enquiries & Availability</h2>
          <p className="mt-2">
            Submitting an enquiry form on this website does not constitute a confirmed reservation. Suite availability and corporate tariffs are confirmed in writing by our corporate desk.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-lg font-semibold text-[#1C1A17]">3. Jurisdiction</h2>
          <p className="mt-2">
            All corporate agreements are subject to the jurisdiction of Gurugram, Haryana, India.
          </p>
        </section>
      </div>
    </div>
  );
}
