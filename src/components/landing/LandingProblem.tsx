// src/components/landing/LandingProblem.tsx

import Link from 'next/link';
import { Clock, Bell, AlignJustify } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { LANDING_PROBLEMS, type ProblemIconKey } from '@/config/landing.config';

// ── Icon resolver ────────────────────────────────────────────────────────────
const PROBLEM_ICONS: Record<ProblemIconKey, React.ComponentType<LucideProps>> = {
  clock: Clock,
  bell:  Bell,
  list:  AlignJustify,
};

function ProblemIcon({ iconKey, ...props }: { iconKey: ProblemIconKey } & LucideProps) {
  const Icon = PROBLEM_ICONS[iconKey];
  return <Icon {...props} />;
}

export function LandingProblem() {
  return (
    <section className="bg-nx-cream pt-20 pb-24 px-6" id="features">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-nx-text-black mb-4 leading-tight">
            The coordination gap Nexum closes
          </h2>
          <p className="text-base text-nx-text-mid max-w-2xl mx-auto leading-relaxed mb-8">
            Real-time emergency dispatch, automated escalation, and crowd coordination for the
            world&apos;s largest regular gathering — 5 million worshippers, one platform.
          </p>

          {/* CTAs */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              href="/register"
              className="bg-nx-blue hover:bg-nx-blue-dark text-white text-sm font-semibold px-7 py-3 rounded-lg transition-colors"
            >
              Create Account
            </Link>
            <Link
              href="/properties"
              className="border border-nx-blue text-nx-blue text-sm font-semibold px-7 py-3 rounded-lg hover:bg-nx-blue hover:text-white transition-colors bg-white"
            >
              Browse Properties
            </Link>
          </div>
        </div>

        {/* Problem cards — no border, just icon + title + text */}
        <div className="grid md:grid-cols-3 gap-10 mt-16">
          {LANDING_PROBLEMS.map(({ iconKey, title, body }) => (
            <div key={title} className="flex flex-col items-center text-center">
              {/* Beige square icon box */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 flex-shrink-0"
                style={{ background: 'var(--nx-icon-bg)' }}
              >
                <ProblemIcon iconKey={iconKey} className="w-7 h-7 text-nx-blue-dark" />
              </div>
              <h3 className="text-sm font-bold text-nx-text-dark mb-3">{title}</h3>
              <p className="text-xs text-nx-text-muted leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}