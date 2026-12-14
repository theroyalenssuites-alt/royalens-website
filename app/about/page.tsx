import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Handshake, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about The Royalens Suites & Service Apartments—our mission, values, and commitment to B2B corporate hospitality in Gurugram.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Reliability",
    description:
      "Consistent housekeeping, 100% power backup, and responsive front-desk support so business travellers can focus on their work.",
    icon: ShieldCheck,
  },
  {
    title: "Transparency",
    description:
      "Clear corporate rate cards, GST-compliant invoicing, and straightforward B2B service agreements with no hidden charges.",
    icon: Handshake,
  },
  {
    title: "Care",
    description:
      "Thoughtful residential comfort—equipped kitchens, quiet workspaces, and attentive staff who make extended stays feel like home.",
    icon: HeartHandshake,
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Daffodil-style 2-Column Hero Block */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 overflow-hidden rounded-sm border border-[#1C1A17]/10 bg-[#1C1A17] shadow-sm">
          <img
            src="/images/royalens/building.jpg"
            alt="The Royalens Suites Building Exterior at Plot 152, Sector 51, Gurugram"
            className="h-full w-full object-cover aspect-[4/3]"
          />
        </div>
        <div className="lg:col-span-6">
          <p className="text-sm font-medium text-[#3D3833]">
            Sector 51, Gurugram
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#1C1A17] sm:text-5xl leading-[1.1]">
            Gurugram&apos;s Premier Corporate &amp; Service Residence
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#3D3833]">
            Strategically located at Plot 152, Sector 51 for corporate executives, project teams, and medical guests. Our expansive suites offer personal kitchens and dedicated 24x7 support for extended stays.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-block rounded-sm bg-[#1C1A17] px-7 py-3.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#A8653E] transition-colors"
          >
            Book Your Stay
          </Link>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        {values.map((val) => {
          const Icon = val.icon;
          return (
            <div
              key={val.title}
              className="rounded-sm border border-[#1C1A17]/10 bg-white p-7 shadow-xs"
            >
              <Icon className="h-6 w-6 text-[#A8653E]" />
              <h2 className="mt-4 font-serif text-xl font-semibold text-[#1C1A17]">
                {val.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {val.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-16 rounded-sm bg-[#1C1A17] p-8 sm:p-12 text-[#FAF7F2] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
            Partner With Us for Your Corporate Housing Needs
          </h2>
          <p className="mt-2 text-sm text-gray-300">
            Schedule a guided property tour at Plot 152, Sector 51, Gurugram or request our B2B rate card.
          </p>
        </div>
        <Link
          href="/contact"
          className="shrink-0 rounded-sm bg-[#A8653E] px-7 py-3.5 text-sm font-semibold text-[#1C1A17] hover:bg-[#B8734B]"
        >
          Contact Corporate Desk
        </Link>
      </div>
    </div>
  );
}
