"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const menuOpen = openMenuPath === pathname;

  return (
    <header className="sticky top-0 z-50 bg-navy text-cream border-b border-gold/30 shadow-sm">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex flex-col leading-none transition-opacity hover:opacity-85"
          aria-label={`${site.name} — Accueil`}
        >
          <span className="font-heading text-lg font-bold tracking-[0.22em] sm:text-xl">
            {site.brandFirstLine}
          </span>
          <span className="mt-1 font-heading text-[11px] font-light tracking-[0.16em] text-gold sm:text-xs">
            {site.brandSecondLine}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {site.navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`font-heading text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:text-gold ${
                  isActive ? "text-gold" : "text-cream"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2.5 font-heading text-xs font-semibold tracking-[0.08em] text-navy transition-colors hover:bg-cream"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {site.phone}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpenMenuPath(menuOpen ? null : pathname)}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-cream transition-colors hover:text-gold md:hidden"
        >
          <svg
            aria-hidden="true"
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {menuOpen ? (
              <>
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="border-t border-gold/20 bg-navy-deep px-4 pb-6 pt-3 md:hidden"
        >
          <ul className="flex flex-col">
            {site.navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`block border-b border-gold/15 py-3.5 font-heading text-xs font-medium uppercase tracking-[0.16em] ${
                      isActive ? "text-gold" : "text-cream"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={site.phoneHref}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gold px-4 py-3 font-heading text-xs font-semibold tracking-[0.08em] text-navy"
          >
            {site.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
