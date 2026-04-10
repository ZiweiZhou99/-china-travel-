import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, Users, MapPin, Star, Check, X, ArrowLeft, Calendar } from "lucide-react";
import { getTourBySlug, tours } from "@/data/tours";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) return {};
  return {
    title: `${tour.title} | China Journey`,
    description: tour.overview.slice(0, 160),
  };
}

export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);
  if (!tour) notFound();

  const categoryEmoji: Record<string, string> = {
    Cultural: "🏯",
    Adventure: "🏔️",
    Nature: "🌿",
    "Food & Culture": "🥟",
  };

  return (
    <div>
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-red-900 via-stone-900 to-amber-950 pt-24 pb-12 px-4">
        <div className="absolute inset-0 opacity-5 text-[20rem] flex items-center justify-center select-none pointer-events-none">
          {categoryEmoji[tour.category] || "🇨🇳"}
        </div>
        <div className="max-w-5xl mx-auto relative">
          <Link href="/tours" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft size={14} />
            Back to Tours
          </Link>

          <div className="flex flex-wrap gap-2 mb-4">
            {tour.tags.map((tag) => (
              <span key={tag} className="bg-white/10 text-white/80 text-xs px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          <h1
            className="text-4xl md:text-5xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {tour.title}
          </h1>
          <p className="text-white/70 text-xl mb-8">{tour.subtitle}</p>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-6 text-white/80 text-sm">
            <div className="flex items-center gap-1.5"><Clock size={15} /> {tour.duration}</div>
            <div className="flex items-center gap-1.5"><Users size={15} /> {tour.groupSize}</div>
            <div className="flex items-center gap-1.5"><MapPin size={15} /> {tour.startCity} → {tour.endCity}</div>
            <div className="flex items-center gap-1.5"><Star size={15} className="text-yellow-400 fill-yellow-400" /> {tour.difficulty}</div>
            <div className="flex items-center gap-1.5"><Calendar size={15} /> Best: {tour.bestSeason}</div>
          </div>
        </div>
      </div>

      {/* Main content + Sidebar */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <section>
              <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                Tour Overview
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">{tour.overview}</p>
            </section>

            {/* Highlights */}
            <section>
              <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                Tour Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tour.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2 bg-red-50 p-3 rounded-xl">
                    <Check size={16} className="text-red-600 mt-0.5 shrink-0" />
                    <span className="text-gray-800 text-sm">{h}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Day-by-day Itinerary */}
            <section>
              <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
                Day-by-Day Itinerary
              </h2>
              <div className="space-y-4">
                {tour.itinerary.map((day) => (
                  <details key={day.day} className="group border border-gray-200 rounded-xl overflow-hidden">
                    <summary className="flex items-center gap-4 p-4 cursor-pointer select-none hover:bg-gray-50 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-red-700 text-white font-bold flex items-center justify-center shrink-0 text-sm">
                        {day.day}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">{day.title}</div>
                        <div className="text-xs text-gray-500">{day.highlights.slice(0, 3).join(" · ")}</div>
                      </div>
                      <span className="text-gray-400 group-open:rotate-180 transition-transform text-lg">↓</span>
                    </summary>
                    <div className="px-4 pb-4 pt-2 bg-gray-50 border-t border-gray-100">
                      <p className="text-gray-700 text-sm leading-relaxed mb-3">{day.description}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                        <span>🍽️ <strong>Meals:</strong> {day.meals}</span>
                        {day.accommodation && (
                          <span>🏨 <strong>Stay:</strong> {day.accommodation}</span>
                        )}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Included / Excluded */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-4 text-green-700">✅ What's Included</h3>
                <ul className="space-y-2">
                  {tour.included.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                      <Check size={14} className="text-green-600 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4 text-red-700">❌ Not Included</h3>
                <ul className="space-y-2">
                  {tour.excluded.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                      <X size={14} className="text-red-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Right: Booking sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Price Card */}
              <div className="bg-white border-2 border-red-100 rounded-2xl p-6 shadow-lg mb-6">
                <h3 className="font-bold text-lg mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                  Tour Pricing (USD)
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <div>
                      <div className="font-semibold text-gray-900">Solo Traveler</div>
                      <div className="text-xs text-gray-500">1 person</div>
                    </div>
                    <div className="text-2xl font-bold text-red-700">
                      ${tour.priceUSD.solo.toLocaleString()}
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-50 border border-red-100 rounded-xl">
                    <div>
                      <div className="font-semibold text-gray-900">Couple / Pair</div>
                      <div className="text-xs text-gray-500">per person, 2 people</div>
                    </div>
                    <div className="text-2xl font-bold text-red-700">
                      ${tour.priceUSD.couple.toLocaleString()}
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <div>
                      <div className="font-semibold text-gray-900">Group (3+)</div>
                      <div className="text-xs text-gray-500">per person, 3–12 people</div>
                    </div>
                    <div className="text-2xl font-bold text-red-700">
                      ${tour.priceUSD.group.toLocaleString()}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mb-5 leading-relaxed">
                  * Prices based on double-occupancy hotels. Solo supplement applies. Contact us for custom group pricing.
                </p>

                <Link
                  href={`/contact?tour=${tour.slug}`}
                  className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-lg w-full justify-center"
                >
                  Book This Tour
                </Link>
                <Link
                  href={`/contact?tour=${tour.slug}&type=quote`}
                  className="inline-flex items-center gap-2 border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white font-semibold px-6 py-3 rounded-full transition-all w-full justify-center mt-3"
                >
                  Request a Quote
                </Link>
              </div>

              {/* Trust signals */}
              <div className="bg-gray-50 rounded-2xl p-5 text-sm space-y-3">
                <div className="flex items-start gap-2">
                  <span className="text-green-500">✅</span>
                  <span className="text-gray-700">Free consultation, no obligation</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-500">✅</span>
                  <span className="text-gray-700">Visa documentation support included</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-500">✅</span>
                  <span className="text-gray-700">100% private tour — no strangers</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-500">✅</span>
                  <span className="text-gray-700">Flexible cancellation policy</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-500">✅</span>
                  <span className="text-gray-700">24/7 WhatsApp support in China</span>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/15551234567"
                className="mt-4 flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white rounded-xl p-4 transition-colors"
              >
                <span className="text-2xl">💬</span>
                <div>
                  <div className="font-semibold">Chat on WhatsApp</div>
                  <div className="text-xs text-green-100">Usually responds within 1 hour</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
