"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Logo } from "@/components/Logo";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#A8653E]/25 bg-[#1C1A17]/95 backdrop-blur-md text-[#FAF7F2]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group" aria-label="The Royalens Home">
          <Logo className="h-10 w-10 shrink-0 transition-transform group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-serif text-lg font-semibold tracking-wider text-[#FAF7F2] leading-none">
              THE ROYALENS
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#A8653E]">
              {siteConfig.brand.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
          {siteConfig.nav.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#A8653E] underline decoration-[#A8653E] decoration-2 underline-offset-8"
                    : "text-[#FAF7F2]/85 hover:text-[#A8653E]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="rounded-sm bg-[#A8653E] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#B8734B] focus:outline-none focus:ring-2 focus:ring-[#A8653E] focus:ring-offset-2 focus:ring-offset-[#1C1A17]"
          >
            Book Now
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden rounded-sm p-2 text-[#A8653E] hover:bg-white/10"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1C1A17]/10 bg-[#FAF7F2] px-4 py-4">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {siteConfig.nav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-sm px-3 py-2 text-base font-medium ${
                    isActive
                      ? "bg-[#1C1A17]/5 text-[#1C1A17]"
                      : "text-gray-700 hover:bg-[#1C1A17]/5 hover:text-[#1C1A17]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 block w-full rounded-sm bg-[#1C1A17] px-4 py-3 text-center text-sm font-medium text-[#FAF7F2]"
            >
              Request Corporate Rates
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
