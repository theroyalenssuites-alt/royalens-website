"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/content/site";

const categories = ["All", "Suites", "Living", "Kitchen", "Property", "Neighbourhood"];

const newGalleryExtras: (typeof siteConfig.gallery) = [
  { id: 201, category: "Suites", title: "King Size 1 BHK Living Area", src: "/images/royalens-gallery-new/king5.webp", alt: "King Size 1 BHK Apartment Living Area in Sector 51 Gurugram" },
  { id: 202, category: "Suites", title: "Queen 1 BHK Living Area", src: "/images/royalens-gallery-new/ueeen.webp", alt: "Queen 1 BHK Apartment Living Area in Sector 51 Gurugram" },
  { id: 203, category: "Kitchen", title: "Studio with Kitchen", src: "/images/royalens-studio-kitchen/bright-modern-kitchen-with-warm-glass-cabinets.webp", alt: "Modular Kitchen in Studio with Kitchen Apartment" },
  { id: 204, category: "Living", title: "Living & TV Lounge", src: "/images/royalens-studio-kitchen/warm-modern-tv-wall-with-pink-flowers.webp", alt: "Living Room and TV Wall" },
  { id: 205, category: "Living", title: "Executive Lounge Corner", src: "/images/royalens-studio-kitchen/warm-neutral-living-corner-with-gold-accents.webp", alt: "Executive Lounge Corner" },
  { id: 206, category: "Suites", title: "Suite Bedroom", src: "/images/royalens-studio-kitchen/warm-modern-hotel-bedroom.webp", alt: "Suite Bedroom" },
  { id: 207, category: "Property", title: "En-Suite Bathroom", src: "/images/royalens-studio-kitchen/bright-modern-marble-bathroom.webp", alt: "En-Suite Marble Bathroom" },
  { id: 208, category: "Suites", title: "Study & Work Desk", src: "/images/royalens-gallery-new/bright-modern-workspace-with-tv-and-laptop.webp", alt: "Dedicated Study and Work Desk" },
  { id: 209, category: "Suites", title: "Modern Workspace", src: "/images/royalens-gallery-new/modern-workspace-with-warm-lighting.webp", alt: "Modern Workspace with Warm Lighting" },
  { id: 210, category: "Suites", title: "Green Accent Bedroom", src: "/images/royalens-gallery-new/modern-green-accent-bedroom-1.webp", alt: "Bedroom with Green Accent" },
  { id: 211, category: "Property", title: "Modern Bathroom", src: "/images/royalens-gallery-new/bright-modern-gray-tiled-bathroom.webp", alt: "Modern Gray Tiled Bathroom" },
  { id: 212, category: "Property", title: "Corridor & Hallway", src: "/images/royalens-gallery-new/bright-granite-hallway-with-doors-and-fern.webp", alt: "Granite Hallway" },
];

const suiteCategoryGalleries = [
  {
    name: "Delux 1 BHK Apartment",
    price: "₹3,500 Single  •  ₹4,000 Double",
    image: "/images/royalens/res-living.jpg",
  },
  {
    name: "Queen 1 BHK Apartment with Private Balcony",
    price: "₹4,500 Single  •  ₹5,000 Double",
    image: "/images/royalens-gallery-new/ueeen.webp",
  },
  {
    name: "King 1 BHK Apartment with Private Balcony",
    price: "₹5,500 Single  •  ₹6,000 Double",
    image: "/images/royalens-gallery-new/king5.webp",
  },
  {
    name: "Studio Apartment with Private Terrace",
    price: "₹2,500 Single  •  ₹3,000 Double",
    image: "/images/royalens/res-bedroom.jpg",
  },
  {
    name: "Studio with Kitchen Apartment & Private Terrace",
    price: "₹3,000 Single  •  ₹3,500 Double",
    image: "/images/royalens-studio-kitchen/bright-modern-kitchen-with-warm-glass-cabinets.webp",
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<(typeof siteConfig.gallery)[0] | null>(null);
  const [activeSuite, setActiveSuite] = useState<(typeof suiteCategoryGalleries)[0] | null>(null);
  const [cmsGallery, setCmsGallery] = useState([...newGalleryExtras, ...siteConfig.gallery]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("royalens_cms_media_v3");
      if (raw) {
        const media = JSON.parse(raw);
        const uploaded = media
          .filter((m: { id: string; targetPage?: string }) => m.id.startsWith("m-") || m.targetPage === "Gallery & Suites")
          .map((m: { id: string; url: string; alt: string; name: string; category?: string; title?: string }, idx: number) => ({
            id: 100 + idx,
            category: m.category || "Property",
            title: m.title || m.alt || m.name,
            src: m.url,
            alt: m.alt || m.name,
          }));
        if (uploaded.length > 0) {
          setCmsGallery([...uploaded, ...siteConfig.gallery]);
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKey = (e: KeyboardEvent) => {
      const idx = cmsGallery.findIndex((i) => i.id === selectedItem.id);
      if (e.key === "ArrowRight") {
        setSelectedItem(cmsGallery[(idx + 1) % cmsGallery.length]);
      } else if (e.key === "ArrowLeft") {
        setSelectedItem(cmsGallery[(idx - 1 + cmsGallery.length) % cmsGallery.length]);
      } else if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedItem, cmsGallery]);

  const filtered =
    activeCategory === "All"
      ? cmsGallery
      : cmsGallery.filter((item) => item.category === activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8653E]">
          Visual Tour
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-[#1C1A17] sm:text-5xl">
          Property & Suite Gallery
        </h1>
        <p className="mt-4 text-base text-gray-600">
          Preview our corporate suites, living lounges, modular kitchens, and Sector 51 neighbourhood.
        </p>
      </div>

      {/* Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cmsGallery.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedItem(item)}
            className="group relative overflow-hidden rounded-sm border border-[#1C1A17]/10 bg-white text-left shadow-xs"
          >
            <div className="aspect-[3/2] w-full overflow-hidden bg-[#1C1A17]">
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </button>
        ))}
      </div>

      {/* Daffodil-style Rooms Types & Tariff Section */}
      <section className="mt-20 border-t border-[#1C1A17]/10 pt-14">
        <h2 className="text-center font-serif text-3xl font-semibold text-[#1C1A17] underline decoration-[#A8653E] decoration-2 underline-offset-8 sm:text-4xl">
          Rooms Types &amp; Tariff
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {suiteCategoryGalleries.map((suite) => (
            <div
              key={suite.name}
              className="overflow-hidden rounded-xl border border-[#1C1A17]/10 bg-white shadow-sm transition-transform hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#1C1A17]">
                  <img
                    src={suite.image}
                    alt={`${suite.name} in Sector 51 Gurugram`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-serif text-lg font-semibold text-[#1C1A17]">
                    {suite.name}
                  </h3>
                  <Link
                    href="/tariff"
                    className="mt-3 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#1C1A17] to-[#2F2A24] border border-[#F5D28C]/40 px-4 py-2 text-xs font-semibold tracking-wide text-[#F5D28C] shadow-sm transition-all hover:brightness-110"
                  >
                    {suite.price}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-sm bg-[#1C1A17] p-3 text-[#FAF7F2]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                const idx = cmsGallery.findIndex((i) => i.id === selectedItem.id);
                setSelectedItem(cmsGallery[(idx - 1 + cmsGallery.length) % cmsGallery.length]);
              }}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/60 p-2.5 text-white hover:bg-[#A8653E] transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => {
                const idx = cmsGallery.findIndex((i) => i.id === selectedItem.id);
                setSelectedItem(cmsGallery[(idx + 1) % cmsGallery.length]);
              }}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/60 p-2.5 text-white hover:bg-[#A8653E] transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <img
              src={selectedItem.src}
              alt={selectedItem.alt}
              className="w-full max-h-[75vh] object-contain rounded-sm"
            />
            <div className="mt-3 px-2 pb-1">
              <p className="text-xs uppercase tracking-wider text-[#A8653E]">
                {selectedItem.category}
              </p>
              <p className="font-serif text-lg font-semibold">{selectedItem.title}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
