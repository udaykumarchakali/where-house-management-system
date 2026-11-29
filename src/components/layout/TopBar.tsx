import { ChevronRight, Menu } from 'lucide-react';
import type { NavRoute } from '../../types/wms';

interface TopBarProps {
  facilityCode: string;
  pageTitle: string;
  activeRoute: NavRoute;
  onOpenMobileMenu: () => void;
  onNavigate: (route: NavRoute) => void;
}

export function TopBar({
  facilityCode,
  pageTitle,
  activeRoute,
  onOpenMobileMenu,
  onNavigate,
}: TopBarProps) {
  const quickTargetRoute: NavRoute =
    activeRoute === 'warehouse-map' ? 'pallets' : 'warehouse-map';
  const quickTargetLabel =
    activeRoute === 'warehouse-map' ? 'View Pallets' : 'Open Warehouse Map';

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 font-mono text-xs cursor-pointer"
          >
            {facilityCode}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
          <span className="font-medium text-slate-900 truncate">{pageTitle}</span>
        </nav>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <span className="hidden sm:inline text-xs text-slate-500 whitespace-nowrap">
          UI Foundation · Mock Dataset
        </span>
        <button
          type="button"
          onClick={() => onNavigate(quickTargetRoute)}
          className="px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          {quickTargetLabel}
        </button>
      </div>
    </header>
  );
}
