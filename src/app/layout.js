import "./globals.css";
import {
  Instrument_Sans,
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Kantumruy_Pro,
} from "next/font/google";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { GlobalCTA } from "../components/GlobalCTA";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-cormorant",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const kantumruyPro = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  weight: ["400", "500"],
  variable: "--font-kantumruy",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://angkorlux.com"),
  title: "Angkor Lux — Cambodia Travel Guide & Trip Planner",
  description:
    "Explore Cambodian temples, historical memorials, wildlife sanctuaries, regional maps, and estimate your trip cost by day and group size.",
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Angkor Lux — Cambodia Travel Guide & Trip Planner",
    description:
      "Explore Cambodian temples, historical memorials, wildlife sanctuaries, regional maps, and estimate your trip cost by day and group size.",
    images: ["/assets/hero_angkor.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${cormorantGaramond.variable} ${ibmPlexMono.variable} ${kantumruyPro.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-page text-ink-primary selection:bg-accent/25 selection:text-ink-primary font-sans antialiased">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <GlobalCTA />
        <Footer />
      </body>
    </html>
  );
}
