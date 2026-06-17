// src/components/landing/LandingStats.tsx

import { LANDING_STATS } from '@/config/landing.config';

export function LandingStats() {
  return (
    // Pulls up to overlap the hero's bottom pb-36 space
    <div className="relative z-20 px-8 -mt-24 mb-0">
      <div
        className="max-w-5xl mx-auto rounded-2xl px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-3"
        style={{ background: 'linear-gradient(135deg, #1B3A8A 0%, #2345A8 60%, #2952C4 100%)' }}
      >
        {LANDING_STATS.map(({ value, label }) => (
          <div
            key={label}
            className="bg-white rounded-xl px-6 py-5 flex flex-col gap-1.5"
          >
            <span
              className="text-4xl font-extrabold leading-none"
              style={{ color: '#1B3A8A' }}
            >
              {value}
            </span>
            <span className="text-xs text-gray-500 font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}