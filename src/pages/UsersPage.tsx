import { useMemo, useState } from 'react';
import { DataTable, type TableColumn } from '../components/ui/DataTable';
import { FilterBar, type FilterOption } from '../components/ui/FilterBar';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionCard } from '../components/ui/SectionCard';
import { StatusText } from '../components/ui/StatusText';
import { MOCK_STAFF } from '../data/mockWmsData';
import { STAFF_STATUS_META } from '../styles/theme';
import type { StaffAccountStatus, StaffMember } from '../types/wms';

type StaffFilter = 'all' | StaffAccountStatus;

const STAFF_COLUMNS: TableColumn<StaffMember>[] = [
  {
    key: 'employeeCode',
    header: 'Employee ID',
    render: (row) => <span className="font-mono text-xs font-semibold text-slate-900">{row.employeeCode}</span>,
  },
  {
    key: 'fullName',
    header: 'Name',
    render: (row) => <span className="text-sm font-medium text-slate-900">{row.fullName}</span>,
  },
  {
    key: 'email',
    header: 'Email',
    render: (row) => <span className="text-xs text-slate-600">{row.email}</span>,
  },
  {
    key: 'role',
    header: 'Role',
    render: (row) => <span className="text-sm text-slate-700">{row.role}</span>,
  },
  {
    key: 'assignedZone',
    header: 'Assigned Zone',
    render: (row) => <span className="text-sm text-slate-700">{row.assignedZone}</span>,
  },
  {
    key: 'shift',
    header: 'Shift Schedule',
    render: (row) => <span className="text-xs text-slate-600 tabular-nums">{row.shift}</span>,
  },
  {
    key: 'status',
    header: 'Shift Status',
    render: (row) => {
      const meta = STAFF_STATUS_META[row.status];
      return <StatusText label={meta.label} tone={meta.tone} />;
    },
  },
];

export function UsersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedShiftStatus, setSelectedShiftStatus] = useState<StaffFilter>('all');

  const filterOptions: FilterOption<StaffFilter>[] = useMemo(
    () => [
      { value: 'all', label: 'All Staff', count: MOCK_STAFF.length },
      { value: 'active', label: 'On Shift', count: MOCK_STAFF.filter((u) => u.status === 'active').length },
      { value: 'off-shift', label: 'Off Shift', count: MOCK_STAFF.filter((u) => u.status === 'off-shift').length },
    ],
    []
  );

  const filteredStaff = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MOCK_STAFF.filter((member) => {
      const matchesStatus = selectedShiftStatus === 'all' || member.status === selectedShiftStatus;
      const matchesQuery =
        query.length === 0 ||
        member.fullName.toLowerCase().includes(query) ||
        member.employeeCode.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query) ||
        member.role.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [searchQuery, selectedShiftStatus]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Placeholder warehouse personnel directory. Authentication and role-based permissions will be implemented in a later step."
      />

      <FilterBar
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search name, ID, email, or role..."
        options={filterOptions}
        selectedOption={selectedShiftStatus}
        onSelectOption={setSelectedShiftStatus}
      />

      <SectionCard
        title="Facility Personnel Directory"
        subtitle={`Showing ${filteredStaff.length} of ${MOCK_STAFF.length} mock user records`}
        noPadding
      >
        <DataTable
          columns={STAFF_COLUMNS}
          data={filteredStaff}
          rowKey={(row) => row.id}
          onResetFilters={() => {
            setSearchQuery('');
            setSelectedShiftStatus('all');
          }}
        />
      </SectionCard>
    </div>
  );
}
