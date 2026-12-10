"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const GlobalCTA = () => {
  return (
    <section className="bg-dark-surface border-t border-dark-hairline text-dark-primary py-20 px-6 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <h2 className="font-serif text-3xl sm:text-4xl text-dark-primary font-normal leading-tight">
            Plan your route through Cambodia
          </h2>
          <p className="text-base text-dark-secondary leading-relaxed">
            Estimate lodging, local transport, and guided excursions by day and
            group size
          </p>
        </div>

        <div className="shrink-0">
          <Link
            href="/plan-trip"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-accent hover:bg-accent-hover text-dark-surface text-sm font-medium transition-[background-color,transform] duration-150 active:scale-[0.98]"
          >
            <span>Plan your trip</span>
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
};
