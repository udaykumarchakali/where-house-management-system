import { useState, type FormEvent } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionCard } from '../components/ui/SectionCard';
import { DEFAULT_FACILITY_SETTINGS } from '../data/mockWmsData';
import type { FacilitySettings } from '../types/wms';

interface SettingsPageProps {
  settings: FacilitySettings;
  onUpdateSettings: (next: FacilitySettings) => void;
}

export function SettingsPage({ settings, onUpdateSettings }: SettingsPageProps) {
  const [draft, setDraft] = useState<FacilitySettings>(settings);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onUpdateSettings(draft);
    setSavedFeedback('Local UI preferences updated for this session.');
  };

  const handleReset = () => {
    setDraft(DEFAULT_FACILITY_SETTINGS);
    onUpdateSettings(DEFAULT_FACILITY_SETTINGS);
    setSavedFeedback('Preferences restored to default mock values.');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Placeholder facility configuration panel. Settings are stored in local client state until Django API integration."
      />

      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
        <SectionCard
          title="Facility Identification"
          subtitle="General site metadata displayed across the workspace navigation"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs font-medium text-slate-700 mb-1.5">
                Facility Name
              </span>
              <input
                type="text"
                value={draft.facilityName}
                onChange={(e) => {
                  setSavedFeedback(null);
                  setDraft({ ...draft, facilityName: e.target.value });
                }}
                className="w-full h-10 px-3 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-medium text-slate-700 mb-1.5">
                Facility Code
              </span>
              <input
                type="text"
                value={draft.facilityCode}
                onChange={(e) => {
                  setSavedFeedback(null);
                  setDraft({ ...draft, facilityCode: e.target.value });
                }}
                className="w-full h-10 px-3 text-sm font-mono bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="block text-xs font-medium text-slate-700 mb-1.5">
                Facility Timezone
              </span>
              <select
                value={draft.timezone}
                onChange={(e) => {
                  setSavedFeedback(null);
                  setDraft({ ...draft, timezone: e.target.value });
                }}
                className="w-full h-10 px-3 text-sm bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              >
                <option value="UTC-08:00 (Pacific Time)">UTC-08:00 (Pacific Time)</option>
                <option value="UTC-05:00 (Eastern Time)">UTC-05:00 (Eastern Time)</option>
                <option value="UTC+00:00 (UTC)">UTC+00:00 (UTC)</option>
                <option value="UTC+01:00 (Central European Time)">UTC+01:00 (Central European Time)</option>
              </select>
            </label>
          </div>
        </SectionCard>

        <SectionCard
          title="Operational Thresholds"
          subtitle="Placeholder defaults for capacity warnings and shuttle battery dispatch"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="block text-xs font-medium text-slate-700 mb-1.5">
                Occupancy Alert (%)
              </span>
              <input
                type="number"
                min={50}
                max={99}
                value={draft.occupancyAlertThreshold}
                onChange={(e) => {
                  setSavedFeedback(null);
                  setDraft({
                    ...draft,
                    occupancyAlertThreshold: Number(e.target.value) || 0,
                  });
                }}
                className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-medium text-slate-700 mb-1.5">
                Default Bay Max ({draft.weightUnit})
              </span>
              <input
                type="number"
                min={200}
                max={5000}
                step={50}
                value={draft.defaultBayMaxWeightKg}
                onChange={(e) => {
                  setSavedFeedback(null);
                  setDraft({
                    ...draft,
                    defaultBayMaxWeightKg: Number(e.target.value) || 0,
                  });
                }}
                className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </label>

            <label className="block">
              <span className="block text-xs font-medium text-slate-700 mb-1.5">
                Auto-Charge Battery (%)
              </span>
              <input
                type="number"
                min={10}
                max={50}
                value={draft.autoAssignChargingThreshold}
                onChange={(e) => {
                  setSavedFeedback(null);
                  setDraft({
                    ...draft,
                    autoAssignChargingThreshold: Number(e.target.value) || 0,
                  });
                }}
                className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
              />
            </label>
          </div>
        </SectionCard>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="text-xs text-emerald-700 min-h-[1rem]">
            {savedFeedback ?? ''}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              Reset Defaults
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
