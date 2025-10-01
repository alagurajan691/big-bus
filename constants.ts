import { Role, User, Bus, Feedback, Location, Notification, NotificationType } from './types';

const ROUTE_1: Location[] = [
  { lat: 12.9716, lng: 77.5946 }, { lat: 12.9730, lng: 77.6000 }, { lat: 12.9750, lng: 77.6050 }, 
  { lat: 12.9780, lng: 77.6100 }, { lat: 12.9800, lng: 77.6150 }, { lat: 12.9820, lng: 77.6200 },
  { lat: 12.9850, lng: 77.6250 }, { lat: 12.9830, lng: 77.6300 }, { lat: 12.9800, lng: 77.6350 },
  { lat: 12.9770, lng: 77.6400 }, { lat: 12.9740, lng: 77.6450 }, { lat: 12.9716, lng: 77.5946 },
];

const ROUTE_1_STOPS = [
  { name: 'City Center', location: { lat: 12.9716, lng: 77.5946 } },
  { name: 'Main Street', location: { lat: 12.9780, lng: 77.6100 } },
  { name: 'Parkside', location: { lat: 12.9850, lng: 77.6250 } },
  { name: 'East End', location: { lat: 12.9770, lng: 77.6400 } },
];

const ROUTE_2: Location[] = [
  { lat: 13.0827, lng: 80.2707 }, { lat: 13.0800, lng: 80.2750 }, { lat: 13.0780, lng: 80.2800 },
  { lat: 13.0750, lng: 80.2850 }, { lat: 13.0720, lng: 80.2900 }, { lat: 13.0700, lng: 80.2850 },
  { lat: 13.0730, lng: 80.2800 }, { lat: 13.0760, lng: 80.2750 }, { lat: 13.0827, lng: 80.2707 },
];

const ROUTE_2_STOPS = [
    { name: 'North Suburbs', location: { lat: 13.0827, lng: 80.2707 } },
    { name: 'River View', location: { lat: 13.0750, lng: 80.2850 } },
    { name: 'Tech Park', location: { lat: 13.0720, lng: 80.2900 } },
];

export const MOCK_USERS: User[] = [
  { id: 1, name: 'Admin User', email: 'admin@bigbus.com', password: 'password', role: Role.ADMIN, busId: null },
  { id: 2, name: 'John Doe', email: 'john.d@bigbus.com', password: 'password', role: Role.STUDENT, busId: 1, feePaid: true, studentId: 'S12345' },
  { id: 3, name: 'Jane Smith', email: 'jane.s@bigbus.com', password: 'password', role: Role.STAFF, busId: 1, feePaid: true },
  { id: 4, name: 'Mike Johnson', email: 'mike.j@bigbus.com', password: 'password', role: Role.DRIVER, busId: 1, contact: '987-654-3210', license: 'DL123456', accidentHistory: ['Minor scratch in 2022'] },
  { id: 5, name: 'Emily Davis', email: 'emily.d@bigbus.com', password: 'password', role: Role.STUDENT, busId: 2, feePaid: false, studentId: 'S67890' },
  { id: 6, name: 'David Wilson', email: 'david.w@bigbus.com', password: 'password', role: Role.DRIVER, busId: 2, contact: '876-543-2109', license: 'DL654321', accidentHistory: [] },
];

export const MOCK_BUSES: Bus[] = [
  { 
    id: 1, busNo: 'B-101', vehicleNo: 'KA-01-AB-1234', driverId: 4, 
    routeInfo: 'Campus to City Center', 
    accidentHistory: ['Replaced side mirror in 2023'],
    location: ROUTE_1[0],
    route: ROUTE_1,
    currentRouteIndex: 0,
    timetable: { pickup: '08:00 AM', drop: '05:00 PM' },
    stops: ROUTE_1_STOPS,
    condition: 'Good',
  },
  { 
    id: 2, busNo: 'B-202', vehicleNo: 'TN-02-CD-5678', driverId: 6, 
    routeInfo: 'Campus to North Suburbs', 
    accidentHistory: [],
    location: ROUTE_2[0],
    route: ROUTE_2,
    currentRouteIndex: 0,
    timetable: { pickup: '08:30 AM', drop: '05:30 PM' },
    stops: ROUTE_2_STOPS,
    condition: 'Under Maintenance',
  },
];

export const MOCK_FEEDBACK: Feedback[] = [
    { id: 1, userId: 2, rating: 4, comment: 'The bus is usually on time. Good service!', date: '2023-10-15' },
    { id: 2, userId: 5, rating: 3, comment: 'Sometimes the A/C is not working properly.', date: '2023-10-16' },
    { id: 3, userId: 3, rating: 5, comment: 'Driver is very professional.', date: '2023-10-17' },
    { id: 4, userId: 2, rating: 2, comment: 'Bus was late today.', date: '2023-10-18' },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
    { id: 1, type: NotificationType.FEE, title: 'Fee Reminder', message: 'Your bus fee for the next semester is due soon.', date: '2023-10-20', recipient: 'STUDENTS' },
    { id: 2, type: NotificationType.ANNOUNCEMENT, title: 'Holiday Schedule', message: 'Buses will run on a reduced holiday schedule next Monday.', date: '2023-10-19', recipient: 'ALL' },
    { id: 3, type: NotificationType.DELAY, title: 'Bus B-202 Delay', message: 'Bus B-202 is running 15 minutes late due to maintenance.', date: '2023-10-18', recipient: 2 },
];