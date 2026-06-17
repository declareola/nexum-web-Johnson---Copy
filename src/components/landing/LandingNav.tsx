// src/components/landing/LandingNav.tsx

import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { LANDING_NAV_LINKS } from '@/config/landing.config';

export function LandingNav() {
  return (
    // Outer wrapper: white page bg, padding around the nav card
    <div className="w-full bg-white px-6 pt-5 pb-0">
      <div
        className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl"
        style={{ background: '#2952C4' }}
      >
        {/* Logo pill — white rounded box */}
        <div className="flex items-center gap-2.5 bg-white rounded-xl px-4 py-2.5">
          <div className="w-5 h-5 rounded bg-gray-200 flex-shrink-0" aria-hidden="true" />
          <span className="text-gray-900 font-bold text-base leading-none tracking-tight">Nexum</span>
        </div>

        {/* Nav links */}
        <ul className="hidden md:flex items-center gap-8">
          {LANDING_NAV_LINKS.map(({ label, href, hasChevron }) => (
            <li key={label}>
              <Link
                href={href}
                className="flex items-center gap-1 text-white text-sm font-medium hover:text-white/80 transition-colors"
              >
                {label}
                {hasChevron && <ChevronDown className="w-3.5 h-3.5 opacity-80" />}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA — amber pill button */}
        <Link
          href="/login"
          className="text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
          style={{ background: '#F59E0B' }}
        >
          Login / Sign up
        </Link>
      </div>
    </div>
  );
}