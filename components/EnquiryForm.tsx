"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";

export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot check
    if (formData.get("botcheck")) {
      setStatus("success");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    try {
      let response: Response;
      if (accessKey) {
        formData.append("access_key", accessKey);
        formData.append("subject", "New Corporate Enquiry — The Royalens Suites");
        formData.append("from_name", "The Royalens Corporate Website");
        response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });
      } else {
        formData.append("_subject", "New Corporate Enquiry — The Royalens Suites");
        formData.append("_captcha", "false");
        response = await fetch("https://formsubmit.co/ajax/theroyalenssuites@gmail.com", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        });
      }
      const data = await response.json();
      if (data.success || data.success === "true") {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again or email theroyalenssuites@gmail.com.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-serif text-lg font-semibold">Corporate Enquiry Received</h3>
            <p className="mt-1 text-sm text-emerald-800">
              Thank you for contacting The Royalens Suites & Service Apartments. Our corporate desk will respond with a tailored rate card shortly.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-4 text-xs font-semibold underline text-emerald-900"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot field for spam protection */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      {status === "error" && (
        <div className="flex items-start gap-2.5 rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <p>{errorMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Company Name *
          </label>
          <input
            id="company"
            name="company"
            type="text"
            required
            placeholder="e.g. Acme Consulting Pvt. Ltd."
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#A8653E] focus:outline-none focus:ring-1 focus:ring-[#A8653E]"
          />
        </div>
        <div>
          <label htmlFor="contact_person" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Contact Person *
          </label>
          <input
            id="contact_person"
            name="contact_person"
            type="text"
            required
            placeholder="Full Name"
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#A8653E] focus:outline-none focus:ring-1 focus:ring-[#A8653E]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Email ID (Optional)
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@company.com"
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#A8653E] focus:outline-none focus:ring-1 focus:ring-[#A8653E]"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#A8653E] focus:outline-none focus:ring-1 focus:ring-[#A8653E]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="units" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
          Apartment Category *
        </label>
        <select
          id="units"
          name="apartment_category"
          required
          className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#A8653E] focus:outline-none focus:ring-1 focus:ring-[#A8653E]"
        >
          <option value="Studio (₹2,500 Single / ₹3,000 Double)">Studio (₹2,500 Single / ₹3,000 Double)</option>
          <option value="Studio With Kitchen (₹3,000 Single / ₹3,500 Double)">Studio With Kitchen (₹3,000 Single / ₹3,500 Double)</option>
          <option value="1 BHK (₹3,500 Single / ₹4,000 Double)">1 BHK (₹3,500 Single / ₹4,000 Double)</option>
          <option value="Premium 1 BHK (₹4,000 Single / ₹4,500 Double)">Premium 1 BHK (₹4,000 Single / ₹4,500 Double)</option>
        </select>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="checkin" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
              Tentative Check-In Date
            </label>
            <input
              id="checkin"
              name="checkin"
              type="date"
              className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#A8653E] focus:outline-none focus:ring-1 focus:ring-[#A8653E]"
            />
          </div>
          <div>
            <label htmlFor="duration" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
              Duration of Stay
            </label>
            <select
              id="duration"
              name="duration"
              className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#A8653E] focus:outline-none focus:ring-1 focus:ring-[#A8653E]"
            >
              <option value="1-3 Months">1–3 Months</option>
              <option value="3-6 Months">3–6 Months</option>
              <option value="6-12 Months">6–12 Months</option>
              <option value="12+ Months (Annual Contract)">12+ Months (Annual Contract)</option>
              <option value="Short Project (2-4 Weeks)">Short Project (2–4 Weeks)</option>
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
          Requirement Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 4}
          placeholder="Share suite preferences, billing requirements, or preferred site visit date..."
          className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#A8653E] focus:outline-none focus:ring-1 focus:ring-[#A8653E]"
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 rounded border-gray-300 text-[#1C1A17] focus:ring-[#A8653E]"
        />
        <label htmlFor="consent" className="text-xs text-gray-600 leading-relaxed">
          I confirm this is a corporate / business enquiry and consent to The Royalens Suites & Service Apartments contacting me regarding corporate rates.
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#1C1A17] px-7 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A2622] disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-[#A8653E]" />
        {status === "submitting" ? "Sending Enquiry..." : "Request Corporate Rates"}
      </button>
    </form>
  );
}
