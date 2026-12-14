import type { Metadata } from "next";
import {
  UtensilsCrossed,
  Wind,
  Wifi,
  Laptop,
  Tv,
  BedDouble,
  Zap,
  ArrowUpDown,
  ShieldCheck,
  Car,
  Sparkles,
  Shirt,
  Clock,
  Bell,
  CarFront,
} from "lucide-react";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Amenities & Services",
  description:
    "In-suite kitchens, high-speed Wi-Fi, 100% power backup, 24x7 security, housekeeping, and corporate concierge at The Royalens Suites, Gurugram.",
  alternates: { canonical: "/amenities" },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  UtensilsCrossed,
  Wind,
  Wifi,
  Laptop,
  Tv,
  BedDouble,
  Zap,
  ArrowUpDown,
  ShieldCheck,
  Car,
  Sparkles,
  Shirt,
  Clock,
  Bell,
  CarFront,
};

function AmenityGroup({
  title,
  items,
}: {
  title: string;
  items: { name: string; description: string; icon: string }[];
}) {
  return (
    <section className="mt-12">
      <h2 className="font-serif text-2xl font-semibold text-[#1C1A17] border-b border-[#1C1A17]/10 pb-3">
        {title}
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const Icon = iconMap[item.icon] || Sparkles;
          return (
            <div
              key={item.name}
              className="flex items-start gap-4 rounded-sm border border-[#1C1A17]/10 bg-white p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#1C1A17] text-[#A8653E]">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold text-[#1C1A17]">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-gray-600">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function AmenitiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8653E]">
          Comfort & Reliability
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C1A17] sm:text-5xl">
          Amenities & Services
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-600">
          Every detail at The Royalens Suites is calibrated for productive workdays and restful evenings.
        </p>
      </div>

      <AmenityGroup title="In-Suite Amenities" items={siteConfig.amenities.inSuite} />
      <AmenityGroup title="Property Infrastructure" items={siteConfig.amenities.property} />
      <AmenityGroup title="Corporate & Resident Services" items={siteConfig.amenities.services} />
    </div>
  );
}
