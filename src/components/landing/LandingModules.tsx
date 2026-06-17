// src/components/landing/LandingModules.tsx

import Link from 'next/link';
import { AlertTriangle, Search, Car, Bus, ArrowRight } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { LANDING_MODULES, type ModuleIconKey } from '@/config/landing.config';

// ── Icon resolver ────────────────────────────────────────────────────────────
const MODULE_ICONS: Record<ModuleIconKey, React.ComponentType<LucideProps>> = {
  alert:  AlertTriangle,
  search: Search,
  car:    Car,
  bus:    Bus,
};

function ModuleIcon({ iconKey, ...props }: { iconKey: ModuleIconKey } & LucideProps) {
  const Icon = MODULE_ICONS[iconKey];
  return <Icon {...props} />;
}

export function LandingModules() {
  return (
    <section className="bg-white py-20 px-6" id="modules">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-nx-text-black mb-3 leading-tight">
            One platform, every module
          </h2>
          <p className="text-sm text-nx-text-muted max-w-xl mx-auto">
            Built specifically for Redemption City. Each module addresses a real operational failure.
          </p>
        </div>

        {/* 2×2 grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {LANDING_MODULES.map(({ iconKey, title, body, points, learnHref }) => (
            <div
              key={title}
              className="rounded-2xl p-7 flex flex-col gap-4"
              style={{ background: 'var(--nx-blue-card)' }}
            >
              {/* Beige icon box */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--nx-icon-bg)' }}
              >
                <ModuleIcon iconKey={iconKey} className="w-6 h-6 text-nx-blue-dark" />
              </div>

              <h3 className="text-base font-bold text-nx-text-dark">{title}</h3>

              <p className="text-sm text-nx-text-mid leading-relaxed">{body}</p>

              {/* Bullet list */}
              <ul className="space-y-1.5">
                {points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-sm text-nx-text-mid">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-nx-blue-dark flex-shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>

              {/* Learn more */}
              <Link
                href={learnHref}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-nx-blue hover:text-nx-blue-dark transition-colors mt-auto"
              >
                Learn more
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}