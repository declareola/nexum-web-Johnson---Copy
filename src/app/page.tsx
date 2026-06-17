// src/app/page.tsx

import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { ROLE_HOME } from '@/lib/constants/roles';
import {
  LandingNav,
  LandingHero,
  LandingStats,
  LandingProblem,
  LandingModules,
  LandingRoles,
  LandingPropertiesCTA,
  LandingFooter,
} from '@/components/landing';

export default async function LandingPage() {
  const session = await getServerSession(authOptions);
  if (session?.user.role) {
    redirect(ROLE_HOME[session.user.role]);
  }

  return (
    <main className="min-h-screen bg-white">
      <LandingNav />
      <LandingHero />
      <LandingStats />
      <LandingProblem />
      <LandingModules />
      <LandingRoles />
      <LandingPropertiesCTA />
      <LandingFooter />
    </main>
  );
}
