import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { emergencyApi } from '@/lib/api';
import { Badge, Card, CardContent } from '@/components/ui';
import { formatElapsed } from '@/lib/utils';
import { ArrowLeft, Search, SlidersHorizontal, ChevronDown } from 'lucide-react';

export default async function OfficerIncidentsPage() {
  const session = await getServerSession(authOptions);
  let incidents: any[] = [];
  try {
    const res = await emergencyApi.incidents(session!.accessToken);
    incidents = res.data?.items ?? [];
  } catch { /* backend offline */ }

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
        <span className="text-gray-900 font-semibold">Auction Lounge</span>
      </div>

      {/* MAIN CONTENT SPACE */}
      <div className="p-6 pb-4 flex-shrink-0">
        <h1 className="text-2xl font-bold text-gray-900">Incident Queue</h1>
        <p className="text-sm text-gray-900 font-medium mt-0.5">{incidents.length} total bookings</p>
      </div>

      {/* TABLE STRUCTURE */}
      <div className="px-6 pb-6 flex-1">
        <Card className="border-none shadow-none">
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#f8f9fa]">
                  {['Type', 'Patient', 'Location', 'Officer', 'Status', 'Time'].map(h => (
                    <th 
                      key={h} 
                      className="text-left p-3 px-4 text-sm font-semibold text-gray-900 border-none"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {incidents.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-sm text-gray-400">
                      No incidents in queue.
                    </td>
                  </tr>
                ) : (
                  incidents.map(incident => (
                    <tr key={incident.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                      <td className="p-3 px-4">
                        <Badge variant={incident.reportType === 'Medical' ? 'destructive' : 'warning'}>
                          {incident.reportType}
                        </Badge>
                      </td>
                      <td className="p-3 px-4 font-medium text-gray-900">{incident.patientName ?? 'Unknown'}</td>
                      <td className="p-3 px-4 text-xs text-muted-foreground">
                        {incident.latitude.toFixed(4)}, {incident.longitude.toFixed(4)}
                      </td>
                      <td className={`p-3 px-4 text-sm ${!incident.assignedOfficerName ? 'text-red-500 font-medium' : 'text-gray-700'}`}>
                        {incident.assignedOfficerName ?? 'Unassigned'}
                      </td>
                      <td className="p-3 px-4">
                        <Badge variant={
                          incident.status === 'Pending' ? 'destructive' :
                          incident.status === 'Resolved' ? 'success' : 'warning'
                        }>
                          {incident.status}
                        </Badge>
                      </td>
                      <td className="p-3 px-4 text-xs text-muted-foreground font-mono">
                        {formatElapsed(incident.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
