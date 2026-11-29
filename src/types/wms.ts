export type NavRoute =
  | 'dashboard'
  | 'warehouse-map'
  | 'pallets'
  | 'shuttle-status'
  | 'users'
  | 'settings';

export type StorageLocationStatus = 'occupied' | 'available' | 'reserved' | 'maintenance';

export type PalletStatus = 'stored' | 'in-transit' | 'staged' | 'hold';

export type ShuttleOperationalState = 'active' | 'idle' | 'charging' | 'maintenance';

export type StaffRole = 'Operations Lead' | 'Warehouse Supervisor' | 'Inventory Specialist' | 'Shuttle Technician';

export type StaffAccountStatus = 'active' | 'off-shift';

export interface NavItem {
  id: NavRoute;
  label: string;
  description: string;
}

export interface StorageLocation {
  id: string;
  code: string;
  zone: string;
  aisle: string;
  level: number;
  bay: number;
  status: StorageLocationStatus;
  palletId: string | null;
  maxWeightKg: number;
  currentWeightKg: number;
}

export interface ZoneSummary {
  zoneId: string;
  name: string;
  temperatureClass: string;
  totalBays: number;
  occupiedBays: number;
  reservedBays: number;
  maintenanceBays: number;
}

export interface PalletRecord {
  id: string;
  sku: string;
  description: string;
  locationCode: string;
  zone: string;
  weightKg: number;
  quantity: number;
  status: PalletStatus;
  updatedAt: string;
}

export interface ShuttleUnit {
  id: string;
  name: string;
  aisleAssignment: string;
  currentLocation: string;
  state: ShuttleOperationalState;
  batteryPercent: number;
  carryingPalletId: string | null;
  cyclesToday: number;
  lastDiagnostic: string;
}

export interface StaffMember {
  id: string;
  fullName: string;
  employeeCode: string;
  email: string;
  role: StaffRole;
  assignedZone: string;
  shift: string;
  status: StaffAccountStatus;
}

export interface MovementEvent {
  id: string;
  timestamp: string;
  palletId: string;
  sku: string;
  fromLocation: string;
  toLocation: string;
  shuttleId: string;
  eventType: 'Putaway' | 'Relocation' | 'Dispatch Staging';
}

export interface FacilitySettings {
  facilityName: string;
  facilityCode: string;
  timezone: string;
  occupancyAlertThreshold: number;
  defaultBayMaxWeightKg: number;
  autoAssignChargingThreshold: number;
  weightUnit: 'kg' | 'lbs';
}
