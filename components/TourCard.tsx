import Link from "next/link";
import { Clock, Users, MapPin, Star } from "lucide-react";
import { Tour } from "@/data/tours";

export default function TourCard({ tour }: { tour: Tour }) {
  const emoji: Record<string, string> = {
    Cultural: "🏯",
    Adventure: "🏔️",
    Nature: "🌿",
    "Food & Culture": "🥟",
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      {/* Cover image placeholder */}
      <div className="relative h-52 bg-gradient-to-br from-red-800 to-orange-600 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-20 text-8xl select-none">
          {emoji[tour.category] || "🇨🇳"}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          {tour.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="tag text-xs">
              {tag}
            </span>
          ))}
        </div>

        {/* Price badge */}
        <div className="absolute top-3 right-3 bg-black/70 text-white text-sm font-bold px-3 py-1 rounded-full">
          From ${tour.priceUSD.group.toLocaleString()}
          <span className="text-xs font-normal">/pp</span>
        </div>

        {/* Title on image */}
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white/80 text-xs mb-1">{tour.category}</p>
          <h3
            className="text-white font-bold text-lg leading-tight group-hover:text-yellow-300 transition-colors"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {tour.title}
          </h3>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5">
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{tour.subtitle}</p>

        {/* Meta info */}
        <div className="grid grid-cols-2 gap-2 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-red-500" />
            {tour.duration.split(" /")[0]}
          </div>
          <div className="flex items-center gap-1.5">
            <Users size={14} className="text-red-500" />
            {tour.groupSize}
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={14} className="text-red-500" />
            {tour.destinations[0]}
          </div>
          <div className="flex items-center gap-1.5">
            <Star size={14} className="text-yellow-500 fill-yellow-500" />
            {tour.difficulty}
          </div>
        </div>

        {/* Destinations */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tour.destinations.map((d) => (
            <span
              key={d}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
            >
              {d}
            </span>
          ))}
        </div>

        <Link href={`/tours/${tour.slug}`} className="inline-flex items-center gap-2 bg-red-700 hover:bg-red-800 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-lg w-full justify-center text-sm py-2.5">
          View Itinerary
        </Link>
      </div>
    </div>
  );
}
