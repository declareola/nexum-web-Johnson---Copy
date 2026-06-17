// src/components/landing/LandingPropertiesCTA.tsx

import Link from 'next/link';

export function LandingPropertiesCTA() {
  return (
    <section className="px-6 pb-20 pt-6 bg-white">
      <div
        className="nx-dot-pattern max-w-5xl mx-auto rounded-3xl px-8 py-16 text-center relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #1B3A8A 0%, #2952C4 50%, #3B6FE8 100%)',
        }}
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight relative z-10">
          Looking for accommodation at<br />Redemption City?
        </h2>
        <p className="text-sm text-blue-200 max-w-md mx-auto mb-8 relative z-10 leading-relaxed">
          Browse approved guest properties. No account needed to explore —
          only required when you book.
        </p>
        <Link
          href="/properties"
          className="relative z-10 inline-block bg-nx-amber hover:bg-nx-amber-dark text-white text-sm font-bold px-8 py-3.5 rounded-xl transition-colors"
        >
          Browse Properties
        </Link>
      </div>
    </section>
  );
}