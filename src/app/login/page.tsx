import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/shared/LoginForm';
import { Shield, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: { callbackUrl?: string; error?: string };
}) {
  const session = await getServerSession(authOptions);
  if (session) redirect(searchParams.callbackUrl ?? '/');

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#152e59] via-[#1B3A6B] to-[#2563EB] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-[0.4] pointer-events-none" />
      
      {/* Soft color-matched ambient lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[450px] h-[450px] bg-blue-500/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="absolute top-6 left-6 z-10">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-white/80 hover:text-white px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm transition-all duration-200 shadow-sm"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
          <span className="text-xs font-semibold">Back to Home</span>
        </Link>
      </div>

      <div className="w-full max-w-md relative z-10 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center gap-3.5 group mb-3">
            <div className="relative">
              <div className="absolute -inset-1.5 rounded-2xl bg-amber-500/30 blur-md opacity-70 group-hover:opacity-100 transition duration-300" />
              <div className="relative h-12 w-12 flex items-center justify-center rounded-2xl bg-white/10 border border-white/20 shadow-inner group-hover:bg-white/15 transition duration-300">
                <Shield className="h-6 w-6 text-amber-300 group-hover:scale-105 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-3xl font-extrabold text-white tracking-tight leading-none">Nexum</span>
              <span className="text-[10px] text-amber-300 font-bold tracking-widest mt-1.5 uppercase leading-none">
                Redemption City Platform
              </span>
            </div>
          </div>
          <p className="text-blue-100/70 text-sm max-w-xs mx-auto mt-2 leading-relaxed font-normal">
            Secure camp access, resource dispatching, and guest safety registry
          </p>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-1 shadow-2xl">
          <LoginForm
            callbackUrl={searchParams.callbackUrl}
            error={searchParams.error}
          />
        </div>
      </div>
    </div>
  );
}
