import { useMemo, useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionCard } from '../components/ui/SectionCard';
import { StatusText } from '../components/ui/StatusText';
import { MOCK_STORAGE_LOCATIONS } from '../data/mockWmsData';
import { STORAGE_STATUS_META } from '../styles/theme';
import type { StorageLocation, StorageLocationStatus } from '../types/wms';

type ZoneFilter = 'All' | 'Zone A' | 'Zone B' | 'Zone C' | 'Zone D';

const ZONE_OPTIONS: ZoneFilter[] = ['All', 'Zone A', 'Zone B', 'Zone C', 'Zone D'];

const BAY_SURFACE_CLASS: Record<StorageLocationStatus, string> = {
  occupied: 'bg-blue-50 border-blue-200 text-blue-900 hover:border-blue-400',
  available: 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:border-emerald-400',
  reserved: 'bg-amber-50 border-amber-200 text-amber-900 hover:border-amber-400',
  maintenance: 'bg-red-50 border-red-200 text-red-900 hover:border-red-400',
};

export function WarehouseMapPage() {
  const [selectedZone, setSelectedZone] = useState<ZoneFilter>('All');
  const [selectedBayId, setSelectedBayId] = useState<string>(MOCK_STORAGE_LOCATIONS[0].id);

  const visibleLocations = useMemo(() => {
    if (selectedZone === 'All') {
      return MOCK_STORAGE_LOCATIONS;
    }
    return MOCK_STORAGE_LOCATIONS.filter((loc) => loc.zone === selectedZone);
  }, [selectedZone]);

  const selectedBay: StorageLocation | undefined =
    MOCK_STORAGE_LOCATIONS.find((loc) => loc.id === selectedBayId) ?? visibleLocations[0];

  const counts = useMemo(() => {
    return visibleLocations.reduce(
      (acc, loc) => {
        acc[loc.status] += 1;
        return acc;
      },
      { occupied: 0, available: 0, reserved: 0, maintenance: 0 }
    );
  }, [visibleLocations]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Warehouse Map"
        description="Placeholder layout for storage bay inspection across aisles and rack levels. Live bay assignment connects in a later step."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter storage bays by zone"
          className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-md overflow-x-auto"
        >
          {ZONE_OPTIONS.map((zone) => {
            const isActive = zone === selectedZone;
            return (
              <button
                key={zone}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedZone(zone)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {zone === 'All' ? 'All Zones' : zone}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-blue-600" aria-hidden="true" />
            Occupied ({counts.occupied})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600" aria-hidden="true" />
            Available ({counts.available})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-amber-500" aria-hidden="true" />
            Reserved ({counts.reserved})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-red-600" aria-hidden="true" />
            Maintenance ({counts.maintenance})
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <SectionCard
            title="Storage Bay Matrix"
            subtitle={`Showing ${visibleLocations.length} sample rack positions`}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-2.5">
              {visibleLocations.map((bay) => {
                const isSelected = selectedBay?.id === bay.id;
                return (
                  <button
                    key={bay.id}
                    type="button"
                    onClick={() => setSelectedBayId(bay.id)}
                    className={`p-3 rounded-md border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      BAY_SURFACE_CLASS[bay.status]
                    } ${isSelected ? 'ring-2 ring-slate-900 ring-offset-1' : ''}`}
                  >
                    <div className="font-mono text-xs font-semibold">{bay.code}</div>
                    <div className="mt-1 text-xs opacity-80 truncate">
                      {bay.palletId ? bay.palletId : STORAGE_STATUS_META[bay.status].label}
                    </div>
                  </button>
                );
              })}
            </div>
          </SectionCard>
        </div>

        <div className="lg:col-span-4">
          <SectionCard
            title="Selected Location Details"
            subtitle="Read-only storage bay preview"
          >
            {selectedBay ? (
              <dl className="divide-y divide-slate-200 text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Location Code</dt>
                  <dd className="font-mono font-semibold text-slate-900">{selectedBay.code}</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Status</dt>
                  <dd>
                    <StatusText
                      label={STORAGE_STATUS_META[selectedBay.status].label}
                      tone={STORAGE_STATUS_META[selectedBay.status].tone}
                    />
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Zone / Aisle</dt>
                  <dd className="text-slate-900">
                    {selectedBay.zone} · {selectedBay.aisle}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Rack Position</dt>
                  <dd className="font-mono text-slate-900 tabular-nums">
                    Level {selectedBay.level} · Bay {selectedBay.bay}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Assigned Pallet</dt>
                  <dd className="font-mono text-slate-900">
                    {selectedBay.palletId ?? 'None'}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Load / Max Weight</dt>
                  <dd className="font-mono text-slate-900 tabular-nums">
                    {selectedBay.currentWeightKg} / {selectedBay.maxWeightKg} kg
                  </dd>
                </div>
              </dl>
            ) : null}
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
