import { useState } from 'react';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DEFAULT_FACILITY_SETTINGS, NAVIGATION_ITEMS } from './data/mockWmsData';
import { DashboardPage } from './pages/DashboardPage';
import { PalletsPage } from './pages/PalletsPage';
import { SettingsPage } from './pages/SettingsPage';
import { ShuttleStatusPage } from './pages/ShuttleStatusPage';
import { UsersPage } from './pages/UsersPage';
import { WarehouseMapPage } from './pages/WarehouseMapPage';
import type { FacilitySettings, NavRoute } from './types/wms';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<NavRoute>('dashboard');
  const [facilitySettings, setFacilitySettings] = useState<FacilitySettings>(
    DEFAULT_FACILITY_SETTINGS
  );

  const renderActivePage = () => {
    switch (activeRoute) {
      case 'dashboard':
        return <DashboardPage onNavigate={setActiveRoute} />;
      case 'warehouse-map':
        return <WarehouseMapPage />;
      case 'pallets':
        return <PalletsPage />;
      case 'shuttle-status':
        return <ShuttleStatusPage />;
      case 'users':
        return <UsersPage />;
      case 'settings':
        return (
          <SettingsPage
            settings={facilitySettings}
            onUpdateSettings={setFacilitySettings}
          />
        );
    }
  };

  return (
    <DashboardLayout
      navItems={NAVIGATION_ITEMS}
      activeRoute={activeRoute}
      onNavigate={setActiveRoute}
      facilityName={facilitySettings.facilityName}
      facilityCode={facilitySettings.facilityCode}
    >
      {renderActivePage()}
    </DashboardLayout>
  );
}
