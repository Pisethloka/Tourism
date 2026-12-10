"use client";

/**
 * src/app/plan-trip/page.js - Next.js App Router Trip Cost Estimator
 * Interactive trip planner with live sticky cost ledger and PNG itinerary download.
 */

import { useState, useMemo, useCallback } from "react";
import { Minus, Plus, X, Check, Download } from "lucide-react";

const galleryAngkor = "/assets/gallery_angkor.jpg";
const tukTukReal = "/assets/tuk_tuk_real.jpg";
const lodgingBoutique = "/assets/lodging_boutique.jpg";
const lodgingResort = "/assets/lodging_resort.png";
const lodgingVilla = "/assets/lodging_villa.jpg";
const transportCar = "/assets/transport_car.png";
const transportFlight = "/assets/transport_flight.png";
const excursionSunrise = "/assets/excursion_sunrise.jpg";
const excursionHelicopter = "/assets/excursion_helicopter.png";
const excursionCruise = "/assets/excursion_cruise.png";
const excursionElephants = "/assets/excursion_elephants.jpg";
const excursionCooking = "/assets/excursion_cooking.jpg";

const tierPricing = {
  boutique: {
    name: "Boutique hotel",
    label: "Boutique hotel ($85/night)",
    rate: 85,
    description:
      "Garden hotels with courtyards, pools, and attentive local staff.",
    image: lodgingBoutique,
    imgPosition: "object-bottom",
  },
  luxury: {
    name: "Luxury resort",
    label: "Luxury resort ($280/night)",
    rate: 280,
    tag: "Popular",
    description:
      "Full-service resorts featuring pools, spas, and dining near major sites.",
    image: lodgingResort,
    imgPosition: "object-center",
  },
  ultra: {
    name: "Private villa",
    label: "Private villa ($650/night)",
    rate: 650,
    description:
      "Standalone villas with private pools, walled gardens, and dedicated hosts.",
    image: lodgingVilla,
    imgPosition: "object-center",
  },
};

const transportPricing = {
  "tuk-tuk": {
    name: "Local tuk-tuk",
    label: "Local tuk-tuk ($20/day)",
    rate: 20,
    description:
      "Open-air tuk-tuk with a local driver for city and temple circuits.",
    image: tukTukReal,
  },
  chauffeur: {
    name: "Private car",
    label: "Private car ($55/day)",
    rate: 55,
    tag: "Popular",
    description:
      "Air-conditioned car with driver for longer regional transfers.",
    image: transportCar,
  },
  "domestic-flights": {
    name: "Domestic flight",
    label: "Domestic flight ($130/day)",
    rate: 130,
    description:
      "Regional flights linking Phnom Penh, Siem Reap, and the southern coast.",
    image: transportFlight,
  },
};

const activityOptions = [
  {
    id: "angkor-sunrise",
    name: "Angkor Wat sunrise guided tour",
    description:
      "Early morning visit at Angkor Wat followed by a guided walk with a licensed historian.",
    pricePerPerson: 75,
    image: excursionSunrise,
  },
  {
    id: "helicopter",
    name: "Scenic Angkor helicopter flight",
    description:
      "Aerial flight over the Angkor temple complex and Tonle Sap floodplains.",
    pricePerPerson: 180,
    image: excursionHelicopter,
  },
  {
    id: "mekong-cruise",
    name: "Mekong River sunset dinner cruise",
    description:
      "Evening riverboat trip along the Phnom Penh riverfront with dinner.",
    pricePerPerson: 35,
    image: excursionCruise,
  },
  {
    id: "rainforest-trek",
    name: "Cardamoms ranger eco-trek",
    description:
      "Guided forest hike with local wildlife rangers through Cardamom Mountain trails.",
    pricePerPerson: 65,
    image: excursionElephants,
  },
  {
    id: "culinary-class",
    name: "Traditional Khmer cooking class",
    description:
      "Morning market visit and hands-on class preparing Fish Amok and Khmer curry.",
    pricePerPerson: 45,
    image: excursionCooking,
  },
];

export default function PlanTripPage() {
  const [days, setDays] = useState(7);
  const [travelers, setTravelers] = useState(2);
  const [tier, setTier] = useState("luxury");
  const [transport, setTransport] = useState("chauffeur");
  const [selectedActivities, setSelectedActivities] = useState([
    "angkor-sunrise",
    "mekong-cruise",
  ]);

  const [showMobileDrawer, setShowMobileDrawer] = useState(false);

  const breakdown = useMemo(() => {
    const accommodationCost = days * tierPricing[tier].rate;
    const transportCost = days * transportPricing[transport].rate;

    const selectedActivityDetails = activityOptions
      .filter((act) => selectedActivities.includes(act.id))
      .map((act) => ({
        ...act,
        cost: act.pricePerPerson * travelers,
      }));

    const activitiesCost = selectedActivityDetails.reduce(
      (sum, act) => sum + act.cost,
      0,
    );
    const total = accommodationCost + transportCost + activitiesCost;

    return {
      accommodation: accommodationCost,
      transport: transportCost,
      activities: activitiesCost,
      selectedActivityDetails,
      total,
    };
  }, [days, travelers, tier, transport, selectedActivities]);

  const handleActivityToggle = useCallback((id) => {
    setSelectedActivities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const handleSaveAsPng = useCallback(() => {
    const canvas = document.createElement("canvas");
    const width = 600;
    const activitiesCount = breakdown.selectedActivityDetails.length;
    const height = 520 + activitiesCount * 26;
    const scale = 2;

    canvas.width = width * scale;
    canvas.height = height * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);

    ctx.fillStyle = "#F6F2EA";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(31, 27, 22, 0.16)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(20, 20, width - 40, height - 40);

    ctx.fillStyle = "#856314";
    ctx.font = "500 12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Angkor Lux · Cambodia", width / 2, 56);

    ctx.fillStyle = "#1F1B16";
    ctx.font = "400 28px Georgia, serif";
    ctx.fillText("Trip cost estimate", width / 2, 90);

    ctx.fillStyle = "#5C5347";
    ctx.font = "400 13px sans-serif";
    ctx.fillText(
      `${days} days  ·  ${travelers} ${travelers === 1 ? "guest" : "guests"}`,
      width / 2,
      114,
    );

    const boxY = 138;
    ctx.fillStyle = "#FDFBF7";
    ctx.fillRect(48, boxY, width - 96, 76);
    ctx.strokeStyle = "rgba(197, 155, 56, 0.6)";
    ctx.strokeRect(48, boxY, width - 96, 76);

    ctx.fillStyle = "#5C5347";
    ctx.font = "500 11px sans-serif";
    ctx.fillText("Total estimated cost", width / 2, boxY + 24);

    ctx.fillStyle = "#1F1B16";
    ctx.font = "500 28px sans-serif";
    ctx.fillText(
      `$${breakdown.total.toLocaleString()} USD`,
      width / 2,
      boxY + 58,
    );

    let currentY = 252;
    ctx.textAlign = "left";
    ctx.fillStyle = "#1F1B16";
    ctx.font = "500 13px sans-serif";
    ctx.fillText("Selected options", 48, currentY);

    ctx.strokeStyle = "rgba(31, 27, 22, 0.12)";
    ctx.beginPath();
    ctx.moveTo(48, currentY + 8);
    ctx.lineTo(width - 48, currentY + 8);
    ctx.stroke();

    currentY += 32;

    ctx.font = "500 13px sans-serif";
    ctx.fillStyle = "#1F1B16";
    ctx.fillText(`Lodging (${days} nights)`, 48, currentY);
    ctx.textAlign = "right";
    ctx.font = "500 14px monospace";
    ctx.fillText(
      `$${breakdown.accommodation.toLocaleString()}`,
      width - 48,
      currentY,
    );

    currentY += 18;
    ctx.textAlign = "left";
    ctx.font = "400 12px sans-serif";
    ctx.fillStyle = "#5C5347";
    ctx.fillText(tierPricing[tier].label, 48, currentY);

    currentY += 28;

    ctx.font = "500 13px sans-serif";
    ctx.fillStyle = "#1F1B16";
    ctx.fillText(`Transfers (${days} days)`, 48, currentY);
    ctx.textAlign = "right";
    ctx.font = "500 14px monospace";
    ctx.fillText(
      `$${breakdown.transport.toLocaleString()}`,
      width - 48,
      currentY,
    );

    currentY += 18;
    ctx.textAlign = "left";
    ctx.font = "400 12px sans-serif";
    ctx.fillStyle = "#5C5347";
    ctx.fillText(transportPricing[transport].label, 48, currentY);

    currentY += 28;

    ctx.font = "500 13px sans-serif";
    ctx.fillStyle = "#1F1B16";
    ctx.fillText(`Selected excursions (${activitiesCount})`, 48, currentY);
    ctx.textAlign = "right";
    ctx.font = "500 14px monospace";
    ctx.fillText(
      `$${breakdown.activities.toLocaleString()}`,
      width - 48,
      currentY,
    );

    currentY += 22;
    ctx.textAlign = "left";
    if (activitiesCount > 0) {
      breakdown.selectedActivityDetails.forEach((act) => {
        ctx.font = "400 12px sans-serif";
        ctx.fillStyle = "#5C5347";
        ctx.fillText(
          `• ${act.name} ($${act.pricePerPerson}/guest)`,
          56,
          currentY,
        );
        ctx.textAlign = "right";
        ctx.font = "500 12px monospace";
        ctx.fillStyle = "#1F1B16";
        ctx.fillText(`$${act.cost.toLocaleString()}`, width - 48, currentY);
        ctx.textAlign = "left";
        currentY += 24;
      });
    } else {
      ctx.font = "400 12px sans-serif";
      ctx.fillStyle = "#786E61";
      ctx.fillText("No excursions selected", 56, currentY);
      currentY += 24;
    }

    currentY += 16;
    ctx.strokeStyle = "rgba(31, 27, 22, 0.12)";
    ctx.beginPath();
    ctx.moveTo(48, currentY);
    ctx.lineTo(width - 48, currentY);
    ctx.stroke();

    currentY += 24;
    ctx.textAlign = "center";
    ctx.font = "400 11px sans-serif";
    ctx.fillStyle = "#786E61";
    ctx.fillText("Angkor Lux · Cambodia itinerary estimate", width / 2, currentY);

    const link = document.createElement("a");
    link.download = `Cambodia_Trip_Estimate_${days}Days.png`;
    link.href = canvas.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [breakdown, days, travelers, tier, transport]);

  const renderSummaryCard = () => (
    <div
      id="estimate-panel"
      className="bg-surface border border-hairline-strong p-6 rounded-2xl space-y-5"
    >
      <div className="space-y-1 pb-4 border-b border-hairline">
        <span className="text-xs font-mono text-accent-ink tabular-nums">
          Live estimate
        </span>
        <h3 className="font-serif text-2xl text-ink-primary font-normal">
          Cost summary
        </h3>
        <span className="text-xs text-ink-muted block tabular-nums">
          {days} days · {travelers} {travelers === 1 ? "guest" : "guests"}
        </span>
      </div>

      <div className="bg-raised border border-hairline rounded-xl p-4 space-y-1">
        <span className="text-xs text-ink-muted block">Total estimated cost</span>
        <div className="flex items-baseline gap-1.5">
          <span className="font-sans text-3xl font-medium text-ink-primary tabular-nums lining-nums">
            ${breakdown.total.toLocaleString()}
          </span>
          <span className="text-xs font-mono text-ink-muted">USD</span>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="space-y-0.5">
          <div className="flex justify-between items-baseline">
            <span className="font-medium text-ink-primary">
              Lodging ({days} nights)
            </span>
            <span className="font-mono font-medium text-ink-primary tabular-nums">
              ${breakdown.accommodation.toLocaleString()}
            </span>
          </div>
          <span className="text-xs text-ink-muted block">
            {tierPricing[tier].label}
          </span>
        </div>

        <div className="space-y-0.5 pt-3 border-t border-hairline">
          <div className="flex justify-between items-baseline">
            <span className="font-medium text-ink-primary">
              Transfers ({days} days)
            </span>
            <span className="font-mono font-medium text-ink-primary tabular-nums">
              ${breakdown.transport.toLocaleString()}
            </span>
          </div>
          <span className="text-xs text-ink-muted block">
            {transportPricing[transport].label}
          </span>
        </div>

        <div className="space-y-2 pt-3 border-t border-hairline">
          <div className="flex justify-between items-baseline">
            <span className="font-medium text-ink-primary">
              Excursions ({breakdown.selectedActivityDetails.length})
            </span>
            <span className="font-mono font-medium text-ink-primary tabular-nums">
              ${breakdown.activities.toLocaleString()}
            </span>
          </div>

          {breakdown.selectedActivityDetails.length > 0 ? (
            <div className="space-y-1.5 pl-3 border-l border-hairline-strong">
              {breakdown.selectedActivityDetails.map((act) => (
                <div
                  key={act.id}
                  className="flex justify-between gap-2 text-xs text-ink-secondary"
                >
                  <span className="truncate">{act.name}</span>
                  <span className="font-mono text-ink-primary tabular-nums shrink-0">
                    ${act.cost.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <span className="text-xs text-ink-muted block">
              No excursions selected
            </span>
          )}
        </div>
      </div>

      <div className="pt-4 border-t border-hairline space-y-2">
        <button
          type="button"
          onClick={handleSaveAsPng}
          className="w-full h-10 bg-accent hover:bg-accent-hover text-dark-surface text-sm font-medium rounded-lg transition-[background-color,transform] duration-150 active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
        >
          <Download size={16} strokeWidth={1.5} />
          <span>Save estimate as PNG</span>
        </button>
        <p className="text-xs text-ink-muted text-center">
          No email or registration required
        </p>
      </div>
    </div>
  );

  return (
    <div className="pb-28 lg:pb-20 bg-page font-sans text-ink-primary min-h-screen relative">
      {/* Editorial Header */}
      <header className="max-w-7xl mx-auto px-6 md:px-8 pt-12 pb-10 border-b border-hairline">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-accent-ink tabular-nums">
                05
              </span>
              <span className="w-8 h-px bg-accent" />
              <span className="text-xs text-ink-muted">Trip planner</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-ink-primary font-normal tracking-[-0.02em] leading-[1.08]">
              Trip cost estimator
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              Choose your duration, group size, accommodation, transport, and
              excursions for a live cost breakdown
            </p>
          </div>

          <div className="hidden md:block w-32 h-20 rounded-xl overflow-hidden border border-hairline shrink-0">
            <img
              src={galleryAngkor}
              alt="Angkor Wat sandstone towers"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Two-Column Planner */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 pt-12 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-start">
        <div className="space-y-8">
          {/* 01: Duration & Guests */}
          <section className="bg-surface border border-hairline p-6 sm:p-8 rounded-2xl space-y-6">
            <div className="space-y-2 border-b border-hairline pb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent-ink tabular-nums">
                  01
                </span>
                <span className="w-6 h-px bg-accent" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink-primary">
                Trip duration and guests
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 bg-raised rounded-xl border border-hairline space-y-4">
                <span className="text-sm font-medium text-ink-primary block text-center">
                  Number of days
                </span>

                <div className="flex items-center justify-center gap-5">
                  <button
                    type="button"
                    onClick={() => setDays(Math.max(3, days - 1))}
                    className="w-10 h-10 rounded-lg border border-hairline-strong bg-surface hover:bg-page flex items-center justify-center text-ink-primary transition-colors duration-150 cursor-pointer"
                    aria-label="Decrease days"
                  >
                    <Minus size={16} strokeWidth={1.5} />
                  </button>

                  <div className="flex flex-col items-center min-w-[72px]">
                    <span className="font-sans text-3xl font-medium text-ink-primary leading-none tabular-nums lining-nums">
                      {days}
                    </span>
                    <span className="text-xs text-ink-muted mt-1">days</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDays(Math.min(21, days + 1))}
                    className="w-10 h-10 rounded-lg border border-hairline-strong bg-surface hover:bg-page flex items-center justify-center text-ink-primary transition-colors duration-150 cursor-pointer"
                    aria-label="Increase days"
                  >
                    <Plus size={16} strokeWidth={1.5} />
                  </button>
                </div>

                <p className="text-xs text-ink-secondary text-center leading-relaxed">
                  Choose 3 to 21 days. At least 7 days is recommended for Siem
                  Reap and the coast.
                </p>
              </div>

              <div className="p-6 bg-raised rounded-xl border border-hairline space-y-4">
                <span className="text-sm font-medium text-ink-primary block text-center">
                  Number of guests
                </span>

                <div className="flex items-center justify-center gap-5">
                  <button
                    type="button"
                    onClick={() => setTravelers(Math.max(1, travelers - 1))}
                    className="w-10 h-10 rounded-lg border border-hairline-strong bg-surface hover:bg-page flex items-center justify-center text-ink-primary transition-colors duration-150 cursor-pointer"
                    aria-label="Decrease guests"
                  >
                    <Minus size={16} strokeWidth={1.5} />
                  </button>

                  <div className="flex flex-col items-center min-w-[72px]">
                    <span className="font-sans text-3xl font-medium text-ink-primary leading-none tabular-nums lining-nums">
                      {travelers}
                    </span>
                    <span className="text-xs text-ink-muted mt-1">guests</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setTravelers(Math.min(10, travelers + 1))}
                    className="w-10 h-10 rounded-lg border border-hairline-strong bg-surface hover:bg-page flex items-center justify-center text-ink-primary transition-colors duration-150 cursor-pointer"
                    aria-label="Increase guests"
                  >
                    <Plus size={16} strokeWidth={1.5} />
                  </button>
                </div>

                <p className="text-xs text-ink-secondary text-center leading-relaxed">
                  Select 1 to 10 travelers for private excursion pricing.
                </p>
              </div>
            </div>
          </section>

          {/* 02: Places to Stay */}
          <section className="bg-surface border border-hairline p-6 sm:p-8 rounded-2xl space-y-6">
            <div className="space-y-2 border-b border-hairline pb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent-ink tabular-nums">
                  02
                </span>
                <span className="w-6 h-px bg-accent" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink-primary">
                Places to stay
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {Object.entries(tierPricing).map(([key, value]) => {
                const isSelected = tier === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTier(key)}
                    className={`text-left rounded-xl overflow-hidden transition-colors duration-150 flex flex-col h-full cursor-pointer border ${
                      isSelected
                        ? "border-accent bg-accent/5"
                        : "border-hairline bg-page/50 hover:border-hairline-strong"
                    }`}
                  >
                    <div className="h-40 w-full overflow-hidden bg-dark-deep shrink-0">
                      <img
                        src={value.image}
                        alt={value.name}
                        className={`w-full h-full object-cover ${value.imgPosition}`}
                      />
                    </div>

                    <div className="p-4 flex-grow flex flex-col justify-between space-y-4 w-full">
                      <div className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-serif text-xl font-normal text-ink-primary">
                            {value.name}
                          </h3>
                          {value.tag && (
                            <span className="text-xs font-mono text-accent-ink shrink-0">
                              {value.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {value.description}
                        </p>
                      </div>

                      <div className="pt-3 flex justify-between items-baseline border-t border-hairline">
                        <span className="text-xs text-ink-muted">
                          Nightly rate
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-mono text-base font-medium text-ink-primary tabular-nums lining-nums">
                            ${value.rate}
                          </span>
                          <span className="text-xs text-ink-muted">
                            / night
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 03: Getting Around */}
          <section className="bg-surface border border-hairline p-6 sm:p-8 rounded-2xl space-y-6">
            <div className="space-y-2 border-b border-hairline pb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent-ink tabular-nums">
                  03
                </span>
                <span className="w-6 h-px bg-accent" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink-primary">
                Getting around
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {Object.entries(transportPricing).map(([key, value]) => {
                const isSelected = transport === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTransport(key)}
                    className={`text-left rounded-xl overflow-hidden transition-colors duration-150 flex flex-col h-full cursor-pointer border ${
                      isSelected
                        ? "border-accent bg-accent/5"
                        : "border-hairline bg-page/50 hover:border-hairline-strong"
                    }`}
                  >
                    <div className="h-40 w-full overflow-hidden bg-dark-deep shrink-0">
                      <img
                        src={value.image}
                        alt={value.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-4 flex-grow flex flex-col justify-between space-y-4 w-full">
                      <div className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-serif text-xl font-normal text-ink-primary">
                            {value.name}
                          </h3>
                          {value.tag && (
                            <span className="text-xs font-mono text-accent-ink shrink-0">
                              {value.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {value.description}
                        </p>
                      </div>

                      <div className="pt-3 flex justify-between items-baseline border-t border-hairline">
                        <span className="text-xs text-ink-muted">
                          Daily rate
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-mono text-base font-medium text-ink-primary tabular-nums lining-nums">
                            ${value.rate}
                          </span>
                          <span className="text-xs text-ink-muted">/ day</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 04: Guided Excursions */}
          <section className="bg-surface border border-hairline p-6 sm:p-8 rounded-2xl space-y-6">
            <div className="space-y-2 border-b border-hairline pb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent-ink tabular-nums">
                  04
                </span>
                <span className="w-6 h-px bg-accent" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink-primary">
                Guided excursions
              </h2>
            </div>

            <div className="space-y-3">
              {activityOptions.map((act) => {
                const isSelected = selectedActivities.includes(act.id);
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => handleActivityToggle(act.id)}
                    className={`w-full flex flex-col sm:flex-row sm:items-center gap-4 p-3 rounded-xl border text-left transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? "border-accent bg-accent/5"
                        : "border-hairline bg-page/50 hover:border-hairline-strong"
                    }`}
                  >
                    <div className="w-full sm:w-28 h-32 sm:h-20 rounded-lg overflow-hidden bg-dark-deep shrink-0">
                      <img
                        src={act.image}
                        alt={act.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <h3 className="text-base font-medium text-ink-primary">
                        {act.name}
                      </h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {act.description}
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-hairline">
                      <span className="font-mono text-sm font-medium text-ink-primary tabular-nums">
                        ${act.pricePerPerson}{" "}
                        <span className="text-xs font-sans font-normal text-ink-muted">
                          / guest
                        </span>
                      </span>

                      <span
                        className={`w-7 h-7 rounded-md border flex items-center justify-center transition-colors duration-150 ${
                          isSelected
                            ? "border-accent bg-accent text-dark-surface"
                            : "border-hairline-strong bg-surface text-ink-muted"
                        }`}
                      >
                        {isSelected ? (
                          <Check size={16} strokeWidth={1.5} />
                        ) : (
                          <Plus size={16} strokeWidth={1.5} />
                        )}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Sticky Desktop Live Summary */}
        <aside className="hidden lg:block sticky top-24">
          {renderSummaryCard()}
        </aside>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-dark-surface border-t border-dark-hairline px-4 py-3 flex justify-between items-center gap-4">
        <div className="flex flex-col text-left">
          <span className="text-xs text-dark-muted">Estimated total</span>
          <span className="font-sans text-lg font-medium text-dark-primary tabular-nums">
            ${breakdown.total.toLocaleString()} USD
          </span>
        </div>
        <button
          type="button"
          onClick={() => setShowMobileDrawer(true)}
          className="h-10 px-4 rounded-lg bg-accent hover:bg-accent-hover text-dark-surface text-sm font-medium transition-colors duration-150 cursor-pointer shrink-0"
        >
          View summary
        </button>
      </div>

      {/* Mobile Drawer */}
      {showMobileDrawer && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-dark-deep/75 flex items-end"
          onClick={() => setShowMobileDrawer(false)}
        >
          <div
            className="w-full bg-page max-h-[88vh] overflow-y-auto p-4 rounded-t-2xl relative border-t border-hairline-strong"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowMobileDrawer(false)}
              className="w-9 h-9 rounded-lg border border-hairline-strong flex items-center justify-center text-ink-secondary hover:text-ink-primary bg-surface ml-auto mb-3 cursor-pointer"
              aria-label="Close summary"
            >
              <X size={16} strokeWidth={1.5} />
            </button>
            {renderSummaryCard()}
          </div>
        </div>
      )}
    </div>
  );
}
