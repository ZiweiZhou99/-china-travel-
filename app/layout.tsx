import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "China Journey | Luxury Private Tours for North American Travelers",
  description:
    "Experience authentic China with expertly crafted private tours. From the Great Wall to Tibet, we create unforgettable journeys for North American travelers. Custom itineraries, English-speaking guides, hassle-free.",
  keywords:
    "China travel, China tours, private tours China, Great Wall tours, Tibet tours, Silk Road, North America China travel",
  openGraph: {
    title: "China Journey | Discover the Real China",
    description:
      "Authentic private tours of China designed for North American travelers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans bg-white text-gray-900 antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
