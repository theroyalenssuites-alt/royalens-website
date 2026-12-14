import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-[#1C1A17] text-[#FAF7F2] pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div>
              <p className="font-serif text-xl font-semibold tracking-wider text-[#FAF7F2]">
                THE ROYALENS
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#A8653E]">
                {siteConfig.brand.tagline}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-gray-300">
              {siteConfig.brand.description}
            </p>
            <p className="inline-block rounded-sm border border-[#A8653E]/40 px-2.5 py-1 text-xs font-medium text-[#A8653E]">
              Designed for Corporate Stays
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-sm transition-transform hover:scale-110">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1877F2] text-white shadow-sm transition-transform hover:scale-110">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A66C2] text-white shadow-sm transition-transform hover:scale-110">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF0000] text-white shadow-sm transition-transform hover:scale-110">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-[#A8653E] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#A8653E] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-[#A8653E] mb-4">
              Corporate Desk
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#A8653E] shrink-0 mt-0.5" />
                <span>{siteConfig.brand.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#A8653E] shrink-0" />
                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="hover:text-[#A8653E] transition-colors"
                >
                  {siteConfig.brand.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#A8653E] shrink-0" />
                <span>{siteConfig.brand.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#A8653E] shrink-0 mt-0.5" />
                <span>{siteConfig.brand.officeHours}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-[#A8653E] mb-4">
              Legal & Compliance
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <Link href="/privacy-policy" className="hover:text-[#A8653E] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#A8653E] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#A8653E] transition-colors">
                  Book Online / Request Rates
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#A8653E] transition-colors">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.fullName}. All rights reserved.
          </p>
          <p>Plot 152, Sector 51, Gurugram, Haryana</p>
        </div>
      </div>
    </footer>
  );
}
