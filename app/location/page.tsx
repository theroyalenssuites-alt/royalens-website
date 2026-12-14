import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Location & Connectivity",
  description:
    "Located at Plot 152, Sector 51, Gurugram—next to Mall Fifty One and close to Artemis Hospital, Golf Course Extension Road, and NH-48.",
  alternates: { canonical: "/location" },
};

export default function LocationPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8653E]">
          Sector 51, Gurugram
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C1A17] sm:text-5xl">
          Location & Connectivity
        </h1>
        <p className="mt-4 flex items-start gap-2 text-base text-gray-600">
          <MapPin className="h-5 w-5 text-[#A8653E] shrink-0 mt-0.5" />
          <span>{siteConfig.brand.address}</span>
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-sm border border-[#1C1A17]/15 bg-white shadow-sm">
        <iframe
          title="The Royalens Suites Plot 152 Sector 51 Gurugram"
          src="https://www.google.com/maps?q=Plot+152,+Sector+51,+Gurugram,+Haryana&output=embed"
          className="h-96 w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="mt-14">
        <h2 className="font-serif text-2xl font-semibold text-[#1C1A17]">
          Nearby Landmarks & Corporate Hubs
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Approximate travel times under normal traffic conditions. Items marked <code className="text-xs bg-gray-100 px-1.5 py-0.5 rounded">[VERIFY]</code> should be confirmed on-site.
        </p>

        <div className="mt-6 overflow-x-auto rounded-sm border border-[#1C1A17]/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#1C1A17] text-[#FAF7F2]">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Landmark / Hub</th>
                <th className="px-5 py-3.5 font-semibold">Category</th>
                <th className="px-5 py-3.5 font-semibold">Approx. Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {siteConfig.locationAdvantage.nearbyTable.map((row) => (
                <tr key={row.landmark} className="hover:bg-[#FAF7F2]">
                  <td className="px-5 py-3.5 font-medium text-[#1C1A17]">{row.landmark}</td>
                  <td className="px-5 py-3.5 text-gray-600">{row.category}</td>
                  <td className="px-5 py-3.5 text-gray-700">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
