import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Star, HeartHandshake } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { HeroSlider } from "@/components/HeroSlider";
import { ResidenceGallery } from "@/components/ResidenceGallery";

export const metadata: Metadata = {
  title: "The Royalens Suites & Service Apartments | Sector 51, Gurugram",
  description:
    "Executive serviced suites built for extended stays at Plot 152, Sector 51, Gurugram. Near Mall Fifty One & Artemis Hospital.",
  alternates: { canonical: "/" },
};

const propertyColumns = [
  {
    title: "Accommodation",
    items: [
      "26 Spacious 1-BHK Serviced Apartments & Studio Apartments",
      "400-450 Sq. Feet Apartments",
      "One-Bedroom (1-BHK) Corporate Suites & Studio Apartments",
      "King-Size Bed",
      "Separate Drawing Room, Bedroom & Fully Equipped Kitchen",
      "Personal Balcony / Terrace (Select Units)",
      "Dedicated Work Desk & Dining Area",
    ],
  },
  {
    title: "In-Room Comfort",
    items: [
      "Complimentary High-Speed Wi-Fi",
      "Flat-Screen Smart LED TV",
      "Split Air Conditioning",
      "Dedicated Work / Study Desk",
      "Personal Balcony / Terrace",
      "Tea & Coffee Facilities",
      "Personal Kitchen / Kitchenette",
    ],
  },
  {
    title: "Hotel Services",
    items: [
      "100% Power Backup including AC Backup",
      "24-Hour CCTV Surveillance",
      "Daily Housekeeping",
      "Fire Extinguisher on Each Floor",
      "24-Hour Reception & Security",
      "Lift / Elevator Access",
      "Terrace Garden with Comfortable Garden Seating",
    ],
  },
];

const residenceFeatures = [
  {
    title: "Bedroom",
    description:
      "Relax in a double-bedded king-size bed, thoughtfully designed to provide a restful and luxurious stay for extended business trips.",
    image: "/images/royalens/res-bedroom.jpg",
  },
  {
    title: "Study Desk",
    description:
      "Dedicated work desks with high-speed fiber Wi-Fi ensure seamless productivity for remote work, calls, and corporate assignments.",
    image: "/images/royalens/study-table.png",
  },
  {
    title: "Living Room & Dining Area",
    description:
      "Dedicated living room with comfortable sofa seating, dining area, and a fully equipped modular kitchen for home-like convenience.",
    image: "/images/royalens/res-living.jpg",
  },
  {
    title: "Modern Washroom",
    description:
      "Well-appointed en-suite washrooms with 24x7 hot & cold water, fresh towels, and premium bath fittings.",
    image: "/images/royalens/washroom-new.jpg",
  },
  {
    title: "Modular Kitchen",
    description:
      "Fully functional kitchen equipped with induction cooktop, microwave, refrigerator, and essential cookware.",
    image: "/images/royalens-gallery/Bright-Clean-Modern-L-Shaped-Kitchen.webp",
  },
  {
    title: "Private Balcony",
    description:
      "Step out onto your private balcony for fresh air, morning coffee, or a quiet evening break after work.",
    image: "/images/royalens-gallery/Warmly-Lit-Modern-Balcony-Corridor.webp",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSlider
        h1={siteConfig.hero.h1}
        subheadline={siteConfig.hero.subheadline}
        primaryCta={siteConfig.hero.primaryCta}
        secondaryCta={siteConfig.hero.secondaryCta}
      />

      {/* 2. Daffodil-style PROPERTY FEATURES (3-Column Table) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold uppercase tracking-wide text-[#1C1A17] sm:text-4xl">
              Property Features
            </h2>
            <div className="mt-3 flex items-center justify-center gap-3">
              <span className="h-px w-16 bg-[#A8653E]/50" />
              <span className="h-2 w-2 rotate-45 bg-[#A8653E]" />
              <span className="h-px w-16 bg-[#A8653E]/50" />
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 items-start">
          {propertyColumns.map((col, idx) => (
            <Reveal key={col.title} delay={idx * 0.06}>
              <div className="overflow-hidden rounded-sm border border-[#1C1A17]/15 bg-white shadow-sm">
                <div className="bg-[#1C1A17] px-6 py-4 text-[#FAF7F2]">
                  <h3 className="font-serif text-lg font-semibold">{col.title}</h3>
                </div>
                <ul className="divide-y divide-[#1C1A17]/10">
                  {col.items.map((item, i) => (
                    <li
                      key={item}
                      className={`flex items-start gap-3 px-6 py-3.5 text-sm text-[#3D3833] ${
                        i % 2 === 0 ? "bg-[#FAF7F2]" : "bg-[#F2ECE4]/55"
                      }`}
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8653E] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Daffodil-style Residence Features of Each Suite */}
      <section className="bg-[#F2ECE4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8653E]">
                Residence Features of Each Suite
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#1C1A17] sm:text-4xl">
                Each 1 Bedroom Apartment (1 BHK) Suite Consists
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#3D3833]">
                Experience the perfect blend of hotel amenities and apartment living, tailored for your comfort and productivity.
              </p>
            </div>
          </Reveal>

          <ResidenceGallery items={residenceFeatures} />
        </div>
      </section>

      {/* 4. Proximity & Nearby Rating */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8653E]">
              Location &amp; Proximity
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1C1A17] sm:text-4xl">
              {siteConfig.locationAdvantage.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3D3833]">
              {siteConfig.locationAdvantage.subtitle}
            </p>

            {/* Nearby / Guest Rating Badge */}
            <div className="mt-5 inline-flex items-center gap-3 rounded-sm border border-[#A8653E]/40 bg-[#F2ECE4] px-4 py-2.5">
              <div className="flex items-center gap-1 text-[#A8653E]">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#A8653E]" />
                ))}
              </div>
              <span className="text-xs font-bold text-[#1C1A17]">
                4.8 / 5 Corporate Guest Rating • Sector 51, Gurugram
              </span>
            </div>

            <ul className="mt-6 space-y-3">
              {siteConfig.locationAdvantage.bullets.map((b) => (
                <li key={b.label} className="flex items-start gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-[#A8653E] shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-[#1C1A17]">{b.label}: </span>
                    <span className="text-[#3D3833]">{b.distance}</span>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href="/location"
              className="mt-7 inline-flex items-center gap-2 rounded-sm border border-[#1C1A17] px-5 py-2.5 text-sm font-semibold text-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#FAF7F2] transition-colors"
            >
              View Full Connectivity <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-sm border border-[#1C1A17]/15 bg-white shadow-sm">
              <iframe
                title="The Royalens Suites Plot 152 Sector 51 Gurugram Map"
                src="https://www.google.com/maps?q=Plot+152,+Sector+51,+Gurugram,+Haryana&output=embed"
                className="h-80 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Sweet Hospitality Note */}
      <section className="bg-[#F2ECE4] border-t border-[#1C1A17]/10 py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <HeartHandshake className="h-8 w-8 text-[#A8653E] mx-auto" />
          <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1C1A17] sm:text-3xl">
            Your Home Away From Home in Gurugram
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3D3833]">
            Whether your team is here for a 30-day project, a corporate relocation, or an extended assignment, we look forward to welcoming you with warmth, privacy, and dependable care at Plot 152, Sector 51.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-sm bg-[#1C1A17] px-7 py-3 text-sm font-semibold text-[#FAF7F2] hover:bg-[#A8653E] transition-colors"
          >
            Reserve Your Suite
          </Link>
        </div>
      </section>
    </>
  );
}
