// src/components/landing/LandingFooter.tsx

import Link from 'next/link';
import { Shield } from 'lucide-react';
import { LANDING_FOOTER_LINKS } from '@/config/landing.config';

export function LandingFooter() {
  return (
    <footer className="border-t border-nx-border-light py-10 px-6 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-nx-blue" />
          <span className="font-bold text-nx-blue">Nexum</span>
          <span className="text-nx-text-muted text-sm ml-1">· Redemption City Safety Platform</span>
        </div>

        <nav className="flex items-center gap-6 text-sm text-nx-text-muted">
          {LANDING_FOOTER_LINKS.map(({ label, href }) => (
            <Link key={label} href={href} className="hover:text-nx-text-dark transition-colors">
              {label}
            </Link>
          ))}
        </nav>

        <p className="text-sm text-nx-text-muted">© 2026 Nexum · Track 0D Submission</p>

      </div>
    </footer>
  );
}