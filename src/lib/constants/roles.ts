// src/lib/constants/roles.ts

import type { Role } from '@/types';

export const ROLE_HOME: Record<Role, string> = {
  worshipper:       '/worshipper/bookings',
  medical_officer:  '/officer/incidents',
  security_officer: '/officer/missing-persons',
  driver:           '/driver/rides',
  admin:            '/admin/dashboard',
  host:             '/host/properties',
};