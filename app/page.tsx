import Link from "next/link";
import { ArrowRight, Shield, Users, Star, Globe, CheckCircle } from "lucide-react";
import TourCard from "@/components/TourCard";
import { getFeaturedTours } from "@/data/tours";

const stats = [
  { value: "500+", label: "Happy Travelers" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "5-Star Reviews" },
  { value: "30+", label: "Destinations" },
];

const whyUs = [
  {
    icon: "🗣️",
    title: "English-Only Communication",
    desc: "Your guide, driver, and support team communicate entirely in English. No language barriers, ever.",
  },
  {
    icon: "🔒",
    title: "Visa & Permit Handled",
    desc: "We handle all China visas, Tibet permits, and documentation — you just pack your bags.",
  },
  {
    icon: "⚡",
    title: "Private, Never Group",
    desc: "Your tour is exclusively yours. No sharing buses with strangers. Your pace, your interests.",
  },
  {
    icon: "💳",
    title: "USD Pricing, Secure Booking",
    desc: "Pay in USD with full payment protection. Clear pricing, no hidden fees.",
  },
  {
    icon: "📱",
    title: "24/7 WhatsApp Support",
    desc: "Something unexpected? We're a WhatsApp message away — day or night, anywhere in China.",
  },
  {
    icon: "✈️",
    title: "Seamless Logistics",
    desc: "Bullet trains, domestic flights, airport pickups — all pre-booked and confirmed before you arrive.",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    from: "San Francisco, CA",
    rating: 5,
    text: "We did the Classic China tour in October. Our guide Kevin was phenomenal — knowledgeable, funny, and thoughtful. The Great Wall at sunrise with just our family was something I'll never forget.",
    tour: "Classic China Highlights",
  },
  {
    name: "James & Linda T.",
    from: "Toronto, Canada",
    rating: 5,
    text: "The Tibet journey was the most profound travel experience of our lives. China Journey handled every detail of the altitude acclimatization. Seeing Everest at sunrise was life-changing.",
    tour: "Tibet Spiritual Journey",
  },
  {
    name: "Robert K.",
    from: "Austin, TX",
    rating: 5,
    text: "I was nervous about traveling to China solo. These guys made it effortless. The Silk Road itinerary was perfectly paced — I saw things I didn't even know existed. Already planning my next trip.",
    tour: "Silk Road Adventure",
  },
];

const destinations = [
  { name: "Beijing", emoji: "🏯", desc: "Great Wall · Forbidden City · Hutongs" },
  { name: "Xi'an", emoji: "⚔️", desc: "Terracotta Warriors · Silk Road · Tang Dynasty" },
  { name: "Shanghai", emoji: "🌆", desc: "The Bund · Modern Skyline · French Concession" },
  { name: "Yunnan", emoji: "🌿", desc: "Tiger Leaping Gorge · Minority Villages · Snow Mountains" },
  { name: "Tibet", emoji: "🙏", desc: "Potala Palace · Everest · Tibetan Buddhism" },
  { name: "Silk Road", emoji: "🐪", desc: "Dunhuang Caves · Gobi Desert · Kashgar Bazaar" },
];

export default function HomePage() {
  const featuredTours = getFeaturedTours();

  return (
    <div>
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient (replace with actual image) */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-stone-900 to-amber-950">
          <div className="absolute inset-0 opacity-10 text-[30rem] flex items-center justify-center select-none pointer-events-none">
            🐉
          </div>
        </div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-2 text-sm mb-8">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            <span>Trusted by 500+ North American Travelers</span>
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Discover the Real China
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-4 max-w-3xl mx-auto leading-relaxed">
            Private, curated journeys through ancient dynasties, sacred mountains, and living cultures.
            Designed specifically for North American travelers.
          </p>
          <p className="text-white/60 mb-10">
            🛂 Visa assistance included &nbsp;·&nbsp; 🗣️ English-speaking guides &nbsp;·&nbsp; 💰 USD pricing
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tours" className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-lg text-lg px-8 py-4">
              Explore All Tours <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-red-700 font-semibold px-6 py-3 rounded-full transition-all text-lg px-8 py-4">
              Get a Free Quote
            </Link>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-sm flex flex-col items-center gap-2 animate-bounce">
          <span>Scroll to explore</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* ─── STATS ───────────────────────────────────────────────── */}
      <section className="bg-red-700 text-white py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-bold mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
                  {s.value}
                </div>
                <div className="text-red-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED TOURS ───────────────────────────────────────── */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3">Handpicked Itineraries</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Most Popular Tours</h2>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto text-center">
            From iconic landmarks to hidden gems — each tour is meticulously designed to show you the best of China.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTours.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/tours" className="inline-flex items-center gap-2 border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white font-semibold px-6 py-3 rounded-full transition-all">
            View All Tours <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ─── DESTINATIONS ─────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3">Where Will You Go?</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Top Destinations</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {destinations.map((d) => (
              <Link
                href="/tours"
                key={d.name}
                className="group bg-white rounded-2xl p-5 text-center shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
              >
                <div className="text-4xl mb-3">{d.emoji}</div>
                <div className="font-bold text-gray-900 mb-1 group-hover:text-red-700 transition-colors">
                  {d.name}
                </div>
                <div className="text-xs text-gray-500 leading-relaxed">{d.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY US ───────────────────────────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-red-600 font-semibold text-sm uppercase tracking-widest mb-3">Why China Journey</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Built for North American Travelers</h2>
            <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto text-center">
              We understand what you need — and what worries you. We've solved it all.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item) => (
              <div key={item.title} className="p-6 rounded-2xl border border-gray-100 hover:border-red-100 hover:bg-red-50/30 transition-all">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────────── */}
      <section className="py-20 bg-gray-900 text-white px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-red-400 font-semibold text-sm uppercase tracking-widest mb-3">Real Travelers, Real Stories</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>
              What Our Guests Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-gray-800 rounded-2xl p-6">
                <div className="flex text-yellow-400 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="border-t border-gray-700 pt-4">
                  <div className="font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.from}</div>
                  <div className="text-xs text-red-400 mt-1">{t.tour}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ TEASER ───────────────────────────────────────────── */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Common Questions</h2>
          </div>
          <div className="space-y-4">
            {[
              {
                q: "Do I need a visa to visit China?",
                a: "Yes. US and Canadian citizens require a Chinese tourist visa. We provide full documentation support and a step-by-step guide. The process takes about 2 weeks.",
              },
              {
                q: "Is China safe for Western travelers?",
                a: "China is extremely safe for tourists. Crime targeting visitors is very rare. Our guides ensure you're always in the right place at the right time.",
              },
              {
                q: "How far in advance should I book?",
                a: "We recommend 2–3 months in advance for peak seasons (May, October). Off-season tours can often be arranged in 3–4 weeks.",
              },
              {
                q: "What payment methods do you accept?",
                a: "Wire transfer, credit card (Visa/Mastercard), and PayPal. All payments in USD with a clear invoicing system.",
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

      {/* ─── CTA ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-r from-red-700 to-red-900 text-white px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-5xl mb-6">🇨🇳</div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Ready to Discover China?
          </h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Tell us your dream trip — we'll craft a private itinerary tailored exactly to your interests, timeline, and budget. No pressure, no obligations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-red-700 hover:bg-yellow-50 font-bold px-8 py-4 rounded-full text-lg transition-all inline-flex items-center gap-2">
              Get My Free Quote <ArrowRight size={18} />
            </Link>
            <Link href="/tours" className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-red-700 font-semibold px-6 py-3 rounded-full transition-all text-lg px-8 py-4">
              Browse Tours
            </Link>
          </div>
          <p className="text-white/50 text-sm mt-6">
            <CheckCircle size={14} className="inline mr-1" />
            Free consultation · No booking fees · 100% customizable
          </p>
        </div>
      </section>
    </div>
  );
}
