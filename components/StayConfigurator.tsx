"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, ArrowRight, Building2, Users, Calendar } from "lucide-react";

const suiteOptions = ["Executive Studio", "1 BHK Suite", "2 BHK Residence", "Mixed Allocation"];
const teamOptions = ["1–2 Executives", "3–5 Executives", "6–10 Executives", "10+ Team"];
const durationOptions = ["1–3 Months", "3–6 Months", "6–12 Months", "Annual Contract"];

export function StayConfigurator() {
  const [suite, setSuite] = useState("1 BHK Suite");
  const [team, setTeam] = useState("3–5 Executives");
  const [duration, setDuration] = useState("3–6 Months");

  return (
    <section className="mx-auto max-w-7xl px-4 pt-14 pb-6 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-sm border border-[#1C1A17]/15 bg-white shadow-sm">
        <div className="bg-[#1C1A17] px-6 py-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A8653E]">
              Quick B2B Estimator
            </p>
            <h2 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#FAF7F2]">
              Configure Your Corporate Stay Requirement
            </h2>
          </div>
          <span className="text-xs text-[#FAF7F2]/75">
            Instant tailored rate card • Zero brokerage
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            {/* Suite Type */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-2.5">
                <Building2 className="h-4 w-4 text-[#A8653E]" />
                1. Preferred Suite Type
              </label>
              <div className="flex flex-wrap gap-2">
                {suiteOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSuite(opt)}
                    className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-colors ${
                      suite === opt
                        ? "bg-[#1C1A17] text-[#FAF7F2]"
                        : "border border-[#1C1A17]/15 bg-[#FAF7F2] text-[#3D3833] hover:border-[#A8653E]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Team Size */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-2.5">
                <Users className="h-4 w-4 text-[#A8653E]" />
                2. Team Size
              </label>
              <div className="flex flex-wrap gap-2">
                {teamOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setTeam(opt)}
                    className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-colors ${
                      team === opt
                        ? "bg-[#1C1A17] text-[#FAF7F2]"
                        : "border border-[#1C1A17]/15 bg-[#FAF7F2] text-[#3D3833] hover:border-[#A8653E]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-2.5">
                <Calendar className="h-4 w-4 text-[#A8653E]" />
                3. Contract Duration
              </label>
              <div className="flex flex-wrap gap-2">
                {durationOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDuration(opt)}
                    className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-colors ${
                      duration === opt
                        ? "bg-[#1C1A17] text-[#FAF7F2]"
                        : "border border-[#1C1A17]/15 bg-[#FAF7F2] text-[#3D3833] hover:border-[#A8653E]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-5 rounded-sm border border-[#A8653E]/35 bg-[#F2ECE4] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A8653E]">
              Selected Corporate Plan
            </p>
            <p className="mt-1.5 font-serif text-lg font-semibold text-[#1C1A17]">
              {suite} • {team}
            </p>
            <p className="text-xs text-[#3D3833]">Duration: {duration}</p>

            <ul className="mt-4 space-y-2 text-xs text-[#3D3833] border-t border-[#1C1A17]/10 pt-4">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#A8653E] shrink-0" />
                <span>GST-compliant monthly corporate invoicing</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#A8653E] shrink-0" />
                <span>Daily housekeeping, Wi-Fi & 100% power backup</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#A8653E] shrink-0" />
                <span>Dedicated account manager & 24x7 front desk</span>
              </li>
            </ul>

            <Link
              href={`/contact?suite=${encodeURIComponent(suite)}&team=${encodeURIComponent(team)}&duration=${encodeURIComponent(duration)}`}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#1C1A17] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A2622]"
            >
              Get Custom Rate Card <ArrowRight className="h-4 w-4 text-[#A8653E]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
