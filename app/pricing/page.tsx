"use client";

import { useState } from "react";
import Link from "next/link";
import { tours } from "@/data/tours";
import { Check, ArrowRight } from "lucide-react";

const PACKAGES = [
  {
    id: "standard",
    name: "Standard",
    badge: "",
    multiplier: 1.0,
    hotel: "4-Star Hotels",
    guideType: "Shared English Guide",
    transport: "Bullet Train (economy)",
    support: "Email + WeChat",
    extras: ["Basic visa support", "Airport transfers"],
    color: "border-gray-200",
    buttonClass: "inline-flex items-center gap-2 border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white font-semibold px-6 py-3 rounded-full transition-all",
  },
  {
    id: "premium",
    name: "Premium",
    badge: "Most Popular",
    multiplier: 1.3,
    hotel: "4-Star+ Boutique Hotels",
    guideType: "Dedicated Private Guide",
    transport: "Bullet Train (1st class)",
    support: "WhatsApp 24/7",
    extras: ["Full visa support", "Airport transfers", "SIM card included", "Travel photo service"],
    color: "border-red-500",
    buttonClass: "inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-semibold px-6 py-3 rounded-full transition-all shadow-lg",
  },
  {
    id: "luxury",
    name: "Luxury",
    badge: "VIP",
    multiplier: 1.7,
    hotel: "5-Star Luxury Hotels",
    guideType: "Senior Expert Guide",
    transport: "Private car or 1st class flights",
    support: "Dedicated concierge 24/7",
    extras: [
      "Full visa + permit services",
      "Premium airport lounge access",
      "Professional photographer",
      "Flexible date changes",
      "Exclusive access & experiences",
    ],
    color: "border-yellow-500",
    buttonClass: "inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-semibold px-6 py-3 rounded-full transition-all shadow-lg",
  },
];

export default function PricingPage() {
  const [groupSize, setGroupSize] = useState(2);
  const [selectedTour, setSelectedTour] = useState(tours[0]);

  const basePrice = () => {
    if (groupSize === 1) return selectedTour.priceUSD.solo;
    if (groupSize === 2) return selectedTour.priceUSD.couple;
    return selectedTour.priceUSD.group;
  };

  const totalForPackage = (multiplier: number) => {
    const pp = Math.round(basePrice() * multiplier);
    return { perPerson: pp, total: pp * groupSize };
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-red-900 to-stone-900 text-white pt-32 pb-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Transparent Pricing
          </h1>
          <p className="text-white/70 text-lg">
            All prices in USD. No hidden fees. No surprises.
          </p>
        </div>
      </div>

      {/* Calculator */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
            Price Calculator
          </h2>
          <p className="text-gray-600">Select a tour and group size to see instant pricing.</p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Tour</label>
              <select
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:ring-2 focus:ring-red-500"
                value={selectedTour.slug}
                onChange={(e) => setSelectedTour(tours.find((t) => t.slug === e.target.value)!)}
              >
                {tours.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.title} ({t.duration.split(" /")[0]})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Group Size: <span className="text-red-700">{groupSize} {groupSize === 1 ? "person" : "people"}</span>
              </label>
              <input
                type="range"
                min={1}
                max={12}
                value={groupSize}
                onChange={(e) => setGroupSize(Number(e.target.value))}
                className="w-full accent-red-600"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>1 (Solo)</span>
                <span>2 (Couple)</span>
                <span>12 (Group)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Package comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => {
            const pricing = totalForPackage(pkg.multiplier);
            return (
              <div
                key={pkg.id}
                className={`relative bg-white rounded-2xl border-2 p-6 ${pkg.color} ${
                  pkg.id === "premium" ? "shadow-xl scale-[1.02]" : "shadow-md"
                }`}
              >
                {pkg.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-700 text-white text-xs font-bold px-4 py-1 rounded-full">
                    {pkg.badge}
                  </div>
                )}

                <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
                  {pkg.name}
                </h3>

                <div className="mb-4">
                  <div className="text-3xl font-bold text-red-700">
                    ${pricing.perPerson.toLocaleString()}
                    <span className="text-base font-normal text-gray-500">/person</span>
                  </div>
                  {groupSize > 1 && (
                    <div className="text-sm text-gray-500">
                      Total: ${pricing.total.toLocaleString()} for {groupSize} people
                    </div>
                  )}
                </div>

                <div className="space-y-2 mb-6 text-sm text-gray-700">
                  <div className="flex items-start gap-2">
                    <Check size={14} className="text-green-600 mt-0.5 shrink-0" />
                    {pkg.hotel}
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={14} className="text-green-600 mt-0.5 shrink-0" />
                    {pkg.guideType}
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={14} className="text-green-600 mt-0.5 shrink-0" />
                    {pkg.transport}
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={14} className="text-green-600 mt-0.5 shrink-0" />
                    {pkg.support}
                  </div>
                  {pkg.extras.map((e) => (
                    <div key={e} className="flex items-start gap-2">
                      <Check size={14} className="text-green-600 mt-0.5 shrink-0" />
                      {e}
                    </div>
                  ))}
                </div>

                <Link
                  href={`/contact?tour=${selectedTour.slug}&package=${pkg.id}&group=${groupSize}`}
                  className={`${pkg.buttonClass} w-full justify-center text-sm`}
                >
                  Book {pkg.name}
                </Link>
              </div>
            );
          })}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          * Prices are estimates. Final quote provided after consultation. Includes accommodation, guide, transport & tickets.
          <br />
          International flights, visa fees, and travel insurance not included.
        </p>
      </section>

      {/* What's always included */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center" style={{ fontFamily: "var(--font-playfair)" }}>
            Always Included in Every Tour
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "Private English-speaking guide",
              "All domestic transportation",
              "Hotel accommodation",
              "All entrance tickets",
              "Airport & station transfers",
              "Visa documentation guidance",
              "Daily breakfast",
              "Emergency support 24/7",
              "Pre-trip planning consultation",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 bg-white p-4 rounded-xl shadow-sm">
                <Check size={16} className="text-green-600 shrink-0" />
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ on pricing */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center" style={{ fontFamily: "var(--font-playfair)" }}>
            Pricing FAQs
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "How do I pay?",
                a: "We accept wire transfer, PayPal, and major credit cards (Visa, Mastercard, AmEx). A 30% deposit confirms your booking; the balance is due 30 days before departure.",
              },
              {
                q: "What is your cancellation policy?",
                a: "Cancel 60+ days before: full refund. 30–60 days: 70% refund. 15–30 days: 50% refund. Under 15 days: non-refundable. We strongly recommend travel insurance.",
              },
              {
                q: "Can I customize a tour to reduce the price?",
                a: "Absolutely. We can adjust hotel tiers, skip optional activities, or modify the itinerary to fit your budget. Contact us and we'll find the right balance.",
              },
              {
                q: "Are there any hidden fees?",
                a: "Never. The quote we send is final. The only extras are items explicitly listed as 'not included': international flights, visa fees, personal expenses, and tips.",
              },
            ].map((item) => (
              <details key={item.q} className="group bg-white border border-gray-200 rounded-xl p-5 cursor-pointer">
                <summary className="font-semibold text-gray-900 flex justify-between items-center select-none">
                  {item.q}
                  <span className="text-gray-400 group-open:rotate-180 transition-transform text-xl">↓</span>
                </summary>
                <p className="text-gray-600 text-sm mt-3 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-red-700 text-white px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Get Your Personalized Quote
          </h2>
          <p className="text-white/80 mb-8">
            Tell us your travel dates, group size, and interests. We'll send a detailed proposal within 24 hours.
          </p>
          <Link href="/contact" className="bg-white text-red-700 hover:bg-yellow-50 font-bold px-8 py-4 rounded-full inline-flex items-center gap-2 transition-all">
            Request Free Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
