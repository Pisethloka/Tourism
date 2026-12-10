"use client";

/**
 * src/app/map/page.js - Next.js App Router Regional Explorer & Map
 * Search, category/region filtering, destination grid, and interactive map explorer.
 */

import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ExternalLink,
  Check,
  Clock,
} from "lucide-react";

const heroAngkor = "/assets/hero_angkor.png";
const bayonTemplePhoto = "/assets/bayon_temple_photo.jpg";
const kohRongSanloemPhoto = "/assets/koh_rong_sanloem_photo.jpg";
const preahVihearPhoto = "/assets/preah_vihear_photo.jpg";
const bokorHillPhoto = "/assets/bokor_hill_photo.jpg";
const tuolSlengPhoto = "/assets/tuol_sleng_photo.jpg";
const cardamomMountainsPhoto = "/assets/cardamom_mountains_photo.jpg";
const tonleSap = "/assets/tonle_sap.png";
const phnomPenhPalace = "/assets/phnom_penh_palace.png";

const SITES = [
  {
    id: "angkor",
    name: "Angkor Wat",
    category: "CULTURAL",
    region: "Siem Reap",
    duration: "Full day",
    image: heroAngkor,
    mapQuery: "Angkor Wat, Siem Reap, Cambodia",
    description:
      "The heart of ancient Cambodia and the largest religious monument in the world.",
  },
  {
    id: "koh-rong",
    name: "Koh Rong Sanloem",
    category: "BOUTIQUE",
    region: "Sihanoukville",
    duration: "3 days",
    image: kohRongSanloemPhoto,
    mapQuery: "Koh Rong Sanloem, Cambodia",
    description:
      "A quiet tropical island with clear water and long white sand beaches.",
  },
  {
    id: "preah-vihear",
    name: "Preah Vihear",
    category: "CULTURAL",
    region: "Northern Highlands",
    duration: "2 days",
    image: preahVihearPhoto,
    mapQuery: "Preah Vihear Temple, Cambodia",
    description:
      "An ancient clifftop temple overlooking wide plains along the northern ridge.",
  },
  {
    id: "bayon",
    name: "Bayon Temple",
    category: "CULTURAL",
    region: "Siem Reap",
    duration: "Half day",
    image: bayonTemplePhoto,
    mapQuery: "Bayon Temple, Siem Reap, Cambodia",
    description:
      "A 12th-century state temple known for its 216 carved stone faces at Angkor Thom.",
  },
  {
    id: "tonle-sap",
    name: "Tonle Sap Lake",
    category: "ECO",
    region: "Siem Reap",
    duration: "Half day",
    image: tonleSap,
    mapQuery: "Tonle Sap, Siem Reap, Cambodia",
    description:
      "Southeast Asia's largest freshwater lake, home to floating villages and flooded forests.",
  },
  {
    id: "bokor",
    name: "Bokor Hill Station",
    category: "DARK",
    region: "Kampot",
    duration: "1 day",
    image: bokorHillPhoto,
    mapQuery: "Bokor Hill Station, Kampot, Cambodia",
    description:
      "A cool mountain plateau featuring 1920s colonial buildings and coastal views.",
  },
  {
    id: "tuol-sleng",
    name: "Tuol Sleng (S-21)",
    category: "DARK",
    region: "Phnom Penh",
    duration: "2 hours",
    image: tuolSlengPhoto,
    mapQuery: "Tuol Sleng Genocide Museum, Phnom Penh, Cambodia",
    description:
      "A former school preserved as a historical memorial museum in central Phnom Penh.",
  },
  {
    id: "cardamoms",
    name: "Cardamom Mountains",
    category: "ECO",
    region: "Western Highlands",
    duration: "3 days",
    image: cardamomMountainsPhoto,
    mapQuery: "Cardamom Mountains, Koh Kong, Cambodia",
    description:
      "A vast tropical rainforest supporting wild elephants, rivers, and community eco-trails.",
  },
  {
    id: "royal-palace",
    name: "Royal Palace",
    category: "CULTURAL",
    region: "Phnom Penh",
    duration: "Half day",
    image: phnomPenhPalace,
    mapQuery: "Royal Palace, Phnom Penh, Cambodia",
    description:
      "The riverfront royal residence in Phnom Penh, known for its tiered roofs and Silver Pagoda.",
  },
];

const REGION_OPTIONS = [
  "All regions",
  "Siem Reap",
  "Sihanoukville",
  "Northern Highlands",
  "Kampot",
  "Phnom Penh",
  "Western Highlands",
];

const CustomRegionDropdown = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative z-40" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full h-10 flex items-center justify-between bg-page text-ink-primary border ${
          isOpen
            ? "border-accent-ink"
            : "border-hairline-strong hover:border-ink-muted"
        } px-3 rounded-lg text-sm font-normal transition-colors duration-150 cursor-pointer`}
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2 min-w-0">
          <MapPin
            size={16}
            strokeWidth={1.5}
            className="text-ink-muted shrink-0"
          />
          <span className="truncate">{value}</span>
        </div>
        <ChevronDown
          size={16}
          strokeWidth={1.5}
          className={`text-ink-muted shrink-0 ml-2 transition-transform duration-150 ${
            isOpen ? "rotate-180 text-ink-primary" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-surface border border-hairline-strong rounded-xl shadow-[0_8px_24px_rgba(31,27,22,0.08)] p-1.5 space-y-0.5 z-50 max-h-60 overflow-y-auto">
          {REGION_OPTIONS.map((region) => {
            const isSelected = value === region;
            return (
              <button
                type="button"
                key={region}
                onClick={() => {
                  onChange(region);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors duration-150 cursor-pointer text-left ${
                  isSelected
                    ? "bg-raised text-ink-primary font-medium"
                    : "text-ink-secondary hover:bg-raised/60 hover:text-ink-primary"
                }`}
              >
                <span>{region}</span>
                {isSelected && (
                  <Check
                    size={16}
                    strokeWidth={1.5}
                    className="text-accent-ink"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default function MapPage() {
  const [tourismFilters, setTourismFilters] = useState({
    cultural: true,
    eco: true,
    dark: true,
    boutique: true,
  });
  const [showMoreSites, setShowMoreSites] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("All regions");
  const [sortBy, setSortBy] = useState("Recommended");
  const [searchQuery, setSearchQuery] = useState("");

  const [activeMapSite, setActiveMapSite] = useState(SITES[3]);
  const [mapSearchQuery, setMapSearchQuery] = useState("");

  const filteredMapSites = useMemo(
    () =>
      SITES.filter(
        (site) =>
          site.name.toLowerCase().includes(mapSearchQuery.toLowerCase()) ||
          site.region.toLowerCase().includes(mapSearchQuery.toLowerCase()),
      ),
    [mapSearchQuery],
  );

  const handleFilterToggle = useCallback((key) => {
    setTourismFilters((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }, []);

  const filteredCards = useMemo(() => {
    return SITES.filter((site) => {
      if (
        searchQuery &&
        !site.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !site.region.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      if (site.category === "CULTURAL" && !tourismFilters.cultural)
        return false;
      if (site.category === "ECO" && !tourismFilters.eco) return false;
      if (site.category === "DARK" && !tourismFilters.dark) return false;
      if (site.category === "BOUTIQUE" && !tourismFilters.boutique)
        return false;
      if (selectedRegion !== "All regions" && site.region !== selectedRegion)
        return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "Alphabetical") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "Recent") {
        return b.id.localeCompare(a.id);
      }
      return 0;
    });
  }, [searchQuery, tourismFilters, selectedRegion, sortBy]);

  const visibleCards = useMemo(() => {
    return showMoreSites ? filteredCards : filteredCards.slice(0, 6);
  }, [showMoreSites, filteredCards]);

  const googleMapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    activeMapSite.mapQuery,
  )}`;

  return (
    <div className="pb-20 bg-page font-sans">
      {/* Editorial Header */}
      <header className="max-w-7xl mx-auto px-6 md:px-8 pt-12 pb-10 border-b border-hairline">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-accent-ink tabular-nums">
                04
              </span>
              <span className="w-8 h-px bg-accent" />
              <span className="text-xs text-ink-muted">Regional explorer</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-ink-primary font-normal tracking-[-0.02em] leading-[1.08]">
              Map and destinations
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              Filter nine Cambodian landmarks by theme or region and inspect
              each site on the map
            </p>
          </div>

          <div className="w-full md:w-80 relative shrink-0">
            <input
              type="text"
              placeholder="Search destinations"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-4 rounded-lg border border-hairline-strong focus:border-accent-ink focus:outline-none bg-surface text-sm text-ink-primary placeholder:text-ink-muted transition-colors duration-150"
            />
            <Search
              size={16}
              strokeWidth={1.5}
              className="text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>
        </div>
      </header>

      {/* Filter Sidebar + Cards Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
        <aside className="bg-surface border border-hairline p-6 space-y-6 rounded-xl">
          <div className="flex items-center gap-2 text-sm font-medium text-ink-primary pb-4 border-b border-hairline">
            <SlidersHorizontal
              size={16}
              strokeWidth={1.5}
              className="text-ink-muted shrink-0"
            />
            <span>Filter destinations</span>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-medium text-ink-muted block">
              Tourism type
            </span>
            <div className="space-y-2.5 text-sm">
              {[
                { key: "cultural", label: "Cultural tourism" },
                { key: "eco", label: "Eco-tourism" },
                { key: "dark", label: "Dark tourism" },
                { key: "boutique", label: "Boutique stays" },
              ].map((opt) => (
                <label
                  key={opt.key}
                  className="flex items-center gap-3 cursor-pointer py-0.5 text-ink-secondary hover:text-ink-primary transition-colors duration-150"
                >
                  <input
                    type="checkbox"
                    checked={tourismFilters[opt.key]}
                    onChange={() => handleFilterToggle(opt.key)}
                    className="appearance-none w-4 h-4 border border-hairline-strong rounded bg-page checked:bg-accent checked:border-accent cursor-pointer relative checked:after:content-[''] checked:after:absolute checked:after:left-[5px] checked:after:top-[2px] checked:after:w-[4px] checked:after:h-[8px] checked:after:border-r-2 checked:after:border-b-2 checked:after:border-dark-surface checked:after:rotate-45"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2 relative z-30">
            <span className="text-xs font-medium text-ink-muted block">
              Region
            </span>
            <CustomRegionDropdown
              value={selectedRegion}
              onChange={(val) => {
                setSelectedRegion(val);
                setShowMoreSites(false);
              }}
            />
          </div>

          <div className="space-y-3">
            <span className="text-xs font-medium text-ink-muted block">
              Sort by
            </span>
            <div className="space-y-2.5 text-sm text-ink-secondary">
              {[
                { value: "Recommended", label: "Recommended" },
                { value: "Alphabetical", label: "Alphabetical" },
                { value: "Recent", label: "Recent discovery" },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-3 cursor-pointer py-0.5 hover:text-ink-primary transition-colors duration-150"
                >
                  <input
                    type="radio"
                    name="sortBy"
                    checked={sortBy === opt.value}
                    onChange={() => setSortBy(opt.value)}
                    className="appearance-none w-4 h-4 border border-hairline-strong rounded-full bg-page checked:bg-accent checked:border-accent cursor-pointer relative checked:after:content-[''] checked:after:absolute checked:after:left-[4px] checked:after:top-[4px] checked:after:w-[6px] checked:after:h-[6px] checked:after:bg-dark-surface checked:after:rounded-full"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleCards.length > 0 ? (
              visibleCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    const mapSection = document.getElementById(
                      "interactive-map-section",
                    );
                    if (mapSection)
                      mapSection.scrollIntoView({ behavior: "smooth" });
                    setActiveMapSite(card);
                  }}
                  className="bg-surface border border-hairline hover:border-hairline-strong rounded-xl overflow-hidden flex flex-col justify-between cursor-pointer group text-left transition-colors duration-150"
                >
                  <div className="h-48 w-full overflow-hidden relative bg-dark-deep shrink-0">
                    <img
                      src={card.image}
                      alt={card.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4 w-full">
                    <div className="space-y-1.5">
                      <h3 className="font-serif text-2xl font-normal text-ink-primary group-hover:text-accent-ink transition-colors duration-150">
                        {card.name}
                      </h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                    <div className="pt-3.5 border-t border-hairline flex items-center justify-between gap-4 text-xs text-ink-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          size={14}
                          strokeWidth={1.5}
                          className="text-accent-ink shrink-0"
                        />
                        <span>{card.region}</span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 font-mono tabular-nums shrink-0">
                        <Clock size={14} strokeWidth={1.5} />
                        <span>{card.duration}</span>
                      </span>
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="md:col-span-2 py-16 text-center bg-surface border border-hairline rounded-xl p-8 space-y-2">
                <p className="font-serif text-2xl text-ink-primary font-normal">
                  No matching destinations
                </p>
                <p className="text-sm text-ink-secondary">
                  Adjust your search query or filters to see more sites.
                </p>
              </div>
            )}
          </div>

          {filteredCards.length > 6 && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowMoreSites(!showMoreSites)}
                className="h-10 px-5 rounded-lg bg-surface hover:bg-raised text-ink-primary border border-hairline-strong text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer"
              >
                <span>{showMoreSites ? "Show less" : "Show more"}</span>
                {showMoreSites ? (
                  <ChevronUp size={16} strokeWidth={1.5} />
                ) : (
                  <ChevronDown size={16} strokeWidth={1.5} />
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Map Section */}
      <section
        id="interactive-map-section"
        className="pt-8 max-w-7xl mx-auto px-6 md:px-8 space-y-8 scroll-mt-24"
      >
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-accent-ink tabular-nums">
              02
            </span>
            <span className="w-8 h-px bg-accent" />
            <span className="text-xs text-ink-muted">Interactive map</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-ink-primary font-normal">
            Locate each site
          </h2>
          <p className="text-base text-ink-secondary">
            Select a landmark from the list to center the map and inspect its
            region
          </p>
        </div>

        <div className="bg-dark-surface rounded-2xl border border-dark-hairline overflow-hidden grid grid-cols-1 lg:grid-cols-[280px_1fr_260px] min-h-[540px]">
          {/* Left Site Details */}
          <div className="p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs text-dark-secondary">
                  <MapPin size={14} strokeWidth={1.5} className="text-accent" />
                  <span>{activeMapSite.region}</span>
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-dark-primary font-normal">
                  {activeMapSite.name}
                </h3>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-dark-muted tabular-nums">
                <Clock size={14} strokeWidth={1.5} />
                <span>Recommended stay: {activeMapSite.duration}</span>
              </div>

              <p className="text-sm text-dark-secondary leading-relaxed">
                {activeMapSite.description}
              </p>
            </div>

            <div className="pt-4 border-t border-dark-hairline space-y-2.5">
              <Link
                href="/destinations"
                className="w-full h-10 px-4 rounded-lg bg-accent hover:bg-accent-hover text-dark-surface text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors duration-150"
              >
                <span>View destinations</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
              <a
                href={googleMapsExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-9 px-3 rounded-lg text-xs text-dark-secondary hover:text-dark-primary hover:bg-dark-raised inline-flex items-center justify-center gap-1.5 transition-colors duration-150"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={14} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Center Map Stage */}
          <div className="bg-dark-deep relative min-h-[400px] border-y lg:border-y-0 lg:border-x border-dark-hairline">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                activeMapSite.mapQuery,
              )}&t=h&z=15&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              title={`${activeMapSite.name} map location`}
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Right Locations Selector */}
          <div className="p-5 flex flex-col gap-4">
            <div className="space-y-3">
              <span className="text-sm font-medium text-dark-primary block">
                Locations
              </span>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Filter sites"
                  value={mapSearchQuery}
                  onChange={(e) => setMapSearchQuery(e.target.value)}
                  className="w-full h-9 pl-9 pr-3 bg-dark-raised border border-dark-hairline text-xs text-dark-primary placeholder:text-dark-muted focus:outline-none focus:border-accent rounded-lg transition-colors duration-150"
                />
                <Search
                  size={14}
                  strokeWidth={1.5}
                  className="text-dark-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
              </div>
            </div>

            <div className="flex-grow overflow-y-auto space-y-1 max-h-[340px] lg:max-h-none">
              {filteredMapSites.map((site) => {
                const isActive = activeMapSite.id === site.id;
                return (
                  <button
                    type="button"
                    key={site.id}
                    onClick={() => setActiveMapSite(site)}
                    className={`w-full h-10 px-3 rounded-lg text-left text-sm flex items-center gap-2.5 transition-colors duration-150 cursor-pointer border ${
                      isActive
                        ? "bg-dark-raised text-dark-primary font-medium border-accent/50"
                        : "text-dark-secondary hover:bg-dark-raised/60 hover:text-dark-primary border-transparent"
                    }`}
                  >
                    <MapPin
                      size={16}
                      strokeWidth={1.5}
                      className={
                        isActive
                          ? "text-accent shrink-0"
                          : "text-dark-muted shrink-0"
                      }
                    />
                    <span className="truncate">{site.name}</span>
                  </button>
                );
              })}
              {filteredMapSites.length === 0 && (
                <div className="text-xs text-dark-muted py-6 text-center">
                  No matching sites
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
