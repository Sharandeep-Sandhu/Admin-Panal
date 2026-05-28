// Mock data for the application
import { User, PoleType, Region, Zone, Circle, Division, Pole, PoleConnection } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@mahavitaran.com',
    contact: '9876543210',
    role: 'admin',
    password: 'admin123'
  },
  {
    id: '2',
    name: 'Normal User',
    email: 'user@mahavitaran.com',
    contact: '9876543211',
    role: 'normal',
    password: 'user123'
  },
  {
    id: '3',
    name: 'Rajesh Kumar',
    email: 'rajesh@mahavitaran.com',
    contact: '9876543212',
    role: 'normal',
    password: 'user123'
  }
];

export const mockPoleTypes: PoleType[] = [
  { id: '1', name: 'Concrete Pole', description: 'Standard concrete electric pole', color: '#3b82f6' },
  { id: '2', name: 'Steel Pole', description: 'High-strength steel pole', color: '#ef4444' },
  { id: '3', name: 'Wooden Pole', description: 'Traditional wooden pole', color: '#f59e0b' },
  { id: '4', name: 'Composite Pole', description: 'Modern composite material pole', color: '#10b981' },
  { id: '5', name: 'Lattice Tower', description: 'High voltage transmission tower', color: '#8b5cf6' }
];

export const mockRegions: Region[] = [
  { id: '1', name: 'Mumbai Region', description: 'Mumbai metropolitan area' },
  { id: '2', name: 'Pune Region', description: 'Pune and surrounding areas' },
  { id: '3', name: 'Nagpur Region', description: 'Nagpur and central Maharashtra' },
  { id: '4', name: 'Aurangabad Region', description: 'Aurangabad and Marathwada' }
];

export const mockZones: Zone[] = [
  { id: '1', name: 'Mumbai City Zone', description: 'Mumbai city area', regionId: '1' },
  { id: '2', name: 'Mumbai Suburban Zone', description: 'Mumbai suburban area', regionId: '1' },
  { id: '3', name: 'Pune City Zone', description: 'Pune city area', regionId: '2' },
  { id: '4', name: 'Pune Rural Zone', description: 'Pune rural area', regionId: '2' },
  { id: '5', name: 'Nagpur Urban Zone', description: 'Nagpur urban area', regionId: '3' },
  { id: '6', name: 'Aurangabad Zone', description: 'Aurangabad area', regionId: '4' }
];

export const mockCircles: Circle[] = [
  { id: '1', name: 'Andheri Circle', description: 'Andheri area', regionId: '1', zoneId: '2' },
  { id: '2', name: 'Borivali Circle', description: 'Borivali area', regionId: '1', zoneId: '2' },
  { id: '3', name: 'Dadar Circle', description: 'Dadar area', regionId: '1', zoneId: '1' },
  { id: '4', name: 'Shivajinagar Circle', description: 'Shivajinagar area', regionId: '2', zoneId: '3' },
  { id: '5', name: 'Kothrud Circle', description: 'Kothrud area', regionId: '2', zoneId: '3' },
  { id: '6', name: 'Sitabuldi Circle', description: 'Sitabuldi area', regionId: '3', zoneId: '5' }
];

export const mockDivisions: Division[] = [
  { id: '1', name: 'Andheri East Division', description: 'Andheri East', regionId: '1', zoneId: '2', circleId: '1' },
  { id: '2', name: 'Andheri West Division', description: 'Andheri West', regionId: '1', zoneId: '2', circleId: '1' },
  { id: '3', name: 'Borivali East Division', description: 'Borivali East', regionId: '1', zoneId: '2', circleId: '2' },
  { id: '4', name: 'Dadar Division', description: 'Dadar area', regionId: '1', zoneId: '1', circleId: '3' },
  { id: '5', name: 'Shivajinagar Division', description: 'Shivajinagar', regionId: '2', zoneId: '3', circleId: '4' },
  { id: '6', name: 'Kothrud Division', description: 'Kothrud', regionId: '2', zoneId: '3', circleId: '5' }
];

export const mockPoles: Pole[] = [
  {
    id: '1',
    poleId: 'MUM-AND-001',
    poleTypeId: '1',
    regionId: '1',
    zoneId: '2',
    circleId: '1',
    divisionId: '1',
    status: 'Good',
    description: 'Main junction pole',
    latitude: 19.1136,
    longitude: 72.8697,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    poleId: 'MUM-AND-002',
    poleTypeId: '1',
    regionId: '1',
    zoneId: '2',
    circleId: '1',
    divisionId: '1',
    status: 'Good',
    description: 'Secondary distribution pole',
    latitude: 19.1146,
    longitude: 72.8707,
    createdAt: '2024-01-15'
  },
  {
    id: '3',
    poleId: 'MUM-AND-003',
    poleTypeId: '2',
    regionId: '1',
    zoneId: '2',
    circleId: '1',
    divisionId: '1',
    status: 'Needs Maintenance',
    description: 'Corner pole near market',
    latitude: 19.1156,
    longitude: 72.8717,
    createdAt: '2024-01-16'
  },
  {
    id: '4',
    poleId: 'MUM-BOR-001',
    poleTypeId: '1',
    regionId: '1',
    zoneId: '2',
    circleId: '2',
    divisionId: '3',
    status: 'Good',
    description: 'Main road pole',
    latitude: 19.2304,
    longitude: 72.8565,
    createdAt: '2024-01-17'
  },
  {
    id: '5',
    poleId: 'MUM-DAD-001',
    poleTypeId: '3',
    regionId: '1',
    zoneId: '1',
    circleId: '3',
    divisionId: '4',
    status: 'Critical',
    description: 'Old wooden pole requiring replacement',
    latitude: 19.0176,
    longitude: 72.8481,
    createdAt: '2024-01-18'
  },
  {
    id: '6',
    poleId: 'PUN-SHI-001',
    poleTypeId: '1',
    regionId: '2',
    zoneId: '3',
    circleId: '4',
    divisionId: '5',
    status: 'Good',
    description: 'Commercial area pole',
    latitude: 18.5304,
    longitude: 73.8467,
    createdAt: '2024-01-19'
  },
  {
    id: '7',
    poleId: 'PUN-SHI-002',
    poleTypeId: '4',
    regionId: '2',
    zoneId: '3',
    circleId: '4',
    divisionId: '5',
    status: 'Good',
    description: 'New composite pole',
    latitude: 18.5314,
    longitude: 73.8477,
    createdAt: '2024-01-20'
  },
  {
    id: '8',
    poleId: 'PUN-KOT-001',
    poleTypeId: '1',
    regionId: '2',
    zoneId: '3',
    circleId: '5',
    divisionId: '6',
    status: 'Replaced',
    description: 'Recently replaced pole',
    latitude: 18.5074,
    longitude: 73.8077,
    createdAt: '2024-01-21'
  },
  {
    id: '9',
    poleId: 'MUM-AND-004',
    poleTypeId: '5',
    regionId: '1',
    zoneId: '2',
    circleId: '1',
    divisionId: '1',
    status: 'Good',
    description: 'High voltage transmission tower',
    latitude: 19.1166,
    longitude: 72.8727,
    createdAt: '2024-01-22'
  },
  {
    id: '10',
    poleId: 'MUM-AND-005',
    poleTypeId: '2',
    regionId: '1',
    zoneId: '2',
    circleId: '1',
    divisionId: '2',
    status: 'Needs Maintenance',
    description: 'Rusted steel pole',
    latitude: 19.1106,
    longitude: 72.8667,
    createdAt: '2024-01-23'
  }
];

export const mockPoleConnections: PoleConnection[] = [
  { id: '1', fromPoleId: '1', toPoleId: '2', createdAt: '2024-01-15' },
  { id: '2', fromPoleId: '2', toPoleId: '3', createdAt: '2024-01-16' },
  { id: '3', fromPoleId: '3', toPoleId: '9', createdAt: '2024-01-22' },
  { id: '4', fromPoleId: '6', toPoleId: '7', createdAt: '2024-01-20' }
];
