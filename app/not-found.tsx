import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-28 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A8653E]">404 Error</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-[#1C1A17] sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-600">
        The page you are looking for may have been moved or does not exist. Explore our corporate suites or request a rate card.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm bg-[#1C1A17] px-6 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-[#2A2622]"
        >
          <ArrowLeft className="h-4 w-4 text-[#A8653E]" />
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="rounded-sm border border-[#1C1A17] px-6 py-3 text-sm font-medium text-[#1C1A17] hover:bg-[#1C1A17]/5"
        >
          Request Corporate Rates
        </Link>
      </div>
    </section>
  );
}
