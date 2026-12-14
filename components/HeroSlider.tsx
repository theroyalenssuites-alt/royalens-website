"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Building2, MessageCircle, BedDouble, UtensilsCrossed, Wifi, ShieldCheck } from "lucide-react";

interface Slide {
  src: string;
  alt: string;
}

const slides: Slide[] = [
  {
    src: "/images/royalens/hero-1-new.jpg",
    alt: "1-BHK Serviced Apartment Bedroom in Sector 51, Gurugram",
  },
  {
    src: "/images/royalens/hero-1.png",
    alt: "Executive 1-BHK Suite Living & Lounge Area in Sector 51, Gurugram",
  },
  {
    src: "/images/royalens/hero-3.jpg",
    alt: "1-BHK Corporate Suite Bedroom at The Royalens Suites, Sector 51, Gurugram",
  },
];

export function HeroSlider({
  subheadline,
}: {
  h1?: string;
  subheadline: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  const [current, setCurrent] = useState(0);
  const [heroMediaUrl, setHeroMediaUrl] = useState<string | null>(null);

  useEffect(() => {
    try {
      const mediaRaw = localStorage.getItem("royalens_cms_media_v2");
      if (mediaRaw) {
        const mediaList = JSON.parse(mediaRaw);
        const m1 = mediaList.find((m: { id: string; url?: string }) => m.id === "m1");
        if (m1?.url) setHeroMediaUrl(m1.url);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[620px] lg:h-[88vh] lg:max-h-[840px] w-full overflow-hidden bg-[#14120F] text-[#FAF7F2]">
      {/* Background Slides */}
      {slides.map((slide, idx) => {
        const isActive = idx === current;
        const activeSrc = idx === 0 && heroMediaUrl ? heroMediaUrl : slide.src;
        const isVideo = activeSrc.endsWith(".mp4") || activeSrc.endsWith(".webm") || activeSrc.startsWith("data:video/");
        return (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {isVideo ? (
              <video
                src={activeSrc}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={activeSrc}
                alt={slide.alt}
                className={`h-full w-full object-cover transition-transform duration-[6000ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />
            )}
          </div>
        );
      })}

      {/* Rich Dark Luxury Vignette Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0E0C0A]/90 via-[#0E0C0A]/65 to-[#0E0C0A]/30" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0E0C0A]/85 via-transparent to-[#0E0C0A]/40" />

      {/* Content */}
      <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          {/* Location Eyebrow */}
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium font-[family-name:var(--font-montserrat)] text-[#FAF7F2]/90">
            <MapPin className="h-4 w-4 shrink-0 text-[#F5D28C]" />
            <span>Sector 51, Gurugram</span>
            <span className="text-[#F5D28C]/60">|</span>
            <span>Near Mall 51 &amp; Artemis Hospital</span>
            <span className="hidden sm:inline-block h-px w-16 bg-gradient-to-r from-[#F5D28C]/70 to-transparent ml-2" />
          </div>

          {/* Luxury Serif Heading */}
          <h1 className="mt-5 font-[family-name:var(--font-playfair)] text-4xl font-bold leading-[1.15] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] sm:text-5xl lg:text-[52px]">
            Royal Living in Premium
            <span className="mt-2.5 block italic font-semibold text-[#F5D28C] text-2xl sm:text-3xl lg:text-[38px] lg:whitespace-nowrap">
              1-BHK Serviced Residences in Gurugram
            </span>
          </h1>

          {/* Gold Lotus Divider */}
          <div className="mt-5 flex items-center gap-3 max-w-md">
            <span className="h-px flex-1 bg-gradient-to-r from-[#F5D28C]/60 to-transparent" />
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#F5D28C] fill-current" aria-hidden="true">
              <path d="M12 2C10.5 5.5 9.5 8 12 11C14.5 8 13.5 5.5 12 2ZM6.5 6.5C7 9.5 8.5 11.5 11 12.5C9.5 10 8.5 8 6.5 6.5ZM17.5 6.5C15.5 8 14.5 10 13 12.5C15.5 11.5 17 9.5 17.5 6.5ZM3 12C5.5 13.5 8 14 10.5 13.5C8 12.5 5.5 12 3 12ZM21 12C18.5 12 16 12.5 13.5 13.5C16 14 18.5 13.5 21 12ZM12 14C9.5 16 7.5 17.5 5.5 18C8.5 18.5 10.5 17.5 12 15.5C13.5 17.5 15.5 18.5 18.5 18C16.5 17.5 14.5 16 12 14Z" />
            </svg>
            <span className="h-px flex-1 bg-gradient-to-l from-[#F5D28C]/60 to-transparent" />
          </div>

          {/* Description */}
          <p className="mt-4 max-w-xl font-[family-name:var(--font-lato)] font-normal text-sm leading-relaxed text-[#FAF7F2]/85 sm:text-base">
            Thoughtfully designed for corporate travellers, families, medical guests and extended stays, The Royalens offers elegant serviced residences with spacious living areas, private kitchens and personalised hospitality in Sector 51, Gurugram.
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-4 font-[family-name:var(--font-montserrat)]">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#F5D28C] to-[#D4A24E] px-6 py-3.5 text-sm font-semibold text-[#1C1A17] shadow-lg transition-all hover:brightness-105"
            >
              <Building2 className="h-4 w-4" />
              <span>Enquire for Corporate Rates</span>
              <span aria-hidden="true">→</span>
            </Link>

            <a
              href="https://wa.me/919910391900?text=Hello%2C%20I%20would%20like%20to%20check%20availability%20at%20The%20Royalens%20Suites%2C%20Sector%2051%2C%20Gurugram."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg border border-[#F5D28C]/60 bg-black/45 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-black/65 hover:border-[#F5D28C]"
            >
              <MessageCircle className="h-4 w-4 text-[#F5D28C]" />
              <span>Check Availability on WhatsApp</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Bottom 4 Feature Highlights */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3">
              <BedDouble className="h-6 w-6 shrink-0 text-[#F5D28C]" />
              <div className="text-xs leading-tight">
                <p className="font-semibold text-white">Spacious</p>
                <p className="text-white/75">1 BHK Suites</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <UtensilsCrossed className="h-6 w-6 shrink-0 text-[#F5D28C]" />
              <div className="text-xs leading-tight">
                <p className="font-semibold text-white">Fully Equipped</p>
                <p className="text-white/75">Private Kitchens</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Wifi className="h-6 w-6 shrink-0 text-[#F5D28C]" />
              <div className="text-xs leading-tight">
                <p className="font-semibold text-white">High-Speed</p>
                <p className="text-white/75">Wi-Fi</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 shrink-0 text-[#F5D28C]" />
              <div className="text-xs leading-tight">
                <p className="font-semibold text-white">100% Power</p>
                <p className="text-white/75">Backup</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              idx === current ? "w-7 bg-[#F5D28C]" : "w-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
