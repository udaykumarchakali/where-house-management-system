import type {
  PalletStatus,
  ShuttleOperationalState,
  StaffAccountStatus,
  StorageLocationStatus,
} from '../types/wms';

export type SemanticTone = 'nominal' | 'info' | 'warning' | 'danger' | 'neutral';

export interface StatusPresentation {
  label: string;
  tone: SemanticTone;
}

export const TONE_TEXT_CLASS: Record<SemanticTone, string> = {
  nominal: 'text-emerald-700',
  info: 'text-blue-700',
  warning: 'text-amber-700',
  danger: 'text-red-700',
  neutral: 'text-slate-600',
};

export const TONE_INDICATOR_CLASS: Record<SemanticTone, string> = {
  nominal: 'bg-emerald-600',
  info: 'bg-blue-600',
  warning: 'bg-amber-600',
  danger: 'bg-red-600',
  neutral: 'bg-slate-400',
};

export const STORAGE_STATUS_META: Record<StorageLocationStatus, StatusPresentation> = {
  occupied: { label: 'Occupied', tone: 'info' },
  available: { label: 'Available', tone: 'nominal' },
  reserved: { label: 'Reserved', tone: 'warning' },
  maintenance: { label: 'Maintenance', tone: 'danger' },
};

export const PALLET_STATUS_META: Record<PalletStatus, StatusPresentation> = {
  stored: { label: 'Stored', tone: 'nominal' },
  'in-transit': { label: 'In Transit', tone: 'info' },
  staged: { label: 'Staged', tone: 'warning' },
  hold: { label: 'Hold', tone: 'danger' },
};

export const SHUTTLE_STATE_META: Record<ShuttleOperationalState, StatusPresentation> = {
  active: { label: 'Active', tone: 'nominal' },
  idle: { label: 'Idle', tone: 'neutral' },
  charging: { label: 'Charging', tone: 'warning' },
  maintenance: { label: 'Maintenance', tone: 'danger' },
};

export const STAFF_STATUS_META: Record<StaffAccountStatus, StatusPresentation> = {
  active: { label: 'On Shift', tone: 'nominal' },
  'off-shift': { label: 'Off Shift', tone: 'neutral' },
};
