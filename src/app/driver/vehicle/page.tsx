'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import {
  Badge, Button, Card, CardContent, Input, Label, Select, Spinner,
} from '@/components/ui';
import { vehicleApi } from '@/lib/api';
import { toast } from 'sonner';
import { Truck, CheckCircle, Clock, XCircle } from 'lucide-react';

const VEHICLE_TYPES = ['Bus', 'Minibus', 'Van', 'Coaster'];

const STATUS_BADGE: Record<string, any> = {
  PendingApproval: 'warning',
  Available:       'success',
  Offline:         'secondary',
  Rejected:        'destructive',
};

const STATUS_ICON: Record<string, React.ReactNode> = {
  PendingApproval: <Clock className="h-5 w-5 text-amber-500" />,
  Available:       <CheckCircle className="h-5 w-5 text-green-500" />,
  Offline:         <Truck className="h-5 w-5 text-gray-400" />,
  Rejected:        <XCircle className="h-5 w-5 text-red-500" />,
};

export default function DriverVehiclePage() {
  const { data: session } = useSession();
  const [vehicle, setVehicle] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  // Form
  const [registration, setRegistration] = useState('');
  const [capacity, setCapacity] = useState('12');
  const [vehicleType, setVehicleType] = useState('Bus');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!session) return;
    vehicleApi.getMyVehicle(session.accessToken).then(json => {
      if (json.success) setVehicle(json.data as any);
      setLoading(false);
    });
  }, [session]);

  async function handleSubmit() {
    if (!registration.trim()) { toast.error('Enter your vehicle registration'); return; }
    if (registration.trim().length < 5) { toast.error('Registration must be at least 5 characters'); return; }
    const cap = parseInt(capacity);
    if (isNaN(cap) || cap < 1) { toast.error('Enter a valid capacity'); return; }

    setSubmitting(true);
    const json = await vehicleApi.submitVehicle(session!.accessToken, {
      registration: registration.trim().toUpperCase(),
      capacity: cap,
      vehicleType,
    });
    setSubmitting(false);

    if (json.success) {
      setVehicle(json.data);
      toast.success('Vehicle submitted for admin approval');
    } else {
      toast.error(json.error?.message ?? 'Failed to submit vehicle');
    }
  }

  if (loading) return <div className="flex items-center justify-center h-64"><Spinner /></div>;

  return (
    <div className="p-6 max-w-xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">My Vehicle</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Register your vehicle for admin approval before going on duty
        </p>
      </div>

      {/* How it works */}
      <Card className="mb-6 border-blue-200 bg-blue-50">
        <CardContent className="p-4">
          <div className="text-sm font-semibold text-blue-800 mb-2">How vehicle approval works</div>
          <ol className="text-sm text-blue-700 list-decimal list-inside space-y-1">
            <li>Submit your vehicle registration and details below</li>
            <li>Admin reviews and approves your vehicle</li>
            <li>Once approved, you can toggle On Duty on the Rides page</li>
          </ol>
        </CardContent>
      </Card>

      {/* Existing vehicle */}
      {vehicle ? (
        <Card>
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {STATUS_ICON[vehicle.status] ?? <Truck className="h-5 w-5" />}
                <div>
                  <div className="font-bold text-lg font-mono">{vehicle.registration}</div>
                  <div className="text-sm text-muted-foreground">
                    {vehicle.vehicleType} · {vehicle.capacity} seats
                  </div>
                </div>
              </div>
              <Badge variant={STATUS_BADGE[vehicle.status] ?? 'secondary'}>
                {vehicle.status === 'PendingApproval' ? 'Pending Approval' : vehicle.status}
              </Badge>
            </div>

            {vehicle.status === 'PendingApproval' && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
                ⏳ Your vehicle is awaiting admin review. You will be able to go on duty once it is approved.
              </div>
            )}

            {vehicle.status === 'Available' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
                ✅ Your vehicle is approved. Go to the <strong>Rides</strong> page to toggle On Duty.
              </div>
            )}

            {vehicle.status === 'Rejected' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-800">
                <div className="font-semibold mb-1">❌ Vehicle rejected</div>
                {vehicle.rejectionReason && <div>Reason: {vehicle.rejectionReason}</div>}
                <div className="mt-1 text-xs">Contact admin to resolve this.</div>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        /* Registration form */
        <Card>
          <CardContent className="p-5">
            <h3 className="font-semibold mb-4">Register Your Vehicle</h3>
            <div className="space-y-4">
              <div>
                <Label className="mb-1 block">Registration Number *</Label>
                <Input
                  value={registration}
                  onChange={e => setRegistration(e.target.value.toUpperCase())}
                  placeholder="LAG 001 AA"
                  className="font-mono tracking-widest uppercase"
                  maxLength={20}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Enter exactly as it appears on your vehicle plate
                </p>
              </div>

              <div>
                <Label className="mb-1 block">Vehicle Type *</Label>
                <Select value={vehicleType} onChange={e => setVehicleType(e.target.value)}>
                  {VEHICLE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </Select>
              </div>

              <div>
                <Label className="mb-1 block">Passenger Capacity *</Label>
                <Input
                  type="number"
                  value={capacity}
                  onChange={e => setCapacity(e.target.value)}
                  placeholder="12"
                  min="1"
                  max="100"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Number of passengers (excluding driver)
                </p>
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              loading={submitting}
              className="mt-5 w-full"
            >
              Submit for Approval
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
