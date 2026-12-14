import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact & Request Corporate Rates",
  description:
    "Request a B2B corporate rate card or schedule a site visit at The Royalens Suites & Service Apartments, Plot 152, Sector 51, Gurugram.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      {/* Daffodil-style Direct Reservations Header */}
      <section className="bg-[#1C1A17] py-16 text-center text-[#FAF7F2] px-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FAF7F2]/80">
          Direct Reservations
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#A8653E] sm:text-5xl">
          Inquire or Book Your Stay
        </h1>
        <p className="mt-3 mx-auto max-w-xl text-sm sm:text-base text-[#FAF7F2]/85">
          Our team is ready to assist with corporate bookings, extended stays, and medical accommodation requests.
        </p>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-sm border border-[#1C1A17]/10 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1A17] mb-1">
            Corporate &amp; Stay Enquiry
          </h2>
          <p className="text-xs text-[#3D3833] mb-6">
            Share your requirements and our corporate desk will respond within 4 hours.
          </p>
          <EnquiryForm />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-sm border border-[#1C1A17]/10 bg-[#F2ECE4] p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#1C1A17]">
              Direct Contact Details
            </h2>
            <ul className="space-y-3.5 text-sm text-gray-700">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#A8653E] shrink-0 mt-0.5" />
                <span>{siteConfig.brand.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#A8653E] shrink-0" />
                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="font-medium text-[#1C1A17] hover:underline"
                >
                  {siteConfig.brand.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#A8653E] shrink-0" />
                <span>{siteConfig.brand.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-[#A8653E] shrink-0" />
                <a
                  href="https://wa.me/919910391900"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1C1A17] hover:underline"
                >
                  WhatsApp: +91 9910391900
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#A8653E] shrink-0 mt-0.5" />
                <span>{siteConfig.brand.officeHours}</span>
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-sm border border-[#1C1A17]/15 bg-white">
            <iframe
              title="The Royalens Suites Location Map"
              src="https://www.google.com/maps?q=Plot+152,+Sector+51,+Gurugram,+Haryana&output=embed"
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
