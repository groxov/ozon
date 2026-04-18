export type RequestStatus = 'new' | 'in_progress' | 'waiting_parts' | 'completed' | 'cancelled';
export type Priority = 'low' | 'medium' | 'high';
export type UserType = 'admin' | 'user';
export type PageType = 
  | 'landing' 
  | 'login' 
  | 'dashboard' 
  | 'requests' 
  | 'new-request' 
  | 'clients' 
  | 'employees' 
  | 'reports' 
  | 'settings' 
  | 'inventory' 
  | 'calendar' 
  | 'finance' 
  | 'public-request' 
  | 'about-company';

export interface RepairRequest {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  deviceType: string;
  deviceModel: string;
  serialNumber: string;
  problem: string;
  status: RequestStatus;
  priority: Priority;
  createdAt: Date;
  assignedTo?: string;
  estimatedCost?: number;
  notes?: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  address?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  specialization: string;
  phone: string;
  email?: string;
  status: 'active' | 'inactive';
  completedRepairs: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export interface ApiRequestItem {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  deviceType: string;
  deviceModel: string;
  serialNumber?: string;
  description: string;
  status: RequestStatus;
  priority: Priority;
  assignedTo?: string;
  estimatedCost?: number;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}


