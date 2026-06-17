import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { emergencyApi, alertApi } from '@/lib/api';
import { Card, CardHeader, CardTitle, CardContent, Badge } from '@/components/ui';
import { formatElapsed } from '@/lib/utils';
import { Incident, MissingPersonAlert } from '@/types';
import { 
  ShieldAlert, 
  Search, 
  CheckCircle2, 
  Smile, 
  Clock, 
  Bell, 
  Activity, 
  Plus, 
  Users, 
  Users2, 
  UserSquare, 
  ArrowUpRight 
} from 'lucide-react';

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session || !session.accessToken) {
    redirect('/login');
  }
  const token = session.accessToken;

  let incidentsRes: { data?: { items: Incident[] } }          = { data: { items: [] } };
  let alertsRes:    { data?: { items: MissingPersonAlert[] } } = { data: { items: [] } };
  try {
    [incidentsRes, alertsRes] = await Promise.all([
      emergencyApi.incidents(token),
      alertApi.list(token),
    ]);
  } catch { /* backend offline */ }

  const incidents = incidentsRes.data?.items ?? [];
  const alerts = alertsRes.data?.items ?? [];

  const activeIncidents = incidents.filter(i => i.status !== 'Resolved' && i.status !== 'Cancelled');
  const pendingIncidents = incidents.filter(i => i.status === 'Pending');
  const openAlerts = alerts.filter(a => a.status === 'Open');
  const resolvedIncidents = incidents.filter(i => i.status === 'Resolved');
  const foundAlerts = alerts.filter(a => a.status === 'Found');

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Premium Admin Operations Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-primary/95 to-[#1c55b3] text-white p-6 sm:p-8 shadow-lg border border-white/10">
        {/* Abstract design element background */}
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Activity className="h-44 w-44 stroke-1" />
        </div>
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 rounded-full text-amber-300 text-xs font-semibold tracking-wider uppercase border border-amber-500/20 select-none">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-300 animate-pulse" /> Operations Command Center
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Safety &amp; Camp Operations 🛡️
            </h1>
            <p className="text-amber-100/85 text-xs sm:text-sm max-w-xl leading-relaxed">
              Monitor camp status, dispatch first responders immediately, and manage guest safety across Redemption City. Use real-time panels to track alerts and logs.
            </p>
          </div>

          <div className="flex gap-2.5 shrink-0">
            <a 
              href="/admin/incidents"
              className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold bg-white text-primary px-5 py-3 rounded-xl hover:bg-amber-50 transition-all duration-200 shadow-md hover:scale-[1.02] active:scale-100"
            >
              <Plus className="h-4 w-4 stroke-[2.5]" />
              Manage Incidents
            </a>
          </div>
        </div>

        {/* Dynamic status stats inline widget row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mt-6 pt-6 border-t border-white/10 text-xs sm:text-sm">
          <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/5 backdrop-blur-sm shadow-inner">
            <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-red-500/25 border border-red-500/20 shadow-sm">
              <ShieldAlert className="h-5 w-5 text-red-300" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-base">{activeIncidents.length}</div>
              <div className="text-[10px] text-amber-100/70 truncate font-medium">Active Incidents</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/5 backdrop-blur-sm shadow-inner">
            <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-amber-500/25 border border-amber-500/20 shadow-sm">
              <Search className="h-5 w-5 text-amber-200" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-base">{openAlerts.length}</div>
              <div className="text-[10px] text-amber-100/70 truncate font-medium">Active Searches</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/5 backdrop-blur-sm shadow-inner">
            <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-emerald-500/25 border border-emerald-500/20 shadow-sm">
              <CheckCircle2 className="h-5 w-5 text-emerald-300" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-base">{resolvedIncidents.length}</div>
              <div className="text-[10px] text-amber-100/70 truncate font-medium">Resolved Today</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/5 backdrop-blur-sm shadow-inner">
            <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-teal-500/25 border border-teal-500/20 shadow-sm">
              <Smile className="h-5 w-5 text-teal-300" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-base">{foundAlerts.length}</div>
              <div className="text-[10px] text-amber-100/70 truncate font-medium">Found Today</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main operational sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active incidents card container */}
        <Card className="border border-slate-200/80 shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="pb-4 border-b border-slate-100 bg-slate-50/50">
            <CardTitle className="text-sm sm:text-base font-bold text-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-red-50 border border-red-100 text-red-600">
                  <ShieldAlert className="h-4.5 w-4.5" />
                </div>
                <span>Active Emergencies &amp; Incidents</span>
              </div>
              <a 
                href="/admin/incidents" 
                className="inline-flex items-center gap-0.5 text-xs text-primary font-semibold hover:text-[#1c55b3] hover:underline"
              >
                <span>View panel</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {activeIncidents.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-10 w-10 text-emerald-500 opacity-60 mb-3" />
                <p className="text-sm text-slate-500 font-medium">All clear! No active incidents reported</p>
                <p className="text-xs text-slate-400 mt-1">Enjoy the peaceful camp state.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {activeIncidents.slice(0, 5).map(incident => (
                  <div 
                    key={incident.id}
                    className="group flex items-start sm:items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/70 transition-all duration-200"
                  >
                    <div className="space-y-1 min-w-0 flex-1 pr-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={incident.reportType === 'Medical' ? 'destructive' : 'warning'} className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wide">
                          {incident.reportType}
                        </Badge>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                          <Clock className="h-3 w-3" />
                          {formatElapsed(incident.createdAt)}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-slate-700 mt-1 truncate">
                        Patient: {incident.patientName ?? 'Unknown / Guest'}
                      </div>
                      <div className="text-xs text-slate-400 font-medium truncate">
                        {incident.assignedOfficerName
                          ? `Assigned: Officer ${incident.assignedOfficerName}`
                          : '🚨 Dispatch Pending / Unassigned'}
                      </div>
                    </div>
                    <Badge variant={
                      incident.status === 'Pending' ? 'destructive' :
                      incident.status === 'Dispatched' ? 'warning' : 'success'
                    } className="shrink-0 text-xs px-2.5 py-1 justify-center min-w-[85px] text-center font-bold">
                      {incident.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Open missing alerts card container */}
        <Card className="border border-slate-200/80 shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="pb-4 border-b border-slate-100 bg-slate-50/50">
            <CardTitle className="text-sm sm:text-base font-bold text-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-amber-50 border border-amber-100 text-amber-600">
                  <Search className="h-4.5 w-4.5" />
                </div>
                <span>Active Missing Person Searches</span>
              </div>
              <a 
                href="/admin/missing-persons" 
                className="inline-flex items-center gap-0.5 text-xs text-primary font-semibold hover:text-[#1c55b3] hover:underline"
              >
                <span>View board</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {openAlerts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <Smile className="h-10 w-10 text-teal-600 opacity-60 mb-3" />
                <p className="text-sm text-slate-500 font-medium">No missing person alerts at this time</p>
                <p className="text-xs text-slate-400 mt-1">Excellent community connectivity.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {openAlerts.slice(0, 5).map(alert => (
                  <div 
                    key={alert.id}
                    className="group flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/70 transition-all duration-200"
                  >
                    <div className="min-w-0 flex-1 pr-4">
                      <div className="text-sm font-bold text-slate-800 group-hover:text-primary transition-colors truncate">
                        {alert.fullName}
                      </div>
                      <div className="text-xs text-slate-500 font-medium mt-1 truncate">
                        Age: {alert.age ?? '?'} · Last seen: <span className="text-slate-600 font-semibold">{alert.lastSeenAreaText ?? 'Location unknown'}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 font-medium mt-1 inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Reported {formatElapsed(alert.createdAt)}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <Badge variant={alert.sightingCount > 0 ? 'success' : 'outline'} className={`text-xs px-2.5 py-1 justify-center font-bold select-none`}>
                        {alert.sightingCount} sighting{alert.sightingCount !== 1 ? 's' : ''}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
