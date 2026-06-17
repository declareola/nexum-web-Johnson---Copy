// src/config/landing.config.ts

export const LANDING_NAV_LINKS = [
  { label: 'Features',   href: '#features',  hasChevron: true  },
  { label: 'Modules',    href: '#modules',   hasChevron: false },
  { label: 'Properties', href: '/properties',hasChevron: true  },
] as const;

export const LANDING_STATS = [
  { value: '5M+',   label: 'Peak worshippers' },
  { value: '2,500', label: 'Hectares covered' },
  { value: '3s',    label: 'Emergency dispatch' },
  { value: '24/7',  label: 'Always active' },
] as const;

export const LANDING_PROBLEMS = [
  {
    iconKey: 'clock',
    title: 'Manual response is too slow',
    body: 'Locating a responder in a crowd of millions takes tens of minutes. In a cardiac arrest, every minute reduces survival odds by 10%.',
  },
  {
    iconKey: 'bell',
    title: 'Escalation depends on humans',
    body: 'No automated protocol exists to re-escalate unacknowledged emergencies or broadcast missing person alerts to every device inside camp.',
  },
  {
    iconKey: 'list',
    title: 'Infrastructure is invisible',
    body: 'Guest properties operate with no unified inspection registry. Bookings happen through WhatsApp and handwritten lists with no double-booking protection.',
  },
] as const;

export type ProblemIconKey = (typeof LANDING_PROBLEMS)[number]['iconKey'];

export const LANDING_MODULES = [
  {
    iconKey: 'alert',
    title: 'Emergency Dispatch',
    body: 'One-tap emergency report. Server captures GPS, runs PostGIS proximity match, dispatches the nearest available officer within 3 seconds via SignalR WebSocket and FCM push.',
    points: [
      'Medical & security incidents',
      'Auto-dispatch to nearest officer',
      'Automated re-escalation at 2 minutes',
    ],
    learnHref: '#',
  },
  {
    iconKey: 'search',
    title: 'Missing Persons',
    body: 'Geofenced broadcast of missing person alerts with photographs to every device inside camp simultaneously. Sightings reported with GPS coordinates update a live map for security officers.',
    points: [
      'Photo broadcast to all camp users',
      'GPS sighting reporting',
      'Live sightings map for officers',
    ],
    learnHref: '#',
  },
  {
    iconKey: 'car',
    title: 'Smart Parking',
    body: "Worshippers pin their car's GPS location on arrival. Blocking vehicle reports trigger immediate owner notification. No response in 5 minutes escalates automatically to traffic wardens.",
    points: [
      'GPS car pin with photo',
      'Blocking vehicle alerts',
      'Auto-escalation to wardens',
    ],
    learnHref: '#',
  },
  {
    iconKey: 'bus',
    title: 'Transit & Shuttle Routing',
    body: 'Shuttle dispatch via pgRouting over a digitised camp road network. Real-time congestion detection reroutes active journeys automatically. Admin can close road segments instantly.',
    points: [
      'GPS proximity dispatch',
      'Live congestion detection',
      'Dynamic route recalculation',
    ],
    learnHref: '#',
  },
] as const;

export type ModuleIconKey = (typeof LANDING_MODULES)[number]['iconKey'];

export const LANDING_ROLES = [
  {
    iconKey: 'clock',
    role: 'Worshipper',
    desc: 'Report emergencies, find missing persons, pin your car, and book accommodation.',
    href: '/register',
  },
  {
    iconKey: 'bell',
    role: 'Medical Officer',
    desc: 'Receive real-time dispatch alerts, manage incident queue, update response status.',
    href: '/login',
  },
  {
    iconKey: 'shield',
    role: 'Security Officer',
    desc: 'Manage missing person alerts, receive dispatch notifications, coordinate response.',
    href: '/login',
  },
  {
    iconKey: 'bus',
    role: 'Shuttle Driver',
    desc: 'Accept pickup requests, broadcast your location, navigate the camp road network.',
    href: '/login',
  },
] as const;

export type RoleIconKey = (typeof LANDING_ROLES)[number]['iconKey'];

export const LANDING_FOOTER_LINKS = [
  { label: 'Properties', href: '/properties' },
  { label: 'Sign In',    href: '/login' },
  { label: 'Register',   href: '/register' },
] as const;