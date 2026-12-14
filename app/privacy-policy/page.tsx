import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for The Royalens Suites & Service Apartments, Gurugram.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="font-serif text-3xl font-semibold text-[#1C1A17] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-xs text-gray-500">Last updated: 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-gray-700">
        <section>
          <h2 className="font-serif text-lg font-semibold text-[#1C1A17]">1. Information We Collect</h2>
          <p className="mt-2">
            When you submit a corporate enquiry on {siteConfig.brand.fullName}, we collect your company name, contact person name, designation, work email, phone number, and stay requirements solely to respond to your B2B request.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-lg font-semibold text-[#1C1A17]">2. How We Use Information</h2>
          <p className="mt-2">
            Your information is used strictly for preparing corporate rate cards, scheduling site visits, and managing B2B hospitality agreements. We do not sell or rent your contact details to third parties.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-lg font-semibold text-[#1C1A17]">3. Contact</h2>
          <p className="mt-2">
            For any privacy-related questions, please email us at {siteConfig.brand.email}.
          </p>
        </section>
      </div>
    </div>
  );
}
