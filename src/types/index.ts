// Type definitions for the application

export type UserRole = 'admin' | 'normal';

export interface User {
  id: string;
  name: string;
  email: string;
  contact: string;
  role: UserRole;
  password: string;
}

export type PoleStatus = 'Good' | 'Needs Maintenance' | 'Critical' | 'Replaced';

export interface PoleType {
  id: string;
  name: string;
  description: string;
  color: string;
}

export interface Region {
  id: string;
  name: string;
  description: string;
}

export interface Zone {
  id: string;
  name: string;
  description: string;
  regionId: string;
}

export interface Circle {
  id: string;
  name: string;
  description: string;
  regionId: string;
  zoneId: string;
}

export interface Division {
  id: string;
  name: string;
  description: string;
  regionId: string;
  zoneId: string;
  circleId: string;
}

export interface Pole {
  id: string;
  poleId: string;
  poleTypeId: string;
  regionId: string;
  zoneId: string;
  circleId: string;
  divisionId: string;
  status: PoleStatus;
  image?: string;
  description: string;
  latitude: number;
  longitude: number;
  createdAt: string;
}

export interface PoleConnection {
  id: string;
  fromPoleId: string;
  toPoleId: string;
  createdAt: string;
}
