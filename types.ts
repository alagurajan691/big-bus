
// FIX: Removed circular import from './types' which was causing conflicts.
export enum Role {
  STUDENT = 'Student',
  STAFF = 'Staff',
  DRIVER = 'Driver',
  ADMIN = 'Admin',
}

export enum NotificationType {
  FEE = 'FEE',
  DELAY = 'DELAY',
  ANNOUNCEMENT = 'ANNOUNCEMENT',
  EMERGENCY = 'EMERGENCY',
}

export interface Location {
  lat: number;
  lng: number;
}

export interface Timetable {
  pickup: string;
  drop: string;
}

export interface Stop {
  name: string;
  location: Location;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password?: string; // Mock password
  role: Role;
  busId: number | null;
  // Student/Staff specific
  feePaid?: boolean;
  studentId?: string;
  // Driver specific
  contact?: string;
  license?: string;
  accidentHistory?: string[];
}

export interface Bus {
  id: number;
  busNo: string;
  vehicleNo: string;
  driverId: number | null;
  routeInfo: string;
  accidentHistory: string[];
  location: Location;
  route: Location[];
  currentRouteIndex: number;
  timetable: Timetable;
  stops: Stop[];
  condition: 'Good' | 'Under Maintenance';
}

export interface Feedback {
  id: number;
  userId: number;
  rating: number;
  comment: string;
  date: string;
}

export interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  date: string;
  recipient: 'ALL' | 'STUDENTS' | number; // 'ALL', 'STUDENTS', or busId
}