"use client";

/**
 * Footer.js - Application Footer Component (Next.js App Router)
 * Displays site identity, sector links, page links, and social links.
 */

import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-dark-deep border-t border-dark-hairline text-dark-secondary py-16 px-6 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2 space-y-4">
          <Link href="/" className="inline-flex items-center gap-3 w-fit">
            <img
              src="/assets/logo_gold.png"
              className="h-8 w-8 object-contain"
              alt="Angkor Lux mark"
            />
            <span className="font-serif text-lg font-medium text-dark-primary whitespace-nowrap">
              Angkor Lux
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-dark-secondary max-w-sm">
            An independent guide to Cambodia&apos;s temples, historical
            memorials, protected forests, and coastal islands.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium text-dark-primary">
            Tourism sectors
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link
                href="/destinations?category=cultural-tourism"
                className="text-dark-secondary hover:text-dark-primary transition-colors duration-150 inline-block"
              >
                Cultural tourism
              </Link>
            </li>
            <li>
              <Link
                href="/destinations?category=dark-tourism"
                className="text-dark-secondary hover:text-dark-primary transition-colors duration-150 inline-block"
              >
                Dark tourism
              </Link>
            </li>
            <li>
              <Link
                href="/destinations?category=eco-tourism"
                className="text-dark-secondary hover:text-dark-primary transition-colors duration-150 inline-block"
              >
                Eco-tourism
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium text-dark-primary">Pages</h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link
                href="/"
                className="text-dark-secondary hover:text-dark-primary transition-colors duration-150 inline-block"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/destinations"
                className="text-dark-secondary hover:text-dark-primary transition-colors duration-150 inline-block"
              >
                Destinations
              </Link>
            </li>
            <li>
              <Link
                href="/gallery"
                className="text-dark-secondary hover:text-dark-primary transition-colors duration-150 inline-block"
              >
                Gallery
              </Link>
            </li>
            <li>
              <Link
                href="/guestbook"
                className="text-dark-secondary hover:text-dark-primary transition-colors duration-150 inline-block"
              >
                Guestbook
              </Link>
            </li>
            <li>
              <Link
                href="/map"
                className="text-dark-secondary hover:text-dark-primary transition-colors duration-150 inline-block"
              >
                Map
              </Link>
            </li>
            <li>
              <Link
                href="/plan-trip"
                className="text-dark-secondary hover:text-dark-primary transition-colors duration-150 inline-block"
              >
                Plan trip
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 mt-12 border-t border-dark-hairline flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-dark-muted">
        <p>© 2026 Angkor Lux - Cambodia travel guide</p>

        <div className="flex items-center gap-4">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-dark-muted hover:text-dark-primary transition-colors duration-150 p-1"
            aria-label="Facebook"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h2V2h-3C10.5 2 9 3.5 9 5.5V8z" />
            </svg>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-dark-muted hover:text-dark-primary transition-colors duration-150 p-1"
            aria-label="Instagram"
          >
            <svg
              className="w-4 h-4 stroke-current fill-none"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-dark-muted hover:text-dark-primary transition-colors duration-150 p-1"
            aria-label="TikTok"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.63 4.13.99 1.13 2.39 1.84 3.86 2.05v3.86c-1.84-.04-3.62-.75-4.96-2.02-.12-.11-.23-.23-.34-.35v6.86c.07 3.57-2.12 6.94-5.5 8.13-3.37 1.19-7.24-.13-9.11-3.23C.16 16.32-.4 12.23 1.02 8.94c1.42-3.29 4.86-5.46 8.44-5.32V7.5c-1.89-.14-3.72.88-4.57 2.58-.85 1.7-.58 3.83.67 5.23 1.25 1.4 3.32 1.76 4.96.88 1.26-.68 2.02-2.02 2-3.46V0c0 .02 0 .02 0 .02z" />
            </svg>
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-dark-muted hover:text-dark-primary transition-colors duration-150 p-1"
            aria-label="X"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};
