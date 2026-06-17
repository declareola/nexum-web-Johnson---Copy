import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { alertApi } from '@/lib/api';
import { Badge, Card, CardContent } from '@/components/ui';
import { formatElapsed } from '@/lib/utils';
import { ArrowLeft, Search, SlidersHorizontal, ChevronDown } from 'lucide-react';

export default async function OfficerMissingPersonsPage() {
  const session = await getServerSession(authOptions);
  let alerts: any[] = [];
  try {
    const res = await alertApi.list(session!.accessToken);
    alerts = res.data?.items ?? [];
  } catch { /* backend offline */ }

  const openAlertsCount = alerts.filter(a => a.status === 'Open').length;
  
  // Extract user info from session for the top header profile section
  const user = session?.user ?? { name: 'Officer', email: '' };

  return (
    <div className="flex-1 bg-white min-h-screen flex flex-col">
      {/* GLOBAL TOP NAV BAR */}
      <header className="h-16 border-b border-gray-100 bg-white flex items-center justify-between px-6 w-full select-none flex-shrink-0">
        {/* Search Bar Container */}
        <div className="flex-1 max-w-md relative">
          <div className="relative flex items-center bg-[#f4f7f9] rounded-xl border border-gray-200/80 px-3.5 py-2 group focus-within:border-gray-300 transition-all">
            <Search className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm text-gray-900 placeholder-gray-400 outline-none w-full font-medium"
            />
            <button className="h-7 w-7 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-700 shadow-2xs hover:bg-gray-50 ml-2 transition-colors">
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* User Profile Dropdown Area */}
        <div className="flex items-center gap-3 cursor-pointer group pl-4">
          <div className="h-9 w-9 rounded-full bg-gray-200 overflow-hidden border border-gray-100 flex-shrink-0 flex items-center justify-center font-bold text-gray-600 text-sm">
            {user.name ? user.name.charAt(0) : 'U'}
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold text-gray-900 leading-tight">
              {user.name}
            </span>
            <span className="text-[11px] font-medium text-gray-400 leading-none mt-0.5">
              {user.email}
            </span>
          </div>
          <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors ml-1" />
        </div>
      </header>

      {/* BREADCRUMB BAR */}
      <div className="bg-[#f4f7f9] px-6 py-2.5 border-b flex items-center gap-2 text-xs text-gray-500 font-medium flex-shrink-0">
        <ArrowLeft className="h-3.5 w-3.5 text-gray-900 stroke-[3]" />
        <span className="text-gray-900 font-semibold ml-1">Home</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-900 font-semibold">Missing Persons</span>
      </div>

      {/* MAIN CONTENT SPACE */}
      <div className="p-6 pb-4 flex-shrink-0">
        <h1 className="text-2xl font-bold text-gray-900">Missing Persons</h1>
        <p className="text-sm text-gray-900 font-medium mt-0.5">{openAlertsCount} open alerts</p>
      </div>

      {/* MAIN GRID VIEW */}
      <div className="px-6 pb-6 flex-1">
        {alerts.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-400">
            No missing persons alerts.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {alerts.map(alert => (
              <Card key={alert.id} className="border border-gray-100 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="font-semibold text-gray-900">{alert.fullName}</div>
                      <div className="text-sm text-muted-foreground">Age {alert.age ?? '?'}</div>
                    </div>
                    <Badge variant={alert.status === 'Open' ? 'destructive' : 'success'}>
                      {alert.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mb-2">{alert.description}</div>
                  {alert.lastSeenAreaText && (
                    <div className="text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded">
                      Last seen: {alert.lastSeenAreaText}
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <span className={`text-xs font-medium ${alert.sightingCount > 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {alert.sightingCount} sighting{alert.sightingCount !== 1 ? 's' : ''}
                    </span>
                    <span className="text-xs text-muted-foreground">{formatElapsed(alert.createdAt)}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
