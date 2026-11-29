import { ArrowRight, Boxes, Cpu, Grid3X3, Percent } from 'lucide-react';
import { DataTable, type TableColumn } from '../components/ui/DataTable';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionCard } from '../components/ui/SectionCard';
import { StatCard } from '../components/ui/StatCard';
import { StatusText } from '../components/ui/StatusText';
import {
  MOCK_MOVEMENTS,
  MOCK_SHUTTLES,
  ZONE_SUMMARIES,
} from '../data/mockWmsData';
import { SHUTTLE_STATE_META } from '../styles/theme';
import type { MovementEvent, NavRoute } from '../types/wms';

interface DashboardPageProps {
  onNavigate: (route: NavRoute) => void;
}

const MOVEMENT_COLUMNS: TableColumn<MovementEvent>[] = [
  {
    key: 'timestamp',
    header: 'Time',
    render: (row) => <span className="font-mono text-xs text-slate-500 tabular-nums">{row.timestamp}</span>,
  },
  {
    key: 'palletId',
    header: 'Pallet ID',
    render: (row) => <span className="font-mono text-xs font-medium text-slate-900">{row.palletId}</span>,
  },
  {
    key: 'sku',
    header: 'SKU',
    render: (row) => <span className="font-mono text-xs text-slate-600">{row.sku}</span>,
  },
  {
    key: 'eventType',
    header: 'Movement Type',
    render: (row) => <span className="text-sm text-slate-700">{row.eventType}</span>,
  },
  {
    key: 'route',
    header: 'Origin -> Destination',
    render: (row) => (
      <span className="font-mono text-xs text-slate-700">
        {row.fromLocation} <span className="text-slate-400">-&gt;</span> {row.toLocation}
      </span>
    ),
  },
  {
    key: 'shuttleId',
    header: 'Shuttle',
    align: 'right',
    render: (row) => <span className="font-mono text-xs text-slate-700">{row.shuttleId}</span>,
  },
];

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const totalBays = ZONE_SUMMARIES.reduce((sum, z) => sum + z.totalBays, 0);
  const occupiedBays = ZONE_SUMMARIES.reduce((sum, z) => sum + z.occupiedBays, 0);
  const reservedBays = ZONE_SUMMARIES.reduce((sum, z) => sum + z.reservedBays, 0);
  const occupancyPct = ((occupiedBays / totalBays) * 100).toFixed(1);

  const activeShuttles = MOCK_SHUTTLES.filter((s) => s.state === 'active').length;
  const chargingShuttles = MOCK_SHUTTLES.filter((s) => s.state === 'charging').length;
  const maintenanceShuttles = MOCK_SHUTTLES.filter((s) => s.state === 'maintenance').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Warehouse Operations Overview"
        description="Consolidated snapshot of storage capacity, pallet activity, and automated shuttle availability."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Storage Bays"
          value={totalBays}
          detail={`${ZONE_SUMMARIES.length} active storage zones`}
          icon={<Grid3X3 className="w-4 h-4" aria-hidden="true" />}
        />
        <StatCard
          label="Warehouse Occupancy"
          value={`${occupancyPct}%`}
          detail={`${occupiedBays} occupied · ${reservedBays} reserved`}
          icon={<Percent className="w-4 h-4" aria-hidden="true" />}
        />
        <StatCard
          label="Active Pallets"
          value={occupiedBays}
          detail={`${totalBays - occupiedBays - reservedBays} available bays remaining`}
          icon={<Boxes className="w-4 h-4" aria-hidden="true" />}
        />
        <StatCard
          label="Active Shuttles"
          value={`${activeShuttles} / ${MOCK_SHUTTLES.length}`}
          detail={`${chargingShuttles} charging · ${maintenanceShuttles} maintenance`}
          icon={<Cpu className="w-4 h-4" aria-hidden="true" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <SectionCard
            title="Storage Occupancy by Zone"
            subtitle="Rack utilization across ambient, bulk, controlled, and staging zones"
            headerAction={
              <button
                type="button"
                onClick={() => onNavigate('warehouse-map')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
              >
                <span>Inspect Map</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            }
            noPadding
          >
            <div className="divide-y divide-slate-200">
              {ZONE_SUMMARIES.map((zone) => {
                const pct = Math.round((zone.occupiedBays / zone.totalBays) * 100);
                const available =
                  zone.totalBays - zone.occupiedBays - zone.reservedBays - zone.maintenanceBays;
                return (
                  <div key={zone.zoneId} className="px-5 py-4 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="text-sm font-semibold text-slate-900">{zone.zoneId}</span>
                        <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                        <span className="text-sm text-slate-600">{zone.name}</span>
                      </div>
                      <div className="text-xs font-mono text-slate-700 tabular-nums">
                        {zone.occupiedBays}/{zone.totalBays} bays ({pct}%)
                      </div>
                    </div>

                    <div className="w-full h-2 bg-slate-100 rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-sm"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 tabular-nums">
                      <span>{zone.temperatureClass}</span>
                      <span aria-hidden="true">·</span>
                      <span>{available} available</span>
                      <span aria-hidden="true">·</span>
                      <span>{zone.reservedBays} reserved</span>
                      {zone.maintenanceBays > 0 ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-amber-700">{zone.maintenanceBays} maintenance</span>
                        </>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>

        <div className="lg:col-span-5">
          <SectionCard
            title="Shuttle Fleet Snapshot"
            subtitle="Current AS/RS shuttle states and battery reserves"
            headerAction={
              <button
                type="button"
                onClick={() => onNavigate('shuttle-status')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
              >
                <span>Fleet Details</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            }
            noPadding
          >
            <div className="divide-y divide-slate-200">
              {MOCK_SHUTTLES.map((shuttle) => {
                const statusMeta = SHUTTLE_STATE_META[shuttle.state];
                return (
                  <div
                    key={shuttle.id}
                    className="px-5 py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-slate-900">
                          {shuttle.id}
                        </span>
                        <span className="text-sm text-slate-700 truncate">{shuttle.aisleAssignment}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 font-mono truncate">
                        {shuttle.currentLocation}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono text-xs text-slate-600 tabular-nums">
                        {shuttle.batteryPercent}%
                      </span>
                      <StatusText label={statusMeta.label} tone={statusMeta.tone} />
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>
      </div>

      <SectionCard
        title="Recent Pallet Movements"
        subtitle="Sample log of recent putaway, relocation, and staging transfers"
        headerAction={
          <button
            type="button"
            onClick={() => onNavigate('pallets')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
          >
            <span>All Pallets</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        }
        noPadding
      >
        <DataTable
          columns={MOVEMENT_COLUMNS}
          data={MOCK_MOVEMENTS}
          rowKey={(row) => row.id}
        />
      </SectionCard>
    </div>
  );
}
