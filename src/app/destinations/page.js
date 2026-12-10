"use client";

/**
 * src/app/destinations/page.js - Next.js App Router Destinations Page
 * Categorized Cambodian destination guide with inline card expansion.
 */

import {
  useState,
  useEffect,
  useMemo,
  useCallback,
  memo,
  Suspense,
} from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  X,
  MapPin,
  Clock,
  Calendar,
  Info,
  Compass,
  Check,
  Loader2,
} from "lucide-react";
import { fetchDestinations } from "../../services/api";

const heroAngkor = "/assets/hero_angkor.png";

function getBadgeDotClass(category = "") {
  const upper = category.toUpperCase();
  if (
    upper.includes("DARK") ||
    upper.includes("HISTORIC") ||
    upper.includes("MEMORIAL") ||
    upper.includes("REFLECTION")
  ) {
    return "bg-[#c25454]";
  }
  if (
    upper.includes("ECO") ||
    upper.includes("SANCTUARY") ||
    upper.includes("WILDERNESS") ||
    upper.includes("COASTAL") ||
    upper.includes("TONLE")
  ) {
    return "bg-[#6ca37b]";
  }
  return "bg-accent";
}

function DestinationsContent() {
  const searchParams = useSearchParams();
  const activeSection = searchParams.get("category");

  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [expandedSections, setExpandedSections] = useState({
    cultural: false,
    dark: false,
    eco: false,
  });

  const [expandedCardId, setExpandedCardId] = useState(null);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchDestinations();
        if (isMounted) {
          setDestinations(data);
          setError(null);
        }
      } catch {
        if (isMounted) {
          setError("Could not load destinations. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!activeSection) return;
    const timer = setTimeout(() => {
      if (activeSection === "cultural-tourism") {
        setExpandedSections((prev) => ({ ...prev, cultural: true }));
      } else if (activeSection === "dark-tourism") {
        setExpandedSections((prev) => ({ ...prev, dark: true }));
      } else if (activeSection === "eco-tourism") {
        setExpandedSections((prev) => ({ ...prev, eco: true }));
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [activeSection]);

  const toggleCard = useCallback(
    (destId) => {
      if (expandedCardId === destId) {
        setExpandedCardId(null);
        setTimeout(() => {
          const el = document.getElementById(`card-${destId}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 30);
      } else {
        setExpandedCardId(destId);
        setTimeout(() => {
          const el = document.getElementById(`card-${destId}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 50);
      }
    },
    [expandedCardId],
  );

  const closeCard = useCallback((destId) => {
    setExpandedCardId(null);
    setTimeout(() => {
      const el = document.getElementById(`card-${destId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 30);
  }, []);

  const culturalDests = useMemo(
    () =>
      destinations.filter(
        (d) =>
          d.category === "Heritage" ||
          d.category === "Cultural" ||
          d.category === "Royalty",
      ),
    [destinations],
  );

  const darkDests = useMemo(
    () =>
      destinations.filter(
        (d) =>
          d.category === "History" ||
          d.category === "Reflection" ||
          d.category === "Memorial" ||
          d.category === "Mystical",
      ),
    [destinations],
  );

  const ecoDests = useMemo(
    () =>
      destinations.filter(
        (d) =>
          d.category === "Eco-tourism" ||
          d.category === "Ecotravel" ||
          d.category === "Coastal" ||
          d.category === "Tonle Sap" ||
          d.category === "Sanctuary" ||
          d.category === "Marine Eco" ||
          d.category === "Wilderness" ||
          d.category === "Luxury" ||
          d.category === "Historic",
      ),
    [destinations],
  );

  return (
    <div className="pb-20 bg-page font-sans">
      {/* Editorial Page Header */}
      <header className="max-w-7xl mx-auto px-6 md:px-8 pt-12 pb-10 border-b border-hairline">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-accent-ink tabular-nums">
                01
              </span>
              <span className="w-8 h-px bg-accent" />
              <span className="text-xs text-ink-muted">Cambodia guide</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-ink-primary font-normal tracking-[-0.02em] leading-[1.08]">
              Destinations
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              Twelve historic temples, memorial museums, mountain stations, and
              protected sanctuaries across Cambodia
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-2">
            <a
              href="#cultural-tourism"
              className="h-9 px-3.5 rounded-lg bg-surface hover:bg-raised border border-hairline text-sm text-ink-secondary hover:text-ink-primary inline-flex items-center transition-colors duration-150"
            >
              Cultural heritage
            </a>
            <a
              href="#dark-tourism"
              className="h-9 px-3.5 rounded-lg bg-surface hover:bg-raised border border-hairline text-sm text-ink-secondary hover:text-ink-primary inline-flex items-center transition-colors duration-150"
            >
              Historical remembrance
            </a>
            <a
              href="#eco-tourism"
              className="h-9 px-3.5 rounded-lg bg-surface hover:bg-raised border border-hairline text-sm text-ink-secondary hover:text-ink-primary inline-flex items-center transition-colors duration-150"
            >
              Nature and wildlife
            </a>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-14 space-y-20">
        {loading && (
          <div className="py-16 text-center space-y-3">
            <Loader2
              size={24}
              strokeWidth={1.5}
              className="animate-spin text-accent-ink mx-auto"
            />
            <p className="text-sm text-ink-secondary">Loading destinations</p>
          </div>
        )}

        {error && !loading && (
          <div className="py-10 bg-surface border border-negative/30 rounded-xl text-center space-y-4 p-6">
            <p className="text-sm font-medium text-negative">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="h-9 px-4 rounded-lg bg-accent hover:bg-accent-hover text-dark-surface text-sm font-medium transition-colors duration-150 cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* 01: Cultural Heritage */}
            <section id="cultural-tourism" className="space-y-8 scroll-mt-24">
              <div className="border-b border-hairline pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-accent-ink tabular-nums">
                      01
                    </span>
                    <span className="w-6 h-px bg-accent" />
                    <span className="text-xs text-ink-muted">
                      Khmer legacy and temples
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl text-ink-primary font-normal">
                    Cultural heritage
                  </h2>
                </div>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {culturalDests.length} sites
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {culturalDests.slice(0, 2).map((item) => (
                  <DestinationCard
                    key={item.id}
                    item={item}
                    isExpanded={expandedCardId === item.id}
                    onToggle={() => toggleCard(item.id)}
                    onClose={() => closeCard(item.id)}
                  />
                ))}
              </div>

              {expandedSections.cultural && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {culturalDests.slice(2).map((item) => (
                    <DestinationCard
                      key={item.id}
                      item={item}
                      isExpanded={expandedCardId === item.id}
                      onToggle={() => toggleCard(item.id)}
                      onClose={() => closeCard(item.id)}
                    />
                  ))}
                </div>
              )}

              {culturalDests.length > 2 && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSections((prev) => ({
                        ...prev,
                        cultural: !prev.cultural,
                      }))
                    }
                    className="h-10 px-5 rounded-lg bg-surface hover:bg-raised text-ink-primary border border-hairline-strong text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer"
                  >
                    <span>
                      {expandedSections.cultural ? "Show less" : "Show more"}
                    </span>
                    {expandedSections.cultural ? (
                      <ChevronUp size={16} strokeWidth={1.5} />
                    ) : (
                      <ChevronDown size={16} strokeWidth={1.5} />
                    )}
                  </button>
                </div>
              )}
            </section>

            {/* 02: Historical Remembrance */}
            <section id="dark-tourism" className="space-y-8 scroll-mt-24">
              <div className="border-b border-hairline pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-accent-ink tabular-nums">
                      02
                    </span>
                    <span className="w-6 h-px bg-accent" />
                    <span className="text-xs text-ink-muted">
                      Memorial and remembrance
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl text-ink-primary font-normal">
                    Historical remembrance
                  </h2>
                </div>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {darkDests.length} sites
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {darkDests.map((item) => (
                  <DestinationCard
                    key={item.id}
                    item={item}
                    isExpanded={expandedCardId === item.id}
                    onToggle={() => toggleCard(item.id)}
                    onClose={() => closeCard(item.id)}
                  />
                ))}
              </div>

              <div className="bg-surface border border-hairline border-l-2 border-l-memorial rounded-xl p-6">
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Between 1975 and 1979, the Khmer Rouge regime forced millions
                  from Cambodian cities into agrarian labor camps, resulting in
                  the loss of an estimated 1.7 to 2 million lives. Today,
                  memorial sites such as Tuol Sleng (S-21) and Choeung Ek stand
                  as historical archives honoring memory and preserving truth
                  for future generations.
                </p>
              </div>
            </section>

            {/* 03: Nature and Wildlife */}
            <section id="eco-tourism" className="space-y-8 scroll-mt-24">
              <div className="border-b border-hairline pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-accent-ink tabular-nums">
                      03
                    </span>
                    <span className="w-6 h-px bg-accent" />
                    <span className="text-xs text-ink-muted">
                      Forests, lakes, and islands
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl text-ink-primary font-normal">
                    Nature and wildlife
                  </h2>
                </div>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {ecoDests.length} sites
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ecoDests.slice(0, 2).map((item) => (
                  <DestinationCard
                    key={item.id}
                    item={item}
                    isExpanded={expandedCardId === item.id}
                    onToggle={() => toggleCard(item.id)}
                    onClose={() => closeCard(item.id)}
                  />
                ))}
              </div>

              {expandedSections.eco && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {ecoDests.slice(2).map((item) => (
                    <DestinationCard
                      key={item.id}
                      item={item}
                      isExpanded={expandedCardId === item.id}
                      onToggle={() => toggleCard(item.id)}
                      onClose={() => closeCard(item.id)}
                    />
                  ))}
                </div>
              )}

              {ecoDests.length > 2 && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedSections((prev) => ({
                        ...prev,
                        eco: !prev.eco,
                      }))
                    }
                    className="h-10 px-5 rounded-lg bg-surface hover:bg-raised text-ink-primary border border-hairline-strong text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer"
                  >
                    <span>
                      {expandedSections.eco ? "Show less" : "Show more"}
                    </span>
                    {expandedSections.eco ? (
                      <ChevronUp size={16} strokeWidth={1.5} />
                    ) : (
                      <ChevronDown size={16} strokeWidth={1.5} />
                    )}
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}

export default function DestinationsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-ink-secondary">
          <Loader2
            size={24}
            strokeWidth={1.5}
            className="animate-spin text-accent-ink mx-auto"
          />
          <p className="mt-3 text-sm">Loading destinations</p>
        </div>
      }
    >
      <DestinationsContent />
    </Suspense>
  );
}

const DestinationCard = memo(({ item, isExpanded, onToggle, onClose }) => {
  const dotClass = getBadgeDotClass(item.category);

  return (
    <article
      id={`card-${item.id}`}
      className={`bg-surface border rounded-xl overflow-hidden flex flex-col transition-colors duration-150 ${
        isExpanded
          ? "border-accent/60 shadow-[0_8px_24px_rgba(31,27,22,0.06)] col-span-1 md:col-span-2"
          : "border-hairline hover:border-hairline-strong"
      }`}
    >
      <div
        className={`overflow-hidden relative cursor-pointer bg-dark-deep ${
          isExpanded ? "h-64 sm:h-80" : "h-56 sm:h-64"
        }`}
        onClick={onToggle}
      >
        <img
          src={item.image || heroAngkor}
          alt={item.title}
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-deep/85 via-dark-deep/25 to-transparent" />

        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium bg-dark-surface/85 text-dark-primary border border-dark-hairline">
          <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
          <span>{item.category}</span>
        </span>

        <div className="absolute bottom-4 left-5 right-5 text-dark-primary space-y-1">
          <div className="flex items-center gap-1.5 text-xs text-dark-secondary">
            <MapPin size={14} strokeWidth={1.5} className="text-accent" />
            <span>{item.location}</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-dark-primary whitespace-pre-line">
            {item.title}
          </h3>
        </div>

        {isExpanded && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose ? onClose() : onToggle();
            }}
            className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-dark-surface/85 hover:bg-dark-surface text-dark-primary border border-dark-hairline flex items-center justify-center transition-colors duration-150 cursor-pointer z-10"
            aria-label="Close details"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        )}
      </div>

      <div className="p-6 flex-grow flex flex-col justify-between">
        {!isExpanded ? (
          <button
            type="button"
            onClick={onToggle}
            className="text-left space-y-2 w-full cursor-pointer group"
          >
            <p className="text-sm font-medium text-accent-ink leading-snug">
              {item.subtitle}
            </p>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {item.shortDescription}
            </p>
            <span className="pt-2 inline-flex items-center gap-1 text-xs font-medium text-ink-muted group-hover:text-ink-primary transition-colors duration-150">
              <span>Read guide</span>
              <ChevronDown size={14} strokeWidth={1.5} />
            </span>
          </button>
        ) : (
          <div className="space-y-6 text-ink-primary">
            <p className="text-base font-medium text-accent-ink leading-snug">
              {item.subtitle}
            </p>

            {/* Quick details strip */}
            <div className="bg-raised border border-hairline rounded-lg p-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-2.5">
                <Calendar
                  size={16}
                  strokeWidth={1.5}
                  className="text-ink-muted shrink-0 mt-0.5"
                />
                <div>
                  <span className="block text-xs text-ink-muted">
                    Best season
                  </span>
                  <span className="text-sm font-medium text-ink-primary">
                    {item.bestTime}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock
                  size={16}
                  strokeWidth={1.5}
                  className="text-ink-muted shrink-0 mt-0.5"
                />
                <div>
                  <span className="block text-xs text-ink-muted">
                    Duration
                  </span>
                  <span className="text-sm font-medium text-ink-primary">
                    {item.duration}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Compass
                  size={16}
                  strokeWidth={1.5}
                  className="text-ink-muted shrink-0 mt-0.5"
                />
                <div>
                  <span className="block text-xs text-ink-muted">
                    Location
                  </span>
                  <span className="text-sm font-medium text-ink-primary">
                    {item.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium text-ink-primary border-b border-hairline pb-1.5">
                Overview
              </h4>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {item.overview}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-medium text-ink-primary border-b border-hairline pb-1.5">
                Key highlights
              </h4>
              <ul className="space-y-2">
                {item.highlights.map((h, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                  >
                    <Check
                      size={16}
                      strokeWidth={1.5}
                      className="text-accent-ink shrink-0 mt-0.5"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-raised border border-hairline rounded-lg p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-medium text-ink-primary">
                <Info size={16} strokeWidth={1.5} className="text-ink-muted" />
                <span>Visitor tips</span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {item.practicalInfo}
              </p>
            </div>

            <div className="pt-4 border-t border-hairline flex items-center justify-between gap-4 flex-wrap">
              <button
                type="button"
                onClick={() => (onClose ? onClose() : onToggle())}
                className="h-10 px-4 rounded-lg bg-raised hover:bg-hairline text-ink-primary text-sm font-medium inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
              >
                <span>Collapse guide</span>
                <ChevronUp size={16} strokeWidth={1.5} />
              </button>

              <Link
                href="/plan-trip"
                className="h-10 px-4 rounded-lg bg-accent hover:bg-accent-hover text-dark-surface text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150"
              >
                <span>Plan trip here</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </article>
  );
});

DestinationCard.displayName = "DestinationCard";
