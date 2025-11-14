export const API_BASE_URL = process.env.BACKEND_URL || 'http://localhost:3000';

export const SOCKET_URL = process.env.SOCKET_IO_URL || 'http://localhost:3001';

export const USER_ROLES = {
  PATIENT: 'patient',
  DOCTOR: 'doctor',
  ADMIN: 'admin',
  PHARMACY: 'pharmacy',
  LAB: 'lab',
} as const;

export const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
} as const;

export const NOTIFICATION_TYPES = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
} as const;

export const COLORS = {
  PRIMARY: '#1A73E8',
  TEAL: '#00897B',
  BACKGROUND: '#F5F8FA',
  SURFACE: '#FFFFFF',
  ERROR: '#E53935',
} as const;

export const SPECIALIZATIONS = [
  'General Medicine',
  'Cardiology',
  'Dermatology',
  'Pediatrics',
  'Orthopedics',
  'Neurology',
  'Psychiatry',
  'Gynecology',
  'Dentistry',
  'Ophthalmology',
] as const;
