import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { bookingApi } from '@/lib/api';
import { Booking } from '@/types';
import { Badge, Card, CardContent } from '@/components/ui';
import { formatDate, formatCurrency } from '@/lib/utils';
import Link from 'next/link';
import { Building2, Plus, Calendar, Sparkles, History, MapPin } from 'lucide-react';

const STATUS_BADGE: Record<string, any> = {
  PendingPayment: 'warning',
  Confirmed: 'success',
  CheckedIn: 'info',
  Completed: 'secondary',
  Cancelled: 'secondary',
};

export default async function MyBookingsPage() {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    redirect('/login');
  }
  let bookings: any[] = [];
  try {
    const res = await bookingApi.myBookings(session.accessToken);
    bookings = res.data?.items ?? [];
  } catch { /* backend offline */ }

  const upcoming = bookings.filter(b => b.status === 'Confirmed' || b.status === 'PendingPayment');
  const past = bookings.filter(b => b.status === 'CheckedIn' || b.status === 'Completed');

  return (
    <div className="space-y-8">
      {/* Premium Dashboard Header Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-white p-6 sm:p-8 shadow-md border border-white/5">
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          <Sparkles className="h-32 w-32" />
        </div>
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 rounded-full text-amber-200 text-xs font-semibold tracking-wider uppercase border border-amber-500/20">
              <Sparkles className="h-3 w-3" /> Worshipper Portal
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome, {session.user.name ?? 'Worshipper'} 👋
            </h1>
            <p className="text-amber-100/85 text-sm sm:text-base max-w-xl">
              Welcome to your Nexum guest dashboard. Easily view, track, and manage your accommodation bookings at Redemption City.
            </p>
          </div>

          <Link 
            href="/properties"
            className="inline-flex items-center justify-center gap-2 text-sm font-semibold bg-white text-primary px-5 py-3 rounded-xl hover:bg-amber-50 transition-all duration-200 shadow-sm hover:scale-[1.02] shrink-0 active:scale-100"
          >
            <Plus className="h-4.5 w-4.5 stroke-[2.5]" />
            Book accommodation
          </Link>
        </div>

        {/* Quick statistics layout row */}
        <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-white/10 text-xs sm:text-sm">
          <div className="flex items-center gap-2 bg-white/5 rounded-lg p-2.5 border border-white/5">
            <Calendar className="h-4 w-4 text-amber-300" />
            <div>
              <div className="font-semibold">{bookings.length}</div>
              <div className="text-[10px] text-amber-100/70">Total Reservations</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/5 rounded-lg p-2.5 border border-white/5">
            <Sparkles className="h-4 w-4 text-emerald-300" />
            <div>
              <div className="font-semibold">{upcoming.length}</div>
              <div className="text-[10px] text-amber-100/70">Upcoming Stays</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/5 rounded-lg p-2.5 border border-white/5">
            <History className="h-4 w-4 text-teal-300" />
            <div>
              <div className="font-semibold">{past.length}</div>
              <div className="text-[10px] text-amber-100/70">Past Bookings</div>
            </div>
          </div>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <Building2 className="h-12 w-12 mx-auto mb-3 text-gray-300" />
          <p className="text-muted-foreground mb-4">No bookings yet</p>
          <Link href="/properties" className="text-primary underline text-sm">
            Browse available properties
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {upcoming.length > 0 && (
            <section>
              <h2 className="font-semibold text-lg mb-3">Upcoming ({upcoming.length})</h2>
              {upcoming.map(booking => <BookingCard key={booking.id} booking={booking} />)}
            </section>
          )}
          {past.length > 0 && (
            <section>
              <h2 className="font-semibold text-lg mb-3 mt-6">Past ({past.length})</h2>
              {past.map(booking => <BookingCard key={booking.id} booking={booking} showCode={false} />)}
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function BookingCard({ booking, showCode = true }: { booking: Booking; showCode?: boolean }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="font-semibold">{booking.propertyName ?? 'Property'}</h3>
              <Badge variant={STATUS_BADGE[booking.status] ?? 'secondary'}>
                {booking.status}
              </Badge>
            </div>
            <div className="text-sm text-muted-foreground space-y-0.5">
              <div>{booking.roomTypeName}</div>
              <div>
                {formatDate(booking.checkInDate)} → {formatDate(booking.checkOutDate)}
              </div>
              <div className="font-medium text-foreground">{formatCurrency(booking.totalAmount)}</div>
            </div>
          </div>

          {/* Confirmation code */}
          {showCode && booking.confirmationCode && (
            <div className="ml-4 text-center bg-blue-50 border border-blue-200 rounded-xl p-3 flex-shrink-0">
              <div className="font-mono font-bold text-xl tracking-widest text-primary">
                {booking.confirmationCode}
              </div>
              <div className="text-[10px] text-muted-foreground mt-1">Show at check-in</div>
            </div>
          )}

          {booking.status === 'PendingPayment' && (
            <div className="ml-4 text-center bg-amber-50 border border-amber-200 rounded-xl p-3 flex-shrink-0">
              <div className="text-amber-700 font-medium text-sm">Payment pending</div>
              <div className="text-xs text-amber-600 mt-0.5">Complete to confirm</div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
