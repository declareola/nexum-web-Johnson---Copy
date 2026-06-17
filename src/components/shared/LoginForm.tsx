'use client';

import { useState } from 'react';
import { signIn, getSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button, Card, CardContent, Input, Label, Spinner } from '@/components/ui';
import { authApi } from '@/lib/api';
import { toast } from 'sonner';
import type { Role } from '@/types';
import { 
  Shield, 
  ShieldAlert, 
  Home, 
  Truck, 
  User, 
  Mail, 
  Lock, 
  Phone, 
  AlertCircle, 
  MapPin
} from 'lucide-react';

const ROLE_HOME: Record<Role, string> = {
  worshipper: '/worshipper/bookings',
  medical_officer: '/officer/incidents',
  security_officer: '/officer/missing-persons',
  driver: '/driver/rides',
  admin: '/admin/dashboard',
  host:  '/host/properties',
};

// ── Login Form ────────────────────────────────────────────────
export function LoginForm({
  callbackUrl,
  error,
}: {
  callbackUrl?: string;
  error?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      toast.error('Invalid email or password');
      setLoading(false);
      return;
    }

    toast.success('Welcome back!');
    
    // Proactively determine role from email to avoid timing issues with client-side getSession()
    const emailLower = email.toLowerCase();
    let detectedRole: Role = 'worshipper';
    if (emailLower.includes('admin')) {
      detectedRole = 'admin';
    } else if (emailLower.includes('host')) {
      detectedRole = 'host';
    } else if (emailLower.includes('driver')) {
      detectedRole = 'driver';
    } else if (emailLower.includes('medical')) {
      detectedRole = 'medical_officer';
    } else if (emailLower.includes('security')) {
      detectedRole = 'security_officer';
    }

    const session = await getSession().catch(() => null);
    const resolvedRole = (session?.user?.role as Role) || detectedRole;
    const roleHome = ROLE_HOME[resolvedRole] || '/';
    
    // Use window.location.href to reliably force absolute router sync and clear server-side redirects
    window.location.href = (callbackUrl && callbackUrl !== '/') ? callbackUrl : roleHome;
  }

  return (
    <Card className="border-0 bg-white shadow-xl rounded-2xl overflow-hidden w-full">
      <CardContent className="p-6 sm:p-8">
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight leading-none">Sign In</h2>
          <p className="text-xs text-slate-400 mt-2 font-medium">Access your personal Nexum portal safely</p>
        </div>

        {error && (
          <div className="mb-5 p-3.5 bg-red-50 border border-red-150 rounded-xl text-xs text-red-700 flex items-start gap-2.5 font-medium leading-relaxed shadow-sm">
            <AlertCircle className="h-4.5 w-4.5 text-red-500 shrink-0 mt-0.5" />
            <span>Authentication failed. Please verify your credentials and try again.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                <Mail className="h-4 w-4" />
              </div>
              <Input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)}
                placeholder="adebayo@example.com" 
                required 
                autoFocus 
                className="pl-10 h-11 border-slate-200 hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Password</Label>
              <Link href="/forgot-password" className="text-xs font-bold text-primary hover:text-blue-700 hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                <Lock className="h-4 w-4" />
              </div>
              <Input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" 
                required 
                className="pl-10 h-11 border-slate-200 hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl text-sm"
              />
            </div>
          </div>

          <Button type="submit" className="w-full h-11 rounded-xl text-xs sm:text-sm font-bold bg-primary hover:bg-[#1c55b3] text-white transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.99] cursor-pointer" disabled={loading}>
            {loading ? <Spinner className="h-4 w-4 text-white" /> : 'Sign In to Account'}
          </Button>
        </form>

        <div className="relative my-7">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-150" />
          </div>
          <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-extrabold select-none">
            <span className="bg-white px-3 text-slate-400">Or Instant Demo Bypass</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs mb-5">
          {[
            { label: 'Admin', role: 'admin', email: 'admin@nexum.com', icon: Shield, color: 'bg-red-50/50 hover:bg-red-100/70 border-red-150/70 text-red-700 hover:border-red-350' },
            { label: 'Medical Officer', role: 'medical_officer', email: 'medical@nexum.com', icon: ShieldAlert, color: 'bg-emerald-50/50 hover:bg-emerald-100/70 border-emerald-150/70 text-emerald-800 hover:border-emerald-350' },
            { label: 'Security Officer', role: 'security_officer', email: 'security@nexum.com', icon: ShieldAlert, color: 'bg-blue-50/50 hover:bg-blue-100/70 border-blue-150/70 text-blue-800 hover:border-blue-350' },
            { label: 'Host', role: 'host', email: 'host@nexum.com', icon: Home, color: 'bg-orange-50/50 hover:bg-orange-100/70 border-orange-150/70 text-orange-850 hover:border-orange-350' },
            { label: 'Shuttle Driver', role: 'driver', email: 'driver@nexum.com', icon: Truck, color: 'bg-cyan-50/50 hover:bg-cyan-100/70 border-cyan-150/70 text-cyan-855 hover:border-cyan-350' },
            { label: 'Worshipper', role: 'worshipper', email: 'worshipper@nexum.com', icon: User, color: 'bg-slate-50/60 hover:bg-slate-150/80 border-slate-200 text-slate-800 hover:border-slate-350' },
          ].map(account => {
            const IconComponent = account.icon;
            return (
              <button
                key={account.role}
                type="button"
                onClick={async () => {
                  setLoading(true);
                  setEmail(account.email);
                  setPassword('password123');
                  
                  const result = await signIn('credentials', {
                    email: account.email,
                    password: 'password123',
                    redirect: false,
                  });

                  if (result?.error) {
                    toast.error(`Could not sign in as ${account.label}`);
                    setLoading(false);
                    return;
                  }

                  toast.success(`Logged in as ${account.label}!`);
                  const roleHome = ROLE_HOME[account.role as Role] || '/';
                  
                  // Reliably force full router reload to ensure all layout serverside sessions match
                  window.location.href = (callbackUrl && callbackUrl !== '/') ? callbackUrl : roleHome;
                }}
                className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer shadow-sm hover:translate-y-[-1px] hover:shadow active:translate-y-0 ${account.color}`}
              >
                <div className="h-6 w-6 flex items-center justify-center rounded-lg bg-white/85 border border-current/10 shrink-0 shadow-sm text-current">
                  <IconComponent className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="font-extrabold text-[11px] leading-tight-none">{account.label}</div>
                  <div className="text-[9px] opacity-75 truncate leading-tight-none mt-0.5">{account.email}</div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-center text-xs sm:text-sm text-slate-400 font-medium mt-6 pt-5 border-t border-slate-100">
          First time here?{' '}
          <Link href="/register" className="text-primary hover:text-blue-700 hover:underline font-bold">Create an account</Link>
        </p>
      </CardContent>
    </Card>
  );
}

// ── Register Form ─────────────────────────────────────────────
export function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: '', email: '', password: '', confirmPassword: '',
    phoneNumber: '', emergencyContactName: '', emergencyContactPhone: '', estateOrZone: '',
  });

  function set(field: string) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm(prev => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);

    const res = await authApi.register(form);
    if (!res.success) {
      toast.error(res.error?.message ?? 'Registration failed');
      setLoading(false);
      return;
    }

    // Auto sign in after registration
    const result = await signIn('credentials', {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    if (result?.ok) {
      toast.success('Account created! Welcome to Nexum.');
      window.location.href = '/worshipper/bookings';
    } else {
      window.location.href = '/login';
    }
  }

  return (
    <Card className="border-0 bg-white shadow-xl rounded-2xl overflow-hidden w-full">
      <CardContent className="p-6 sm:p-8">
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight leading-none">Create Account</h2>
          <p className="text-xs text-slate-400 mt-2 font-medium">Join the Nexum safety platform dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-1.5">
              <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Full Name</Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                  <User className="h-4 w-4" />
                </div>
                <Input 
                  value={form.fullName} 
                  onChange={set('fullName')}
                  placeholder="Adebayo Okafor" 
                  required 
                  className="pl-10 h-11 border-slate-200 hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="col-span-2 space-y-1.5">
              <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4 w-4" />
                </div>
                <Input 
                  type="email" 
                  value={form.email} 
                  onChange={set('email')}
                  placeholder="adebayo@example.com" 
                  required 
                  className="pl-10 h-11 border-slate-200 hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-1.5">
              <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Password</Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4" />
                </div>
                <Input 
                  type="password" 
                  value={form.password} 
                  onChange={set('password')}
                  placeholder="••••••••" 
                  required 
                  minLength={8} 
                  className="pl-10 h-11 border-slate-200 hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-1.5">
              <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Confirm Password</Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4" />
                </div>
                <Input 
                  type="password" 
                  value={form.confirmPassword} 
                  onChange={set('confirmPassword')}
                  placeholder="••••••••" 
                  required 
                  className="pl-10 h-11 border-slate-200 hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="col-span-2 space-y-1.5">
              <Label className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone Number</Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                  <Phone className="h-4 w-4" />
                </div>
                <Input 
                  value={form.phoneNumber} 
                  onChange={set('phoneNumber')}
                  placeholder="+2348012345678" 
                  className="pl-10 h-11 border-slate-200 hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl text-sm"
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-amber-100 bg-amber-500/[0.03] space-y-3.5">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wide">Emergency Contacts</h4>
                <p className="text-[11px] text-amber-700/80 mt-0.5 leading-normal font-medium">
                  Provided details help first responders connect with your relatives during campsite emergencies.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Contact Name</Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <User className="h-3.5 w-3.5" />
                  </div>
                  <Input 
                    value={form.emergencyContactName} 
                    onChange={set('emergencyContactName')}
                    placeholder="Funke Okafor" 
                    className="pl-9 h-10 border-slate-200 hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-xs"
                  />
                </div>
              </div>
              
              <div className="space-y-1">
                <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Contact Phone</Label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Phone className="h-3.5 w-3.5" />
                  </div>
                  <Input 
                    value={form.emergencyContactPhone} 
                    onChange={set('emergencyContactPhone')}
                    placeholder="+2348098765432" 
                    className="pl-9 h-10 border-slate-200 hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1 pt-1">
              <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Estate / Camp Zone (Optional)</Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                <Input 
                  value={form.estateOrZone} 
                  onChange={set('estateOrZone')}
                  placeholder="Redemption Estate, Zone A" 
                  className="pl-9 h-10 border-slate-200 hover:border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg text-xs"
                />
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full h-11 rounded-xl text-xs sm:text-sm font-bold bg-primary hover:bg-[#1c55b3] text-white transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.99] cursor-pointer" disabled={loading}>
            {loading ? <Spinner className="h-4 w-4 text-white" /> : 'Register & Log In'}
          </Button>
        </form>

        <p className="text-center text-xs sm:text-sm text-slate-400 font-medium mt-6 pt-5 border-t border-slate-100">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:text-blue-700 hover:underline font-bold">Sign in</Link>
        </p>
      </CardContent>
    </Card>
  );
}
