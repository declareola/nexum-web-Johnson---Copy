// src/components/landing/LandingHero.tsx

import Link from 'next/link';

export function LandingHero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #EAF1FB 0%, #F2F7FD 30%, #F8FAFD 60%, #EDF2FA 100%)',
        minHeight: '600px',
      }}
    >
      {/* ── Faint blue swoosh wings (SVG background shape) ── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1400 700"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Left wing */}
        <ellipse
          cx="160" cy="380" rx="340" ry="200"
          fill="rgba(180,210,240,0.45)"
          transform="rotate(-25 160 380)"
        />
        {/* Right wing */}
        <ellipse
          cx="1240" cy="380" rx="340" ry="200"
          fill="rgba(180,210,240,0.45)"
          transform="rotate(25 1240 380)"
        />
        {/* Centre very faint glow */}
        <ellipse
          cx="700" cy="320" rx="500" ry="260"
          fill="rgba(255,255,255,0.55)"
        />
      </svg>

      {/* ── Grid overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(59,111,232,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59,111,232,0.06) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center pt-14 pb-36 px-6">

        {/* Dashed-border box */}
        <div
          className="w-full max-w-2xl text-center px-10 py-10 rounded-xl"
          style={{ border: '1.5px dashed rgba(59,111,232,0.4)' }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Safety Intelligence for
          </h1>
          <h1
            className="text-4xl md:text-5xl font-extrabold leading-tight mb-5"
            style={{ color: '#2952C4' }}
          >
            Redemption City
          </h1>
          <p className="text-base text-gray-600 max-w-lg mx-auto mb-8 leading-relaxed">
            Real-time emergency dispatch, automated escalation, and crowd coordination for the
            world&apos;s largest regular gathering — 5 million worshippers, one platform.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              href="/register"
              className="text-white text-sm font-semibold px-8 py-3 rounded-lg transition-colors"
              style={{ background: '#1B3A8A' }}
            >
              Create Account
            </Link>
            <Link
              href="/properties"
              className="text-sm font-semibold px-8 py-3 rounded-lg transition-colors bg-white"
              style={{ border: '1.5px solid #2952C4', color: '#2952C4' }}
            >
              Browse Properties
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}