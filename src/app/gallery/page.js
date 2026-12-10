"use client";

/**
 * src/app/gallery/page.js - Next.js App Router Photo Gallery
 * Category filtering (All photos, Cultural, Food, Dark tourism, Eco-tourism)
 * and fullscreen lightbox with keyboard navigation.
 */

import { useState, useEffect, useMemo, useCallback } from "react";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryAngkor = "/assets/gallery_angkor.jpg";
const galleryMuseum = "/assets/gallery_museum.jpg";
const gallerySkyline = "/assets/gallery_skyline.jpg";
const galleryMountain = "/assets/gallery_mountain.jpg";
const galleryPubstreet = "/assets/gallery_pubstreet.jpg";
const galleryFood1 = "/assets/gallery_food1.jpg";
const galleryFood2 = "/assets/gallery_food2.jpg";
const galleryFood3 = "/assets/gallery_food3.jpg";
const bayonBuddhaClose = "/assets/bayon_buddha_close.jpg";
const darkSkulls = "/assets/dark_skulls.jpg";
const foodLokLak = "/assets/food_lok_lak.jpg";
const foodKhmerPlatter = "/assets/food_khmer_platter.jpg";
const foodBaiSachChrouk = "/assets/food_bai_sach_chrouk.jpg";
const foodNumPang = "/assets/food_num_pang.jpg";
const foodNomBanhChok = "/assets/food_nom_banh_chok.jpg";
const darkKillingTree = "/assets/dark_killing_tree.jpg";
const darkTuolSlengCell = "/assets/dark_tuol_sleng_cell.jpg";
const darkTuolSlengBuilding = "/assets/dark_tuol_sleng_building.jpg";
const darkTuolSlengGallows = "/assets/dark_tuol_sleng_gallows.jpg";
const darkTuolSlengStupa = "/assets/dark_tuol_sleng_stupa.jpg";
const ecoIslandLagoon = "/assets/eco_island_lagoon.jpg";
const ecoJungleHuts = "/assets/eco_jungle_huts.jpg";
const ecoJungleRuins = "/assets/eco_jungle_ruins.jpg";
const ecoWaterfall = "/assets/eco_waterfall.jpg";
const ecoWaterbirds = "/assets/eco_waterbirds.jpg";
const ecoElephantsJungle = "/assets/eco_elephants_jungle.jpg";
const ecoYeakLaomLake = "/assets/eco_yeak_laom_lake.jpg";
const ecoIrrawaddyDolphin = "/assets/eco_irrawaddy_dolphin.jpg";
const ecoBatCave = "/assets/eco_bat_cave.jpg";
const ecoRainforestCanopy = "/assets/eco_rainforest_canopy.jpg";

const galleryItems = [
  {
    id: 1,
    src: galleryAngkor,
    category: "Cultural",
    title: "Angkor Wat temple towers",
    description:
      "Lotus-bud sandstone towers reflecting classic Khmer architecture.",
  },
  {
    id: 2,
    src: galleryMuseum,
    category: "Cultural",
    title: "National Museum gallery",
    description:
      "Historical statues and Khmer artifacts preserved in Phnom Penh.",
  },
  {
    id: 3,
    src: gallerySkyline,
    category: "Cultural",
    title: "Phnom Penh sunset",
    description: "Evening view of the capital skyline over the Tonle Sap river.",
  },
  {
    id: 4,
    src: galleryMountain,
    category: "Eco-tourism",
    title: "Kulen Mountain waterfall",
    description: "Jungle waterfalls and ancient riverbed carvings.",
  },
  {
    id: 5,
    src: galleryPubstreet,
    category: "Cultural",
    title: "Siem Reap night street",
    description: "Evening market lanes and local dining quarter.",
  },
  {
    id: 6,
    src: galleryFood1,
    category: "Food",
    title: "Steamed Fish Amok",
    description:
      "Cambodia's signature steamed curry with coconut cream in banana leaves.",
  },
  {
    id: 7,
    src: galleryFood2,
    category: "Food",
    title: "Traditional Khmer table",
    description: "Fresh herbs, grilled meats, and regional dipping sauces.",
  },
  {
    id: 8,
    src: bayonBuddhaClose,
    category: "Cultural",
    title: "Stone faces of Bayon",
    description:
      "Smiling stone towers of Jayavarman VII at Bayon Temple.",
  },
  {
    id: 9,
    src: darkSkulls,
    category: "Dark tourism",
    title: "Choeung Ek Memorial archive",
    description: "Historical archive inside the Choeung Ek memorial stupa.",
  },
  {
    id: 10,
    src: galleryFood3,
    category: "Food",
    title: "Phnom Penh market spices",
    description: "Fresh herbs, pastes, and dipping sauces at a morning market.",
  },
  {
    id: 11,
    src: foodLokLak,
    category: "Food",
    title: "Beef Lok Lak",
    description:
      "Stir-fried beef served with crisp greens, fried egg, and Kampot lime-pepper dip.",
  },
  {
    id: 12,
    src: foodKhmerPlatter,
    category: "Food",
    title: "Khmer tasting platter",
    description:
      "Fresh herbs, spring rolls, and grilled skewers arranged on banana leaves.",
  },
  {
    id: 13,
    src: foodBaiSachChrouk,
    category: "Food",
    title: "Bai Sach Chrouk",
    description:
      "Marinated grilled pork over jasmine rice with fried egg and pickled vegetables.",
  },
  {
    id: 14,
    src: foodNumPang,
    category: "Food",
    title: "Cambodian Num Pang",
    description:
      "Crusty baguette filled with savory meats, pickled papaya, and fresh chili.",
  },
  {
    id: 15,
    src: foodNomBanhChok,
    category: "Food",
    title: "Nom Banh Chok",
    description:
      "Fresh rice noodles topped with green fish curry gravy and crisp raw greens.",
  },
  {
    id: 16,
    src: darkKillingTree,
    category: "Dark tourism",
    title: "Choeung Ek memorial tree",
    description:
      "Sacred memorial tree draped in woven remembrance bracelets at the Killing Fields.",
  },
  {
    id: 17,
    src: darkTuolSlengCell,
    category: "Dark tourism",
    title: "Tuol Sleng preserved cell",
    description:
      "Preserved iron frame inside an original S-21 schoolroom cell.",
  },
  {
    id: 18,
    src: darkTuolSlengBuilding,
    category: "Dark tourism",
    title: "Tuol Sleng (S-21) facade",
    description:
      "Exterior balconies and fencing preserved at Security Prison 21 in Phnom Penh.",
  },
  {
    id: 19,
    src: darkTuolSlengGallows,
    category: "Dark tourism",
    title: "Tuol Sleng courtyard",
    description:
      "Preserved courtyard grounds inside the S-21 memorial museum.",
  },
  {
    id: 20,
    src: darkTuolSlengStupa,
    category: "Dark tourism",
    title: "S-21 courtyard stupa",
    description:
      "White memorial stupa honoring victims inside Tuol Sleng Genocide Museum.",
  },
  {
    id: 21,
    src: ecoIslandLagoon,
    category: "Eco-tourism",
    title: "Koh Rong lagoon",
    description:
      "Clear coastal waters and longtail boats along Koh Rong island.",
  },
  {
    id: 22,
    src: ecoJungleHuts,
    category: "Eco-tourism",
    title: "Chi Phat eco-lodges",
    description:
      "Timber stilted lodges built by the community beneath rainforest canopy.",
  },
  {
    id: 23,
    src: ecoJungleRuins,
    category: "Eco-tourism",
    title: "Overgrown forest ruins",
    description:
      "Moss-covered sandstone ruins standing inside the Cardamom rainforest.",
  },
  {
    id: 24,
    src: ecoWaterfall,
    category: "Eco-tourism",
    title: "Phnom Kulen falls",
    description:
      "Jungle waterfall dropping into a clear sandstone river basin.",
  },
  {
    id: 25,
    src: ecoWaterbirds,
    category: "Eco-tourism",
    title: "Prek Toal bird reserve",
    description:
      "Pelicans and painted storks flying over the Tonle Sap wetlands.",
  },
  {
    id: 26,
    src: ecoElephantsJungle,
    category: "Eco-tourism",
    title: "Mondulkiri sanctuary",
    description:
      "Asian elephants walking through protected forest trails in Mondulkiri.",
  },
  {
    id: 27,
    src: ecoYeakLaomLake,
    category: "Eco-tourism",
    title: "Yeak Laom crater lake",
    description:
      "Circular volcanic lake in Ratanakiri framed by protected jungle.",
  },
  {
    id: 28,
    src: ecoIrrawaddyDolphin,
    category: "Eco-tourism",
    title: "Mekong Irrawaddy dolphin",
    description:
      "Freshwater Irrawaddy dolphin surfacing in the Mekong River near Kratie.",
  },
  {
    id: 29,
    src: ecoBatCave,
    category: "Eco-tourism",
    title: "Phnom Sampeau dusk flight",
    description:
      "Bats emerging from limestone cliff caves near Battambang at sunset.",
  },
  {
    id: 30,
    src: ecoRainforestCanopy,
    category: "Eco-tourism",
    title: "Cardamom forest canopy",
    description:
      "Dense evergreen forest spanning the Cardamom Mountains.",
  },
];

const categories = [
  "All photos",
  "Cultural",
  "Food",
  "Dark tourism",
  "Eco-tourism",
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All photos");
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { "All photos": galleryItems.length };
    galleryItems.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredItems = useMemo(
    () =>
      galleryItems.filter(
        (item) =>
          activeFilter === "All photos" || item.category === activeFilter,
      ),
    [activeFilter],
  );

  const openLightbox = useCallback(
    (id) => {
      const indexInFiltered = filteredItems.findIndex((item) => item.id === id);
      setSelectedImageIndex(indexInFiltered);
    },
    [filteredItems],
  );

  const closeLightbox = useCallback(() => {
    setSelectedImageIndex(null);
  }, []);

  const handlePrev = useCallback(
    (e) => {
      if (e && e.stopPropagation) e.stopPropagation();
      if (selectedImageIndex !== null) {
        setSelectedImageIndex((prev) =>
          prev === 0 ? filteredItems.length - 1 : prev - 1,
        );
      }
    },
    [selectedImageIndex, filteredItems.length],
  );

  const handleNext = useCallback(
    (e) => {
      if (e && e.stopPropagation) e.stopPropagation();
      if (selectedImageIndex !== null) {
        setSelectedImageIndex((prev) =>
          prev === filteredItems.length - 1 ? 0 : prev + 1,
        );
      }
    },
    [selectedImageIndex, filteredItems.length],
  );

  useEffect(() => {
    if (selectedImageIndex !== null) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e) => {
        if (e.key === "Escape") setSelectedImageIndex(null);
        if (e.key === "ArrowLeft") {
          setSelectedImageIndex((prev) =>
            prev === 0 ? filteredItems.length - 1 : prev - 1,
          );
        }
        if (e.key === "ArrowRight") {
          setSelectedImageIndex((prev) =>
            prev === filteredItems.length - 1 ? 0 : prev + 1,
          );
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [selectedImageIndex, filteredItems.length]);

  return (
    <div className="pb-20 bg-page font-sans">
      {/* Editorial Header */}
      <header className="max-w-7xl mx-auto px-6 md:px-8 pt-12 pb-10 border-b border-hairline">
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-accent-ink tabular-nums">
              02
            </span>
            <span className="w-8 h-px bg-accent" />
            <span className="text-xs text-ink-muted">Photography</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-ink-primary font-normal tracking-[-0.02em] leading-[1.08]">
            Gallery
          </h1>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            Thirty photographs from temples, markets, memorials, and protected
            forests across Cambodia
          </p>
        </div>
      </header>

      {/* Filter Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-8">
        <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-raised border border-hairline">
          {categories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`h-9 px-3.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? "bg-dark-surface text-dark-primary"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? "text-dark-muted" : "text-ink-muted"
                  }`}
                >
                  {categoryCounts[cat] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Photo Grid with Contextual Captions */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openLightbox(item.id)}
            className="group text-left rounded-xl overflow-hidden border border-hairline hover:border-hairline-strong bg-surface transition-colors duration-150 cursor-pointer flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-dark-deep">
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex items-baseline justify-between gap-3 border-t border-hairline">
              <span className="text-sm font-medium text-ink-primary truncate">
                {item.title}
              </span>
              <span className="text-xs text-ink-muted shrink-0">
                {item.category}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {mounted &&
        selectedImageIndex !== null &&
        filteredItems[selectedImageIndex] &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-dark-deep/95 flex flex-col justify-between p-4 md:p-8"
            onClick={closeLightbox}
          >
            <div className="flex justify-between items-start gap-4 w-full max-w-7xl mx-auto py-2 z-10">
              <div className="space-y-1">
                <h4 className="font-serif text-xl md:text-2xl text-dark-primary font-normal">
                  {filteredItems[selectedImageIndex].title}
                </h4>
                <p className="text-sm text-dark-secondary">
                  {filteredItems[selectedImageIndex].description}
                </p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="w-10 h-10 rounded-lg bg-dark-raised border border-dark-hairline flex items-center justify-center text-dark-primary hover:bg-dark-surface transition-colors duration-150 cursor-pointer shrink-0"
                aria-label="Close image modal"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-grow flex items-center justify-center relative w-full max-w-7xl mx-auto my-4 overflow-hidden">
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-2 md:left-4 z-20 w-10 h-10 rounded-lg bg-dark-raised border border-dark-hairline flex items-center justify-center text-dark-primary hover:bg-dark-surface transition-colors duration-150 cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>

              <div
                className="relative max-h-[72vh] max-w-[90vw] md:max-w-[78vw] flex items-center justify-center p-2"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredItems[selectedImageIndex].src}
                  alt={filteredItems[selectedImageIndex].title}
                  className="max-h-[70vh] max-w-full object-contain rounded-xl border border-dark-hairline"
                />
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="absolute right-2 md:right-4 z-20 w-10 h-10 rounded-lg bg-dark-raised border border-dark-hairline flex items-center justify-center text-dark-primary hover:bg-dark-surface transition-colors duration-150 cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="text-center w-full max-w-3xl mx-auto pb-2 z-10">
              <span className="font-mono text-xs text-dark-muted tabular-nums">
                {String(selectedImageIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredItems.length).padStart(2, "0")}
              </span>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
