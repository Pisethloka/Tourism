"use client";

/**
 * Navbar.js - Global Header Navigation Bar (Next.js App Router)
 * Solid sticky header with brand mark, sentence-case navigation links,
 * mobile drawer, and primary trip planner action.
 */

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Image as ImageIcon,
  MapPin,
  Home,
  Map,
  MessageSquare,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/destinations", label: "Destinations", icon: MapPin },
  { href: "/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/guestbook", label: "Guestbook", icon: MessageSquare },
  { href: "/map", label: "Map", icon: Map },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 h-16 bg-dark-surface border-b border-dark-hairline">
      <div className="max-w-7xl mx-auto h-full px-6 md:px-8 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0"
          onClick={() => setIsOpen(false)}
          aria-label="Go to Angkor Lux homepage"
        >
          <img
            src="/assets/logo_gold.png"
            className="h-8 w-8 object-contain"
            alt="Angkor Lux mark"
          />
          <span className="font-serif text-lg font-medium text-dark-primary whitespace-nowrap">
            Angkor Lux
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                className={`relative h-9 px-3 rounded-lg inline-flex items-center text-sm transition-colors duration-150 ${
                  isActive
                    ? "bg-dark-raised text-dark-primary font-medium"
                    : "text-dark-secondary hover:text-dark-primary font-normal"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute inset-x-3 bottom-0 h-px bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <Link
            href="/plan-trip"
            prefetch={true}
            className="h-9 px-4 rounded-lg bg-accent hover:bg-accent-hover text-dark-surface text-sm font-medium inline-flex items-center transition-[background-color,transform] duration-150 active:scale-[0.98]"
          >
            Plan trip
          </Link>
        </div>

        <div className="flex md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="h-10 w-10 rounded-lg inline-flex items-center justify-center text-dark-secondary hover:text-dark-primary hover:bg-dark-raised transition-colors duration-150 cursor-pointer"
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X size={18} strokeWidth={1.5} />
            ) : (
              <Menu size={18} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-dark-surface border-b border-dark-hairline px-6 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                onClick={() => setIsOpen(false)}
                className={`w-full h-10 px-3 rounded-lg flex items-center gap-2.5 text-sm transition-colors duration-150 ${
                  isActive
                    ? "bg-dark-raised text-dark-primary font-medium"
                    : "text-dark-secondary hover:text-dark-primary hover:bg-dark-raised/60 font-normal"
                }`}
              >
                <span className="w-5 flex items-center justify-center shrink-0">
                  <Icon
                    size={16}
                    strokeWidth={1.5}
                    className={isActive ? "text-accent" : "text-dark-muted"}
                  />
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
          <div className="pt-3 mt-2 border-t border-dark-hairline">
            <Link
              href="/plan-trip"
              prefetch={true}
              onClick={() => setIsOpen(false)}
              className="w-full h-10 rounded-lg bg-accent hover:bg-accent-hover text-dark-surface text-sm font-medium flex items-center justify-center transition-colors duration-150"
            >
              Plan trip
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
