"use client";

import { useState } from "react";
import { tours } from "@/data/tours";
import { Mail, Phone, MessageCircle, CheckCircle } from "lucide-react";

const TOUR_OPTIONS = [
  { value: "", label: "General Inquiry" },
  ...tours.map((t) => ({ value: t.slug, label: t.title })),
  { value: "custom", label: "Custom / Tailor-made Tour" },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    tour: "",
    groupSize: "2",
    travelDates: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-red-900 to-stone-900 text-white pt-32 pb-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Start Planning Your Trip
          </h1>
          <p className="text-white/70 text-lg">
            Tell us about your dream China journey. We'll respond within 24 hours with a custom proposal.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
                Get in Touch
              </h2>

              <div className="space-y-4">
                <a
                  href="https://wa.me/15551234567"
                  className="flex items-center gap-4 p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-colors group"
                >
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shrink-0">
                    <MessageCircle size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">WhatsApp</div>
                    <div className="text-sm text-gray-600">+1 (555) 123-4567</div>
                    <div className="text-xs text-green-600">Fastest response</div>
                  </div>
                </a>

                <a
                  href="mailto:info@chinajourney.com"
                  className="flex items-center gap-4 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
                >
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Email</div>
                    <div className="text-sm text-gray-600">info@chinajourney.com</div>
                    <div className="text-xs text-blue-600">Reply within 24 hours</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Phone (China)</div>
                    <div className="text-sm text-gray-600">+86 138 0000 0000</div>
                    <div className="text-xs text-gray-500">Mon–Fri 9am–6pm CST</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust signals */}
            <div className="bg-red-50 rounded-2xl p-5">
              <h3 className="font-bold mb-3 text-gray-900">Why inquire with us?</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  "Free consultation, no pressure",
                  "Custom itinerary within 48 hours",
                  "Transparent, all-inclusive pricing",
                  "15+ years experience with NA travelers",
                  "100% satisfaction guaranteed",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle size={14} className="text-green-600 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Office hours */}
            <div className="text-sm text-gray-600 bg-white border border-gray-200 rounded-xl p-4">
              <p className="font-semibold text-gray-800 mb-2">🕐 Response Times</p>
              <p className="mb-1">WhatsApp: Usually within 1 hour</p>
              <p className="mb-1">Email: Within 24 hours</p>
              <p className="text-xs text-gray-400 mt-2">We're in Beijing (UTC+8). WhatsApp works best for quick questions.</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-6">🎉</div>
                <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                  Thank You!
                </h2>
                <p className="text-gray-600 mb-2">Your inquiry has been sent successfully.</p>
                <p className="text-gray-500 text-sm mb-8">
                  We'll review your details and send a personalized itinerary within 24 hours.
                  Check your inbox — and your spam folder just in case!
                </p>
                <a href="https://wa.me/15551234567" className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-lg">
                  Chat on WhatsApp now
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
                  Tell Us About Your Trip
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@email.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      WhatsApp / Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+1 555 123 4567"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Interested Tour
                    </label>
                    <select
                      name="tour"
                      value={form.tour}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500 bg-white"
                    >
                      {TOUR_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Group Size
                    </label>
                    <select
                      name="groupSize"
                      value={form.groupSize}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500 bg-white"
                    >
                      {["1 (Solo)", "2 (Couple)", "3–5", "6–10", "10+"].map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Travel Dates
                    </label>
                    <input
                      type="text"
                      name="travelDates"
                      value={form.travelDates}
                      onChange={handleChange}
                      placeholder="e.g. October 2025"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Budget (per person)
                    </label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500 bg-white"
                    >
                      <option value="">Flexible</option>
                      <option value="under-2000">Under $2,000</option>
                      <option value="2000-3000">$2,000–$3,000</option>
                      <option value="3000-5000">$3,000–$5,000</option>
                      <option value="5000+">$5,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Your Message / Special Requests
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us about your interests, any mobility requirements, dietary needs, places you must see, or anything else that would help us plan your perfect trip..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-lg w-full justify-center text-base py-4 disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send My Inquiry →"}
                </button>

                <p className="text-xs text-gray-500 text-center">
                  By submitting, you agree to our Privacy Policy. We'll never spam you.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
