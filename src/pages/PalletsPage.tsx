import { useMemo, useState } from 'react';
import { DataTable, type TableColumn } from '../components/ui/DataTable';
import { FilterBar, type FilterOption } from '../components/ui/FilterBar';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionCard } from '../components/ui/SectionCard';
import { StatusText } from '../components/ui/StatusText';
import { MOCK_PALLETS } from '../data/mockWmsData';
import { PALLET_STATUS_META } from '../styles/theme';
import type { PalletRecord, PalletStatus } from '../types/wms';

type PalletFilter = 'all' | PalletStatus;

const PALLET_COLUMNS: TableColumn<PalletRecord>[] = [
  {
    key: 'id',
    header: 'Pallet ID',
    render: (row) => <span className="font-mono text-xs font-semibold text-slate-900">{row.id}</span>,
  },
  {
    key: 'sku',
    header: 'SKU',
    render: (row) => <span className="font-mono text-xs text-slate-700">{row.sku}</span>,
  },
  {
    key: 'description',
    header: 'Description',
    render: (row) => <span className="text-sm text-slate-800">{row.description}</span>,
  },
  {
    key: 'location',
    header: 'Location',
    render: (row) => (
      <span className="font-mono text-xs text-slate-700">
        {row.locationCode} <span className="text-slate-400">({row.zone})</span>
      </span>
    ),
  },
  {
    key: 'quantity',
    header: 'Units',
    align: 'right',
    render: (row) => <span className="font-mono text-xs tabular-nums">{row.quantity}</span>,
  },
  {
    key: 'weightKg',
    header: 'Weight (kg)',
    align: 'right',
    render: (row) => <span className="font-mono text-xs tabular-nums">{row.weightKg}</span>,
  },
  {
    key: 'status',
    header: 'Status',
    render: (row) => {
      const meta = PALLET_STATUS_META[row.status];
      return <StatusText label={meta.label} tone={meta.tone} />;
    },
  },
  {
    key: 'updatedAt',
    header: 'Updated',
    align: 'right',
    render: (row) => <span className="font-mono text-xs text-slate-500 tabular-nums">{row.updatedAt}</span>,
  },
];

export function PalletsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<PalletFilter>('all');

  const filterOptions: FilterOption<PalletFilter>[] = useMemo(
    () => [
      { value: 'all', label: 'All', count: MOCK_PALLETS.length },
      { value: 'stored', label: 'Stored', count: MOCK_PALLETS.filter((p) => p.status === 'stored').length },
      { value: 'in-transit', label: 'In Transit', count: MOCK_PALLETS.filter((p) => p.status === 'in-transit').length },
      { value: 'staged', label: 'Staged', count: MOCK_PALLETS.filter((p) => p.status === 'staged').length },
      { value: 'hold', label: 'Hold', count: MOCK_PALLETS.filter((p) => p.status === 'hold').length },
    ],
    []
  );

  const filteredPallets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MOCK_PALLETS.filter((pallet) => {
      const matchesStatus = selectedStatus === 'all' || pallet.status === selectedStatus;
      const matchesQuery =
        query.length === 0 ||
        pallet.id.toLowerCase().includes(query) ||
        pallet.sku.toLowerCase().includes(query) ||
        pallet.description.toLowerCase().includes(query) ||
        pallet.locationCode.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [searchQuery, selectedStatus]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pallets"
        description="Placeholder pallet inventory directory. Loading, unloading, and API persistence will be added in subsequent steps."
      />

      <FilterBar
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search pallet ID, SKU, or bay..."
        options={filterOptions}
        selectedOption={selectedStatus}
        onSelectOption={setSelectedStatus}
      />

      <SectionCard
        title="Tracked Pallet Inventory"
        subtitle={`Displaying ${filteredPallets.length} of ${MOCK_PALLETS.length} mock records`}
        noPadding
      >
        <DataTable
          columns={PALLET_COLUMNS}
          data={filteredPallets}
          rowKey={(row) => row.id}
          onResetFilters={() => {
            setSearchQuery('');
            setSelectedStatus('all');
          }}
        />
      </SectionCard>
    </div>
  );
}
