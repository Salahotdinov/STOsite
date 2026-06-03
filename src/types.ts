export interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: string;
  description: string;
  popular?: boolean;
}

export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  name: string;
  phone: string;
  email?: string;
  carModel: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  status: BookingStatus;
  adminComment?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  carModel: string;
  rating: number;
  comment: string;
  approved: boolean;
  createdAt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: string;
  imageBefore: string;
  imageAfter: string;
  serviceCost?: number;
  duration?: string;
}

export interface SystemConfig {
  adminEmail: string;
  sendBookingAlerts: boolean;
  sendReviewAlerts: boolean;
}

export interface EmailLog {
  id: string;
  recipient: string;
  subject: string;
  body: string;
  sentAt: string;
}
