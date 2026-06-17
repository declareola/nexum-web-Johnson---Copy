'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Car, Truck, LogOut, Shield } from 'lucide-react';
import { cn, roleName } from '@/lib/utils';

const NAV = [
  { href: '/driver/vehicle', label: 'My Vehicle', icon: Truck },
  { href: '/driver/rides',   label: 'My Rides',   icon: Car   },
];

export function DriverSidebar({ user }: {
  user: { name?: string | null; email?: string | null; role: string }
}) {
  const pathname = usePathname();
  return (
    <aside className="w-52 flex-shrink-0 bg-emerald-900 text-white flex flex-col">
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-emerald-300" />
          <span className="font-bold">Nexum</span>
        </div>
        <div className="text-xs text-emerald-300 mt-1">{roleName(user.role)}</div>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href}
            className={cn(
              'flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors',
              pathname.startsWith(href)
                ? 'bg-white/15 text-white font-medium'
                : 'text-emerald-100 hover:bg-white/10'
            )}>
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="p-3 border-t border-white/10">
        <div className="text-sm font-medium truncate">{user.name}</div>
        <div className="text-xs text-emerald-300 truncate mb-2">{user.email}</div>
        <button onClick={() => signOut({ callbackUrl: '/login' })}
          className="mt-2 flex items-center gap-2 text-xs text-white hover:text-white transition-colors">
          <LogOut className="h-3.5 w-3.5" /> Sign out
        </button>
      </div>
    </aside>
  );
}
