import type { Metadata } from "next";
import Link from "next/link";
import { Check, Maximize2, BedDouble, UtensilsCrossed, Users } from "lucide-react";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Apartments & Suites",
  description:
    "Explore Executive Studio, 1 BHK Corporate Suites, and 2 BHK Executive Residences at The Royalens Suites, Sector 51 Gurugram.",
  alternates: { canonical: "/apartments" },
};

export default function ApartmentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8653E]">
          Accommodations
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C1A17] sm:text-5xl">
          Corporate Apartments & Suites
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-600">
          Designed for extended business stays in Sector 51, Gurugram. Every suite combines residential space with dependable corporate hospitality. Tariffs are shared on request via our B2B corporate rate card.
        </p>
      </div>

      <div className="mt-14 space-y-12">
        {siteConfig.suites.map((suite) => (
          <article
            key={suite.id}
            className="grid grid-cols-1 overflow-hidden rounded-sm border border-[#1C1A17]/10 bg-white shadow-xs lg:grid-cols-12"
          >
            <div className="lg:col-span-5 bg-[#1C1A17]">
              <img
                src={suite.image}
                alt={suite.imageAlt}
                className="h-full w-full object-cover min-h-[260px]"
              />
            </div>

            <div className="p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#A8653E]">
                    {suite.tag}
                  </span>
                  <span className="rounded-sm bg-[#F2ECE4] px-3 py-1 text-xs font-medium text-[#1C1A17]">
                    {suite.tariff}
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1C1A17] sm:text-3xl">
                  {suite.name}
                </h2>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 border-y border-gray-100 py-4 text-xs">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Maximize2 className="h-4 w-4 text-[#A8653E] shrink-0" />
                    <span>{suite.size}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <BedDouble className="h-4 w-4 text-[#A8653E] shrink-0" />
                    <span>{suite.bedConfig}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <UtensilsCrossed className="h-4 w-4 text-[#A8653E] shrink-0" />
                    <span>{suite.kitchen}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Users className="h-4 w-4 text-[#A8653E] shrink-0" />
                    <span>{suite.capacity}</span>
                  </div>
                </div>

                <p className="mt-4 text-xs text-gray-500">
                  <strong>Living Area:</strong> {suite.livingArea} • <strong>Balcony:</strong> {suite.balcony}
                </p>

                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-gray-600">
                  {suite.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-[#A8653E] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?suite=${suite.id}`}
                  className="rounded-sm bg-[#1C1A17] px-6 py-2.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#2A2622] transition-colors"
                >
                  Request Rate
                </Link>
                <Link
                  href="/gallery"
                  className="text-sm font-semibold text-[#1C1A17] hover:text-[#A8653E]"
                >
                  View Gallery →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
