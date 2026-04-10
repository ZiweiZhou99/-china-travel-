"use client";

import { useState } from "react";
import TourCard from "@/components/TourCard";
import { tours, categories } from "@/data/tours";

export default function ToursPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = tours.filter((t) => {
    const matchCat = activeCategory === "All" || t.category === activeCategory;
    const matchSearch =
      search === "" ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.destinations.some((d) => d.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-br from-red-900 to-stone-900 text-white pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-red-300 font-semibold text-sm uppercase tracking-widest mb-3">
            All Itineraries
          </p>
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Find Your Perfect China Tour
          </h1>
          <p className="text-white/70 text-lg mb-8">
            From 7-day highlights to 3-week adventures — all private, all in English.
          </p>

          {/* Search */}
          <div className="max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search by name or destination..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-5 py-3 rounded-full text-gray-900 text-sm outline-none shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="border-b sticky top-16 bg-white z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex gap-3 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-red-700 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <div className="text-5xl mb-4">🔍</div>
            <p>No tours match your search. Try a different keyword.</p>
          </div>
        ) : (
          <>
            <p className="text-gray-500 text-sm mb-6">
              Showing {filtered.length} tour{filtered.length !== 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((tour) => (
                <TourCard key={tour.slug} tour={tour} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* CTA */}
      <div className="bg-red-50 py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-4xl mb-4">✨</div>
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
            Don't see exactly what you want?
          </h2>
          <p className="text-gray-600 mb-6">
            Every tour is 100% customizable. Tell us your dream and we'll build it.
          </p>
          <a href="/contact" className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-lg">
            Request a Custom Tour
          </a>
        </div>
      </div>
    </div>
  );
}
