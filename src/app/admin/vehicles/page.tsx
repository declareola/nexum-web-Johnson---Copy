'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import {
  Badge, Button, Card, CardContent, Input, Label, Select, Spinner,
} from '@/components/ui';
import { vehicleApi } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import { toast } from 'sonner';
import { Truck, CheckCircle, XCircle } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: '',               label: 'All Statuses'    },
  { value: 'PendingApproval', label: 'Pending Approval' },
  { value: 'Available',       label: 'Approved'         },
  { value: 'Rejected',        label: 'Rejected'         },
  { value: 'Offline',         label: 'Offline'          },
];

const STATUS_BADGE: Record<string, any> = {
  PendingApproval: 'warning',
  Available:       'success',
  Offline:         'secondary',
  Rejected:        'destructive',
};

export default function AdminVehiclesPage() {
  const { data: session } = useSession();
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [acting, setActing] = useState<string | null>(null);
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  async function load(status = statusFilter) {
    if (!session) return;
    setLoading(true);
    const json = await vehicleApi.listVehicles(session.accessToken, status || undefined);
    if (json.success) setVehicles((json.data as any)?.items ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, [session]);

  async function handleApprove(id: string) {
    setActing(id);
    const json = await vehicleApi.approveVehicle(session!.accessToken, id);
    setActing(null);
    if (json.success) {
      setVehicles(prev => prev.map(v =>
        v.id === id ? { ...v, status: 'Available', isActive: true } : v
      ));
      toast.success('Vehicle approved — driver can now go on duty');
    } else {
      toast.error(json.error?.message ?? 'Approval failed');
    }
  }

  async function handleReject(id: string) {
    if (!rejectReason.trim()) { toast.error('Enter a rejection reason'); return; }
    setActing(id);
    const json = await vehicleApi.rejectVehicle(session!.accessToken, id, rejectReason);
    setActing(null);
    if (json.success) {
      setVehicles(prev => prev.map(v =>
        v.id === id ? { ...v, status: 'Rejected', isActive: false } : v
      ));
      setRejectId(null);
      setRejectReason('');
      toast.success('Vehicle rejected');
    } else {
      toast.error(json.error?.message ?? 'Rejection failed');
    }
  }

  const pending = vehicles.filter(v => v.status === 'PendingApproval');

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner /></div>;

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Vehicles</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {vehicles.length} total · {pending.length} pending approval
          </p>
        </div>
      </div>

      {/* Pending alert */}
      {pending.length > 0 && (
        <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-lg p-3 mb-5">
          <Truck className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-amber-800">
              {pending.length} vehicle{pending.length !== 1 ? 's' : ''} awaiting approval
            </div>
            <div className="text-xs text-amber-700 mt-0.5">
              Drivers cannot go on duty until their vehicle is approved
            </div>
          </div>
        </div>
      )}

      {/* Filter */}
      <div className="flex items-center gap-3 mb-5">
        <Select
          value={statusFilter}
          onChange={e => { setStatusFilter(e.target.value); load(e.target.value); }}
          className="w-48"
        >
          {STATUS_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </Select>
        <span className="text-sm text-muted-foreground">{vehicles.length} results</span>
      </div>

      {/* Vehicles list */}
      {vehicles.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <Truck className="h-12 w-12 mb-3 opacity-30" />
            <p>No vehicles found</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {vehicles.map(vehicle => (
            <Card key={vehicle.id}
              className={vehicle.status === 'PendingApproval' ? 'border-amber-200' : ''}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Truck className="h-5 w-5 text-gray-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold font-mono">{vehicle.registration}</span>
                        <Badge variant={STATUS_BADGE[vehicle.status] ?? 'secondary'}>
                          {vehicle.status === 'PendingApproval' ? 'Pending' : vehicle.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground mt-0.5">
                        {vehicle.vehicleType} · {vehicle.capacity} seats · Driver: {vehicle.driverName ?? vehicle.driverId}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        Submitted: {formatDate(vehicle.createdAt)}
                      </div>
                      {vehicle.rejectionReason && (
                        <div className="text-xs text-red-600 mt-1">
                          Rejection reason: {vehicle.rejectionReason}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  {vehicle.status === 'PendingApproval' && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        loading={acting === vehicle.id}
                        onClick={() => handleApprove(vehicle.id)}
                      >
                        <CheckCircle className="h-3.5 w-3.5 mr-1" /> Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => { setRejectId(vehicle.id); setRejectReason(''); }}
                      >
                        <XCircle className="h-3.5 w-3.5 mr-1" /> Reject
                      </Button>
                    </div>
                  )}

                  {vehicle.status === 'Available' && (
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => { setRejectId(vehicle.id); setRejectReason(''); }}
                    >
                      Suspend
                    </Button>
                  )}
                </div>

                {/* Reject form inline */}
                {rejectId === vehicle.id && (
                  <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <Label className="mb-1 block text-red-800 text-sm">Reason *</Label>
                    <Input
                      value={rejectReason}
                      onChange={e => setRejectReason(e.target.value)}
                      placeholder="e.g. Invalid registration, vehicle not roadworthy"
                      className="mb-2"
                      autoFocus
                    />
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="destructive"
                        loading={acting === vehicle.id}
                        onClick={() => handleReject(vehicle.id)}
                      >
                        Confirm
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => { setRejectId(null); setRejectReason(''); }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
