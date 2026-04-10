import Link from "next/link";
import { ArrowRight } from "lucide-react";

const team = [
  {
    name: "Wei Chen",
    role: "Founder & Lead Guide",
    emoji: "👨‍💼",
    bio: "Born in Beijing, educated in the US. Wei has 15+ years of experience guiding North American travelers through China. Fluent English, deep cultural knowledge, impossible to stump.",
  },
  {
    name: "Li Xia",
    role: "Operations & Logistics",
    emoji: "👩‍💻",
    bio: "The engine behind the smooth experience. Li coordinates every train ticket, hotel, and permit — so nothing is ever left to chance. Based in Shanghai.",
  },
  {
    name: "James Park",
    role: "Customer Experience",
    emoji: "🙋‍♂️",
    bio: "Canadian-Chinese, fluent in English and Mandarin. James is your first contact and handles all inquiries. He's probably the reason you're reading this right now.",
  },
];

const values = [
  {
    emoji: "🎯",
    title: "Authenticity First",
    desc: "We don't do tourist traps. Every itinerary is designed to give you genuine access to Chinese culture, history, and people.",
  },
  {
    emoji: "🛡️",
    title: "Radical Transparency",
    desc: "Clear pricing. No hidden fees. No bait-and-switch. What you see in the quote is exactly what you pay.",
  },
  {
    emoji: "🌏",
    title: "North America Focus",
    desc: "We've spent years understanding what American and Canadian travelers specifically need — from visa to jet lag to food concerns.",
  },
  {
    emoji: "♻️",
    title: "Responsible Tourism",
    desc: "We partner with local businesses, hire local guides, and avoid overcrowded spots. Tourism should benefit Chinese communities.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-red-900 to-stone-900 text-white pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-red-300 font-semibold text-sm uppercase tracking-widest mb-3">Our Story</p>
          <h1
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            We Bridge Two Worlds
          </h1>
          <p className="text-white/80 text-xl leading-relaxed max-w-3xl mx-auto">
            China Journey was born from a simple frustration: why is it so hard for North Americans to visit China confidently? We set out to change that.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-8xl text-center bg-red-50 rounded-3xl py-12">🐉</div>
          <div>
            <h2 className="text-3xl font-bold mb-5" style={{ fontFamily: "var(--font-playfair)" }}>
              How China Journey Started
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              In 2009, our founder Wei Chen returned to Beijing after 8 years in the US with a new perspective: China was extraordinary, but almost impossible to navigate for Western visitors — language barriers, visa confusion, unreliable guides, and a total lack of trustworthy English resources.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              He started guiding a few friends and families from his US network. Word spread. By 2015, China Journey was a full-time operation, and by 2020 (brief pause aside), we had helped over 400 North American families discover China's wonders.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today we're a small, passionate team that cares deeply about the quality of every single trip we run. We're not a massive tour company — we're the team you'll actually talk to.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-red-700 text-white py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "500+", label: "Travelers Hosted" },
              { value: "15+", label: "Years Operating" },
              { value: "30+", label: "Destinations Covered" },
              { value: "98%", label: "Satisfaction Rate" },
            ].map((s) => (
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

      {/* Values */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
              What We Believe In
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="flex gap-4 p-6 bg-gray-50 rounded-2xl">
                <div className="text-3xl shrink-0">{v.emoji}</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{v.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>
              Meet the Team
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl p-6 shadow-sm text-center">
                <div className="text-5xl mb-4">{member.emoji}</div>
                <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
                <p className="text-red-600 text-sm mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-red-700 to-red-900 text-white px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Ready to Travel with Us?
          </h2>
          <p className="text-white/80 mb-8">
            Join 500+ North Americans who've trusted us to show them the real China.
          </p>
          <Link href="/contact" className="bg-white text-red-700 hover:bg-yellow-50 font-bold px-8 py-4 rounded-full inline-flex items-center gap-2 transition-all">
            Plan My Trip <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
