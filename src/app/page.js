"use client";

/**
 * src/app/page.js - Next.js App Router Homepage
 * Editorial Cambodia travel guide featuring the Angkor Wat sunrise hero,
 * historical context, short film showcase, three travel sectors,
 * photo slideshow and Khmer cuisine preview.
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const heroAngkor = "/assets/hero_angkor.png";
const bayonBuddhaClose = "/assets/bayon_buddha_close.jpg";
const darkSkulls = "/assets/dark_skulls.jpg";
const yeakLaom = "/assets/yeak_laom.png";

const galleryAngkor = "/assets/gallery_angkor.jpg";
const galleryMuseum = "/assets/gallery_museum.jpg";
const gallerySkyline = "/assets/gallery_skyline.jpg";
const galleryPubstreet = "/assets/gallery_pubstreet.jpg";
const galleryMountain = "/assets/gallery_mountain.jpg";
const galleryFood1 = "/assets/gallery_food1.jpg";
const galleryFood2 = "/assets/gallery_food2.jpg";
const galleryFood3 = "/assets/gallery_food3.jpg";

const slideshowImages = [
  { src: galleryAngkor, label: "Angkor Wat", location: "Siem Reap Province" },
  {
    src: galleryMuseum,
    label: "National Museum",
    location: "Phnom Penh",
  },
  {
    src: gallerySkyline,
    label: "Mekong River skyline",
    location: "Phnom Penh",
  },
  { src: galleryPubstreet, label: "Heritage Quarter", location: "Siem Reap" },
  {
    src: galleryMountain,
    label: "Cardamom Mountains",
    location: "Koh Kong",
  },
];

const sectors = [
  {
    href: "/destinations?category=cultural-tourism",
    dotColor: "bg-accent",
    tag: "Heritage",
    title: "Cultural tourism",
    description:
      "Ancient Angkor temples, sandstone bas-reliefs, and royal Khmer architecture",
    cta: "Explore heritage",
    image: bayonBuddhaClose,
    alt: "Bayon Temple smiling stone towers in Siem Reap",
  },
  {
    href: "/destinations?category=dark-tourism",
    dotColor: "bg-[#c25454]",
    tag: "Remembrance",
    title: "Dark tourism",
    description:
      "Preserved memorial grounds, historical archives, and quiet places to reflect",
    cta: "Read history",
    image: darkSkulls,
    alt: "Choeung Ek memorial archive in Phnom Penh",
  },
  {
    href: "/destinations?category=eco-tourism",
    dotColor: "bg-[#6ca37b]",
    tag: "Sanctuary",
    title: "Eco-tourism",
    description:
      "Volcanic crater lakes, dense rainforests, and community-protected islands",
    cta: "Explore nature",
    image: yeakLaom,
    alt: "Yeak Laom volcanic crater lake surrounded by forest in Ratanakiri",
  },
];

const cuisineTiles = [
  {
    src: galleryFood1,
    alt: "Khmer gastronomy dish with fresh herbs",
    title: "Khmer gastronomy",
  },
  {
    src: galleryFood2,
    alt: "Traditional steamed Fish Amok in banana leaves",
    title: "Traditional Fish Amok",
  },
  {
    src: galleryFood3,
    alt: "Cambodian night market dishes and local spices",
    title: "Night market delicacies",
    wide: true,
  },
];

export default function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slideshowImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = slideshowImages[slideIndex];

  return (
    <div className="bg-page font-sans">
      {/* Hero */}
      <section className="relative min-h-[calc(100vh-4rem)] min-h-[580px] max-h-[860px] flex items-end overflow-hidden bg-dark-deep">
        <img
          src={heroAngkor}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
          alt="Angkor Wat temple towers reflected in lotus ponds at sunrise"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-deep/90 via-dark-deep/45 to-dark-deep/15" />
        <div className="absolute inset-0 md:bg-gradient-to-r md:from-dark-deep/80 md:via-dark-deep/35 md:to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-8 pb-16 pt-24">
          <div className="max-w-2xl">
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl text-dark-primary font-bold tracking-[-0.02em] leading-[1.04]">
              Discover the Best of Cambodia
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/destinations"
                className="h-11 px-5 rounded-lg bg-accent hover:bg-accent-hover text-dark-surface text-sm font-medium inline-flex items-center gap-2 transition-[background-color,transform] duration-150 active:scale-[0.98]"
              >
                <span>Explore destinations</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
              <Link
                href="/plan-trip"
                className="h-11 px-5 rounded-lg bg-dark-raised/90 hover:bg-dark-raised text-dark-primary border border-dark-hairline text-sm font-medium inline-flex items-center transition-colors duration-150"
              >
                Estimate trip cost
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 01: Cambodia's Story */}
      <section className="bg-forest text-dark-primary py-20 md:py-24 border-y border-dark-hairline">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
            <div className="md:col-span-5">
              <div className="w-fit space-y-3 text-center">
                <h2 className="font-serif text-4xl sm:text-5xl text-dark-primary font-normal leading-[1.1]">
                  Cambodia&apos;s origin
                </h2>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-xs text-dark-secondary">
                    Kingdom of Wonder
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 border-l border-dark-hairline pl-6 md:pl-10 space-y-4">
              <p className="text-base sm:text-lg text-dark-primary/90 leading-relaxed">
                Long ago, Cambodia stood at the center of the Khmer Empire,
                which built enduring sandstone complexes from Angkor Wat to
                Preah Vihear.
              </p>
              <p className="text-base text-dark-secondary leading-relaxed">
                Today, Cambodia offers everything from ancient temples and
                tropical islands to historic sites in Phnom Penh and lush
                mountain rainforests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02: Video Showcase */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-6 md:px-8 space-y-8">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl text-ink-primary font-normal leading-tight">
            Angkor Wat's Footage
          </h2>
          <div className="flex items-center gap-3">
            <span className="w-16 h-px bg-accent" />
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-hairline bg-dark-deep aspect-video">
          <iframe
            src="https://www.youtube.com/embed/RTAP1Nk9fEE?rel=0"
            title="Cambodia landscape and temple film"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </section>

      {/* 03: Three Travel Sectors */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-6 md:px-8 border-t border-hairline space-y-12">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-serif text-3xl sm:text-4xl text-ink-primary font-normal leading-tight">
            Explore by theme
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed">
            Ancient Khmer monuments, places of remembrance, and protected
            ecosystems
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sectors.map((sector) => (
            <Link
              key={sector.href}
              href={sector.href}
              className="relative overflow-hidden rounded-xl aspect-[4/5] border border-hairline hover:border-hairline-strong bg-dark-deep group block transition-colors duration-150"
            >
              <img
                src={sector.image}
                loading="lazy"
                className="w-full h-full object-cover"
                alt={sector.alt}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-deep/95 via-dark-deep/45 to-transparent flex flex-col justify-end p-6 space-y-2">
                <h3 className="font-serif text-2xl sm:text-3xl text-dark-primary font-normal">
                  {sector.title}
                </h3>
                <p className="text-sm text-dark-secondary leading-relaxed">
                  {sector.description}
                </p>
                <div className="pt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent group-hover:text-accent-hover transition-colors duration-150">
                  <span>{sector.cta}</span>
                  <ChevronRight size={16} strokeWidth={1.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 04: Visual Highlights */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-6 md:px-8 border-t border-hairline space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl text-ink-primary font-normal leading-tight">
              Wonders Captured
            </h2>
            <div className="flex items-center gap-3">
              <span className="w-16 h-px bg-accent" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Slideshow */}
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden aspect-[4/3] border border-hairline bg-dark-deep">
            <img
              src={currentSlide.src}
              loading="lazy"
              alt={`${currentSlide.label} in ${currentSlide.location}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-deep/90 via-dark-deep/20 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-dark-primary">
              <div className="space-y-1">
                <span className="text-xs text-dark-secondary block">
                  {currentSlide.location}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-dark-primary">
                  {currentSlide.label}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-xs text-dark-secondary tabular-nums mr-1">
                  {String(slideIndex + 1).padStart(2, "0")} /{" "}
                  {String(slideshowImages.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) =>
                      prev === 0 ? slideshowImages.length - 1 : prev - 1,
                    )
                  }
                  className="w-9 h-9 rounded-lg bg-dark-surface/85 hover:bg-dark-surface border border-dark-hairline text-dark-primary flex items-center justify-center transition-colors duration-150 cursor-pointer"
                  aria-label="Previous highlight"
                >
                  <ChevronLeft size={16} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) => (prev + 1) % slideshowImages.length)
                  }
                  className="w-9 h-9 rounded-lg bg-dark-surface/85 hover:bg-dark-surface border border-dark-hairline text-dark-primary flex items-center justify-center transition-colors duration-150 cursor-pointer"
                  aria-label="Next highlight"
                >
                  <ChevronRight size={16} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Khmer Cuisine Tiles */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-hairline">
              <span className="text-sm font-medium text-ink-primary">
                Khmer cuisine
              </span>
              <span className="font-mono text-xs text-ink-muted tabular-nums">
                3 dishes
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow">
              {cuisineTiles.map((tile) => (
                <Link
                  key={tile.title}
                  href="/gallery"
                  className={`rounded-xl overflow-hidden border border-hairline hover:border-hairline-strong bg-dark-deep relative block transition-colors duration-150 ${
                    tile.wide ? "sm:col-span-2 min-h-44" : "min-h-44"
                  }`}
                >
                  <img
                    src={tile.src}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    alt={tile.alt}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-deep/85 via-dark-deep/15 to-transparent" />
                  <span className="absolute bottom-3 left-4 text-sm font-medium text-dark-primary">
                    {tile.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink hover:text-ink-primary transition-colors duration-150"
          >
            <span>Open full gallery</span>
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* Closing Editorial Note */}
      <section className="py-16 md:py-20 max-w-4xl mx-auto px-6 md:px-8 border-t border-hairline">
        <h2 className="font-serif text-3xl sm:text-4xl text-ink-primary font-normal leading-tight">
          Quotes
        </h2>
        <div className="w-12 h-px bg-accent mb-6" />
        <p className="font-serif text-2xl sm:text-3xl text-ink-primary font-normal leading-snug">
          From the 12th-century sandstone galleries of Angkor to the quiet
          rainforests of the Cardamoms and the living memory of Phnom Penh,
          Cambodia rewards slow travel.
        </p>
      </section>
    </div>
  );
}
