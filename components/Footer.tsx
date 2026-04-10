import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🐉</span>
              <span className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-playfair)" }}>
                China Journey
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              We create exceptional private tours of China for curious North American travelers. Every detail handled. Every moment curated.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">FB</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">IG</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">YT</a>
            </div>
          </div>

          {/* Popular Tours */}
          <div>
            <h4 className="text-white font-semibold mb-4">Popular Tours</h4>
            <ul className="space-y-2 text-sm">
              {[
                ["Classic China Highlights", "/tours/classic-china-highlights"],
                ["Silk Road Adventure", "/tours/silk-road-adventure"],
                ["Yunnan Nature & Culture", "/tours/yunnan-nature-culture"],
                ["Tibet Spiritual Journey", "/tours/tibet-spiritual-journey"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                ["All Tours", "/tours"],
                ["Pricing", "/pricing"],
                ["About Us", "/about"],
                ["FAQ", "/faq"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 text-red-400 shrink-0" />
                <a href="mailto:info@chinajourney.com" className="hover:text-white transition-colors">
                  info@chinajourney.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 text-red-400 shrink-0" />
                <span>WhatsApp: +1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 text-red-400 shrink-0" />
                <span>Beijing, China · Serving travelers from the US & Canada</span>
              </li>
            </ul>
            <div className="mt-6 p-3 bg-gray-800 rounded-xl text-xs text-gray-400">
              🕐 Response time: within 24 hours<br />
              💬 We speak English fluently
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2025 China Journey. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gray-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
