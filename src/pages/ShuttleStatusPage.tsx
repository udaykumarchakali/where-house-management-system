import { useMemo, useState } from 'react';
import { DataTable, type TableColumn } from '../components/ui/DataTable';
import { FilterBar, type FilterOption } from '../components/ui/FilterBar';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionCard } from '../components/ui/SectionCard';
import { StatusText } from '../components/ui/StatusText';
import { MOCK_SHUTTLES } from '../data/mockWmsData';
import { SHUTTLE_STATE_META } from '../styles/theme';
import type { ShuttleOperationalState, ShuttleUnit } from '../types/wms';

type ShuttleFilter = 'all' | ShuttleOperationalState;

const SHUTTLE_COLUMNS: TableColumn<ShuttleUnit>[] = [
  {
    key: 'id',
    header: 'Shuttle ID',
    render: (row) => <span className="font-mono text-xs font-semibold text-slate-900">{row.id}</span>,
  },
  {
    key: 'name',
    header: 'Unit Name',
    render: (row) => <span className="text-sm font-medium text-slate-800">{row.name}</span>,
  },
  {
    key: 'aisle',
    header: 'Assigned Aisle',
    render: (row) => <span className="text-sm text-slate-700">{row.aisleAssignment}</span>,
  },
  {
    key: 'location',
    header: 'Current Position',
    render: (row) => <span className="font-mono text-xs text-slate-700">{row.currentLocation}</span>,
  },
  {
    key: 'carrying',
    header: 'Carrying Pallet',
    render: (row) => (
      <span className="font-mono text-xs text-slate-600">
        {row.carryingPalletId ?? 'Empty'}
      </span>
    ),
  },
  {
    key: 'battery',
    header: 'Battery',
    align: 'right',
    render: (row) => (
      <div className="inline-flex items-center gap-2 justify-end">
        <div className="w-16 h-1.5 bg-slate-100 rounded-sm overflow-hidden">
          <div
            className={`h-full rounded-sm ${
              row.batteryPercent <= 30 ? 'bg-amber-500' : 'bg-emerald-600'
            }`}
            style={{ width: `${row.batteryPercent}%` }}
          />
        </div>
        <span className="font-mono text-xs text-slate-700 tabular-nums w-9 text-right">
          {row.batteryPercent}%
        </span>
      </div>
    ),
  },
  {
    key: 'cyclesToday',
    header: 'Cycles',
    align: 'right',
    render: (row) => <span className="font-mono text-xs text-slate-700 tabular-nums">{row.cyclesToday}</span>,
  },
  {
    key: 'state',
    header: 'State',
    render: (row) => {
      const meta = SHUTTLE_STATE_META[row.state];
      return <StatusText label={meta.label} tone={meta.tone} />;
    },
  },
];

export function ShuttleStatusPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState<ShuttleFilter>('all');

  const filterOptions: FilterOption<ShuttleFilter>[] = useMemo(
    () => [
      { value: 'all', label: 'All', count: MOCK_SHUTTLES.length },
      { value: 'active', label: 'Active', count: MOCK_SHUTTLES.filter((s) => s.state === 'active').length },
      { value: 'idle', label: 'Idle', count: MOCK_SHUTTLES.filter((s) => s.state === 'idle').length },
      { value: 'charging', label: 'Charging', count: MOCK_SHUTTLES.filter((s) => s.state === 'charging').length },
      { value: 'maintenance', label: 'Maintenance', count: MOCK_SHUTTLES.filter((s) => s.state === 'maintenance').length },
    ],
    []
  );

  const filteredShuttles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MOCK_SHUTTLES.filter((shuttle) => {
      const matchesState = selectedState === 'all' || shuttle.state === selectedState;
      const matchesQuery =
        query.length === 0 ||
        shuttle.id.toLowerCase().includes(query) ||
        shuttle.name.toLowerCase().includes(query) ||
        shuttle.aisleAssignment.toLowerCase().includes(query) ||
        shuttle.currentLocation.toLowerCase().includes(query);
      return matchesState && matchesQuery;
    });
  }, [searchQuery, selectedState]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Shuttle Status"
        description="Placeholder view for AS/RS shuttle fleet health, battery levels, and current aisle coordinates."
      />

      <FilterBar
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search shuttle ID, name, or aisle..."
        options={filterOptions}
        selectedOption={selectedState}
        onSelectOption={setSelectedState}
      />

      <SectionCard
        title="AS/RS Shuttle Fleet"
        subtitle={`Showing ${filteredShuttles.length} of ${MOCK_SHUTTLES.length} mock shuttle units`}
        noPadding
      >
        <DataTable
          columns={SHUTTLE_COLUMNS}
          data={filteredShuttles}
          rowKey={(row) => row.id}
          onResetFilters={() => {
            setSearchQuery('');
            setSelectedState('all');
          }}
        />
      </SectionCard>
    </div>
  );
}
