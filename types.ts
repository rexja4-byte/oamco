import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  domain: string;
}

export interface HousekeepingRole {
  title: string;
  description: string;
  image: string;
}

export interface CivilRole {
  title: string;
  description: string;
  image: string;
}

export interface ElectricalRole {
  title: string;
  description: string;
  image: string;
}

export interface SafetyRole {
  title: string;
  description: string;
  image: string;
}

export interface LiftingRole {
  title: string;
  description: string;
  image: string;
}

export interface ScaffoldingRole {
  title: string;
  description: string;
  image: string;
}

export interface StoreRole {
  title: string;
  description: string;
  image: string;
}

export interface FireFightingRole {
  title: string;
  description: string;
  image: string;
}