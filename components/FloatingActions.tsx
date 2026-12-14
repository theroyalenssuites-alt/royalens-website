"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { siteConfig } from "@/content/site";

export function FloatingActions() {
  const [showCookie, setShowCookie] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("royalens_cookie_consent");
    if (!accepted) {
      setShowCookie(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("royalens_cookie_consent", "true");
    setShowCookie(false);
  };

  const whatsappHref =
    siteConfig.brand.whatsappNumber === "[PHONE_NUMBER]"
      ? "/contact"
      : `https://wa.me/${siteConfig.brand.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
          "Hello, I would like to request corporate rates for The Royalens Suites, Sector 51 Gurugram."
        )}`;

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a
        href={whatsappHref}
        target={whatsappHref.startsWith("http") ? "_blank" : undefined}
        rel={whatsappHref.startsWith("http") ? "noopener noreferrer" : undefined}
        aria-label="Contact Corporate Desk on WhatsApp"
        className="fixed bottom-20 right-4 z-40 md:bottom-6 md:right-6 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110"
      >
        <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.266-.297.594-.375.797-.375.203 0 .391.016.563.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.094.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.313.328-.141.641.188.313.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.484.125.672-.078.188-.219.781-.906.984-1.219.203-.313.406-.266.688-.156.281.094 1.781.844 2.094 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
        </svg>
      </a>

      {/* Sticky Mobile Request Rates Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-[#1C1A17]/15 bg-[#FAF7F2]/95 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-3">
        <div className="text-xs">
          <p className="font-semibold text-[#1C1A17]">B2B Corporate Stays</p>
          <p className="text-gray-600">Sector 51, Gurugram</p>
        </div>
        <Link
          href="/contact"
          className="rounded-sm bg-[#1C1A17] px-4 py-2 text-xs font-semibold text-[#FAF7F2] whitespace-nowrap"
        >
          Request Rates
        </Link>
      </div>

      {/* Lightweight Cookie Consent Banner */}
      {showCookie && (
        <div className="fixed bottom-20 left-4 right-4 md:bottom-6 md:left-6 md:right-auto md:max-w-sm z-50 rounded-sm border border-[#1C1A17]/15 bg-[#1C1A17] p-4 text-[#FAF7F2] shadow-xl">
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs leading-relaxed text-gray-200">
              We use essential cookies to ensure a smooth browsing experience. By continuing, you agree to our{" "}
              <Link href="/privacy-policy" className="underline text-[#A8653E]">
                Privacy Policy
              </Link>
              .
            </p>
            <button
              type="button"
              onClick={acceptCookies}
              aria-label="Close cookie notice"
              className="text-gray-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={acceptCookies}
              className="rounded-sm bg-[#A8653E] px-3 py-1.5 text-xs font-semibold text-[#1C1A17] hover:bg-[#B8734B]"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}
