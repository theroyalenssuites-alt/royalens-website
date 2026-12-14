"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, X } from "lucide-react";

const tariffCategories = [
  {
    id: "1bhk-delux",
    name: "Delux 1 BHK Apartment",
    tag: "1 Bedroom + Living Room",
    size: "450 Sq. Ft.",
    singleRate: 3500,
    doubleRate: 4000,
    image: "/images/royalens/res-living.jpg",
    features: [
      "Separate Drawing Room & Bedroom",
      "Fully Equipped Modular Kitchen",
      "Dedicated Work Desk & Dining Area",
      "Daily Housekeeping & 24x7 Security",
    ],
  },
  {
    id: "1bhk-standard",
    name: "Queen 1 BHK Apartment with Private Balcony",
    tag: "1 Bedroom + Living Room + Private Balcony",
    size: "450 Sq. Ft.",
    singleRate: 4500,
    doubleRate: 5000,
    image: "/images/royalens-gallery-new/ueeen.webp",
    features: [
      "Separate Drawing Room & Bedroom",
      "Private Balcony",
      "Fully Equipped Modular Kitchen",
      "Daily Housekeeping & 24x7 Security",
    ],
  },
  {
    id: "1bhk-kitchen",
    name: "King 1 BHK Apartment with Private Balcony",
    tag: "King Size 1-BHK with Full Kitchen & Balcony",
    size: "450+ Sq. Ft.",
    singleRate: 5500,
    doubleRate: 6000,
    image: "/images/royalens-gallery-new/king5.webp",
    features: [
      "Spacious Drawing Room & King Bedroom",
      "Personal Balcony / Terrace",
      "Fully Equipped Kitchen & Dining Area",
      "Priority Corporate Support & Terrace Garden Access",
    ],
  },
  {
    id: "studio",
    name: "Studio Apartment with Private Terrace",
    tag: "Compact Executive Stay",
    size: "400 Sq. Ft.",
    singleRate: 2500,
    doubleRate: 3000,
    image: "/images/royalens/res-bedroom.jpg",
    features: [
      "King-Size Bed & Wardrobe",
      "High-Speed Wi-Fi & Smart LED TV",
      "Dedicated Work Desk",
      "Daily Housekeeping & 100% Power Backup",
    ],
  },
  {
    id: "studio-kitchen",
    name: "Studio with Kitchen Apartment & Private Terrace",
    tag: "Self-Catering Studio",
    size: "420 Sq. Ft.",
    singleRate: 3000,
    doubleRate: 3500,
    image: "/images/royalens-studio-kitchen/bright-modern-kitchen-with-warm-glass-cabinets.webp",
    features: [
      "Equipped Kitchenette (Induction, Fridge, Microwave)",
      "King-Size Bed & Work Desk",
      "High-Speed Wi-Fi & Smart LED TV",
      "Daily Housekeeping & 100% Power Backup",
    ],
  },
];

export default function TariffPage() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; name: string } | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8653E]">
          Transparent Corporate &amp; Executive Pricing
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C1A17] sm:text-5xl">
          Suites Tariff
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#3D3833]">
          Daily rates for Studio, Studio With Kitchen, and 1-BHK Serviced Apartments at Plot 152, Sector 51, Gurugram. Monthly corporate contract rates available on request.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        {tariffCategories.map((suite) => (
          <div
            key={suite.id}
            className="flex flex-col overflow-hidden rounded-sm border border-[#1C1A17]/15 bg-white shadow-sm"
          >
            <button
              type="button"
              onClick={() => setSelectedImage({ src: suite.image, name: suite.name })}
              className="relative h-56 w-full bg-[#1C1A17] cursor-pointer group overflow-hidden text-left"
              aria-label={`View full image of ${suite.name}`}
            >
              <img src={suite.image} alt={suite.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <span className="absolute top-3 right-3 rounded-sm bg-[#1C1A17]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FAF7F2] border border-[#A8653E]/50">
                {suite.size}
              </span>
            </button>

            <div className="flex flex-1 flex-col p-6">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A8653E]">
                {suite.tag}
              </span>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1A17]">
                {suite.name}
              </h2>

              <div className="mt-5 rounded-sm bg-[#F2ECE4] p-4 border border-[#1C1A17]/10 space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-[#3D3833]">Single Person</span>
                  <span className="font-serif text-xl font-bold text-[#1C1A17]">
                    ₹{suite.singleRate.toLocaleString("en-IN")}
                    <span className="text-xs font-normal text-gray-500"> /night</span>
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-[#1C1A17]/10 pt-2.5">
                  <span className="text-xs font-semibold text-[#3D3833]">Double Occupancy</span>
                  <span className="font-serif text-xl font-bold text-[#1C1A17]">
                    ₹{suite.doubleRate.toLocaleString("en-IN")}
                    <span className="text-xs font-normal text-gray-500"> /night</span>
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2 text-sm text-[#3D3833] flex-1">
                {suite.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#A8653E] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/contact?suite=${suite.id}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#1C1A17] px-5 py-3 text-sm font-semibold text-[#FAF7F2] hover:bg-[#A8653E] transition-colors"
              >
                Check Availability
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Daffodil-style Suite Specifications Table */}
      <div className="mt-16 overflow-hidden rounded-sm border border-[#1C1A17]/15 bg-white shadow-sm">
        <div className="bg-[#1C1A17] px-6 py-4 text-[#FAF7F2]">
          <h2 className="font-serif text-xl font-semibold">
            Standard Suite Specifications &amp; Corporate Inclusions
          </h2>
        </div>
        <div className="divide-y divide-[#1C1A17]/10">
          {[
            "26 Spacious 1-BHK Serviced Apartments & Studio Apartments (400–450 sq. ft.)",
            "King-Size Beds with Hotel-Grade Linen & Daily Housekeeping",
            "Separate Drawing Room, Dining Area & Fully Equipped Personal Kitchen (1-BHK)",
            "Personal Balcony / Terrace (Select Units) & Terrace Garden Seating",
            "High-Speed Enterprise Wi-Fi, Dedicated Work Desk & Smart LED TV",
            "100% Power Backup including AC Backup & 24x7 Security with CCTV",
            "GST-Compliant Monthly Corporate Invoicing & Dedicated Account Manager",
          ].map((spec, idx) => (
            <div
              key={spec}
              className={`flex items-center gap-3 px-6 py-4 text-sm text-[#3D3833] ${
                idx % 2 === 0 ? "bg-[#FAF7F2]" : "bg-[#F2ECE4]/60"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-[#A8653E] shrink-0" />
              <span>{spec}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Full Image Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-sm bg-[#1C1A17] p-3 text-[#FAF7F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.name}
              className="max-h-[80vh] w-full object-contain rounded-sm"
            />
            <p className="mt-2 px-2 pb-1 text-center font-serif text-base font-medium text-[#FAF7F2]">
              {selectedImage.name}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
