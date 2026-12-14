"use client";

import { useState, useEffect, FormEvent } from "react";
import { CreditCard, CheckCircle2, Printer, ShieldCheck } from "lucide-react";
import {
  defaultSuites,
  getSuites,
  saveSuites,
  getBookings,
  saveBookings,
  SuiteItem,
  BookingRecord,
} from "@/lib/store";

export function OnlineBooking() {
  const [suites, setSuites] = useState<SuiteItem[]>(defaultSuites);
  const [selectedSuiteId, setSelectedSuiteId] = useState("1bhk");
  const [stayType, setStayType] = useState<"monthly" | "daily">("monthly");
  const [paymentMethod, setPaymentMethod] = useState("UPI / Corporate Card");
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  useEffect(() => {
    setSuites(getSuites());
  }, []);

  const activeSuite = suites.find((s) => s.id === selectedSuiteId) || suites[0];
  const baseAmount = stayType === "monthly" ? activeSuite.monthlyRate : activeSuite.dailyRate;
  const gstAmount = Math.round(baseAmount * 0.12);
  const totalAmount = baseAmount + gstAmount;
  const isSoldOut = activeSuite.status === "Sold Out" || activeSuite.availableUnits <= 0;

  function handleBookingSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSoldOut) return;

    const fd = new FormData(e.currentTarget);
    const newBooking: BookingRecord = {
      id: `RYL-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      guestName: String(fd.get("guestName") || ""),
      companyName: String(fd.get("companyName") || "Individual / Executive"),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      suiteId: activeSuite.id,
      suiteName: activeSuite.name,
      checkIn: String(fd.get("checkIn") || ""),
      checkOut: String(fd.get("checkOut") || ""),
      guests: Number(fd.get("guests") || 1),
      amount: baseAmount,
      gstAmount,
      totalAmount,
      paymentMethod,
      paymentStatus: "Paid",
      bookingStatus: "Confirmed",
      createdAt: new Date().toISOString(),
    };

    // Save booking
    const existing = getBookings();
    saveBookings([newBooking, ...existing]);

    // Decrement available units in live store
    const updatedSuites = suites.map((s) =>
      s.id === activeSuite.id
        ? {
            ...s,
            availableUnits: Math.max(0, s.availableUnits - 1),
            status: s.availableUnits - 1 <= 0 ? ("Sold Out" as const) : s.status,
          }
        : s
    );
    saveSuites(updatedSuites);
    setSuites(updatedSuites);
    setConfirmedBooking(newBooking);
  }

  if (confirmedBooking) {
    return (
      <div className="rounded-sm border border-emerald-200 bg-emerald-50 p-6 sm:p-8 text-emerald-950">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-7 w-7 text-emerald-700 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Payment Successful • Booking Confirmed
            </p>
            <h3 className="mt-1 font-serif text-2xl font-bold">
              Booking ID: {confirmedBooking.id}
            </h3>
            <p className="mt-1 text-sm text-emerald-900">
              Thank you, <strong>{confirmedBooking.guestName}</strong>. Your reservation for{" "}
              <strong>{confirmedBooking.suiteName}</strong> is confirmed.
            </p>

            <div className="mt-5 rounded-sm border border-emerald-200 bg-white p-4 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-gray-600">Company / Guest:</span>
                <span className="font-semibold">{confirmedBooking.companyName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Check-In / Check-Out:</span>
                <span className="font-semibold">
                  {confirmedBooking.checkIn} → {confirmedBooking.checkOut}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Base Tariff:</span>
                <span>₹{confirmedBooking.amount.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">GST (12%):</span>
                <span>₹{confirmedBooking.gstAmount.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between border-t pt-1.5 font-bold text-sm text-[#1C1A17]">
                <span>Total Paid ({confirmedBooking.paymentMethod}):</span>
                <span>₹{confirmedBooking.totalAmount.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-sm bg-[#1C1A17] px-4 py-2 text-xs font-semibold text-[#FAF7F2]"
              >
                <Printer className="h-4 w-4 text-[#A8653E]" />
                Print GST Receipt
              </button>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="rounded-sm border border-emerald-700 px-4 py-2 text-xs font-semibold text-emerald-900"
              >
                Book Another Suite
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleBookingSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Select Suite *
          </label>
          <select
            value={selectedSuiteId}
            onChange={(e) => setSelectedSuiteId(e.target.value)}
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#A8653E] focus:outline-none"
          >
            {suites.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.availableUnits > 0 ? `${s.availableUnits} Available` : "Sold Out"})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Stay Plan *
          </label>
          <select
            value={stayType}
            onChange={(e) => setStayType(e.target.value as "monthly" | "daily")}
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#A8653E] focus:outline-none"
          >
            <option value="monthly">Monthly Corporate (₹{activeSuite.monthlyRate.toLocaleString("en-IN")})</option>
            <option value="daily">Daily Executive (₹{activeSuite.dailyRate.toLocaleString("en-IN")})</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Guest Full Name *
          </label>
          <input
            name="guestName"
            type="text"
            required
            placeholder="Full Name"
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#A8653E] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Company Name (for GST Invoice)
          </label>
          <input
            name="companyName"
            type="text"
            placeholder="Company Pvt. Ltd."
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#A8653E] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Email *
          </label>
          <input
            name="email"
            type="email"
            required
            placeholder="name@company.com"
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#A8653E] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            name="phone"
            type="tel"
            required
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#A8653E] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Check-In *
          </label>
          <input
            name="checkIn"
            type="date"
            required
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#A8653E] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Check-Out *
          </label>
          <input
            name="checkOut"
            type="date"
            required
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#A8653E] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
            Guests
          </label>
          <input
            name="guests"
            type="number"
            min={1}
            max={4}
            defaultValue={1}
            className="w-full rounded-sm border border-gray-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#A8653E] focus:outline-none"
          />
        </div>
      </div>

      {/* Payment Summary */}
      <div className="rounded-sm border border-[#A8653E]/40 bg-[#F2ECE4] p-4 space-y-2 text-xs">
        <div className="flex justify-between text-[#3D3833]">
          <span>Suite Tariff ({activeSuite.name})</span>
          <span>₹{baseAmount.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between text-[#3D3833]">
          <span>GST (12%)</span>
          <span>₹{gstAmount.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between border-t border-[#1C1A17]/15 pt-2 text-sm font-bold text-[#1C1A17]">
          <span>Total Payable</span>
          <span>₹{totalAmount.toLocaleString("en-IN")}</span>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-1.5">
          Payment Method
        </label>
        <div className="grid grid-cols-3 gap-2">
          {["UPI / QR", "Corporate Card", "NetBanking"].map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => setPaymentMethod(method)}
              className={`rounded-sm py-2 text-xs font-semibold border transition-colors ${
                paymentMethod === method
                  ? "bg-[#1C1A17] text-[#FAF7F2] border-[#1C1A17]"
                  : "bg-white text-[#3D3833] border-gray-300"
              }`}
            >
              {method}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSoldOut}
        className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#A8653E] px-6 py-3.5 text-sm font-bold text-[#1C1A17] hover:bg-[#B8734B] disabled:opacity-50"
      >
        <CreditCard className="h-4 w-4" />
        {isSoldOut
          ? "Selected Suite is Sold Out"
          : `Pay ₹${totalAmount.toLocaleString("en-IN")} & Confirm Booking`}
      </button>

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500">
        <ShieldCheck className="h-3.5 w-3.5 text-[#A8653E]" />
        Instant GST Receipt generated upon payment. Changes reflect live in Admin Dashboard.
      </p>
    </form>
  );
}
