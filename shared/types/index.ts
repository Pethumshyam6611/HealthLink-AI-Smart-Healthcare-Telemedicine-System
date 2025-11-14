export type UserRole = 'patient' | 'doctor' | 'admin' | 'pharmacy' | 'lab';

export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export type AppointmentType = 'in_person' | 'video';

export type ConsultationStatus = 'scheduled' | 'ongoing' | 'completed' | 'cancelled';

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  dateOfBirth?: Date;
  gender?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: Date;
  time: string;
  type: AppointmentType;
  status: AppointmentStatus;
  reason?: string;
  notes?: string;
}

export interface HealthRecord {
  id: string;
  patientId: string;
  type: string;
  title: string;
  description?: string;
  fileUrl?: string;
  fileType?: string;
  date: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}
