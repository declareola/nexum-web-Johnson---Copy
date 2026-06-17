// src/components/landing/LandingRoles.tsx

import Link from 'next/link';
import { Clock, Bell, Shield, Bus, ArrowRight } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { LANDING_ROLES, type RoleIconKey } from '@/config/landing.config';

// ── Icon resolver ────────────────────────────────────────────────────────────
const ROLE_ICONS: Record<RoleIconKey, React.ComponentType<LucideProps>> = {
  clock:  Clock,
  bell:   Bell,
  shield: Shield,
  bus:    Bus,
};

function RoleIcon({ iconKey, ...props }: { iconKey: RoleIconKey } & LucideProps) {
  const Icon = ROLE_ICONS[iconKey];
  return <Icon {...props} />;
}

export function LandingRoles() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-nx-text-black mb-3 leading-tight">
            Built for every role
          </h2>
          <p className="text-sm text-nx-text-muted">
            One app, personalised for how you serve the camp.
          </p>
        </div>

        {/* 4 col grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {LANDING_ROLES.map(({ iconKey, role, desc, href }) => (
            <div key={role} className="flex flex-col items-center text-center">

              {/* Beige icon box */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 flex-shrink-0"
                style={{ background: 'var(--nx-icon-bg)' }}
              >
                <RoleIcon iconKey={iconKey} className="w-7 h-7 text-nx-blue-dark" />
              </div>

              <h3 className="text-sm font-semibold text-nx-text-dark mb-2">{role}</h3>
              <p className="text-xs text-nx-text-muted leading-relaxed mb-4">{desc}</p>

              <Link
                href={href}
                className="inline-flex items-center gap-1 text-sm font-semibold text-nx-blue hover:text-nx-blue-dark transition-colors"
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