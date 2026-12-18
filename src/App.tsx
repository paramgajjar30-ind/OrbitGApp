import React, { useState } from 'react';
import { BlueprintWorkbench } from './components/blueprints/BlueprintWorkbench';
import { CalculationsAndBudgetsSection } from './components/CalculationsAndBudgetsSection';
import { MissionAndSafetySection } from './components/MissionAndSafetySection';
import { OverviewSection } from './components/OverviewSection';
import { SubsystemsSection } from './components/SubsystemsSection';
import { DOCUMENT_HEADER, MASS_BUDGET_ITEMS, POWER_BUDGET_ITEMS } from './data/pdrOverviewData';
import { SUBSYSTEMS } from './data/subsystemsData';
import { FMEA_ROWS, MISSION_STAGES, TRADE_STUDIES } from './data/missionAndSafetyData';

type PrimaryTab = 'overview' | 'subsystems' | 'blueprints' | 'calculations' | 'mission';

const NAV_ITEMS: { id: PrimaryTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'subsystems', label: 'Subsystems' },
  { id: 'blueprints', label: 'Blueprints' },
  { id: 'calculations', label: 'Calculations' },
  { id: 'mission', label: 'Mission & Safety' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<PrimaryTab>('overview');
  const [exportConfirmation, setExportConfirmation] = useState<string | null>(null);

  const handleExportPackage = () => {
    const payload = {
      document: DOCUMENT_HEADER,
      subsystemsCount: SUBSYSTEMS.length,
      massBudgetItems: MASS_BUDGET_ITEMS,
      powerBudgetItems: POWER_BUDGET_ITEMS,
      missionStages: MISSION_STAGES,
      tradeStudies: TRADE_STUDIES,
      fmea: FMEA_ROWS,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ORBITG-ENG-003-PDR-Baseline.json';
    a.click();
    URL.revokeObjectURL(url);
    setExportConfirmation('Downloaded ORBITG-ENG-003-PDR-Baseline.json');
    window.setTimeout(() => setExportConfirmation(null), 3500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 no-print">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className="text-lg font-display font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            ORBITG
          </button>

          {/* Zone 2: 5 Single-line Navigation Links */}
          <nav aria-label="Primary sections" className="flex items-center gap-4 md:gap-7 overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-blue-700 text-blue-700'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0 hidden sm:block">
            <button
              type="button"
              onClick={handleExportPackage}
              className="px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Export PDR Spec
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-6 py-8">
        {exportConfirmation && (
          <div
            role="status"
            className="mb-6 px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-md text-xs font-mono text-emerald-800"
          >
            {exportConfirmation}
          </div>
        )}

        {activeTab === 'overview' && <OverviewSection onNavigate={setActiveTab} />}
        {activeTab === 'subsystems' && <SubsystemsSection />}
        {activeTab === 'blueprints' && <BlueprintWorkbench />}
        {activeTab === 'calculations' && <CalculationsAndBudgetsSection />}
        {activeTab === 'mission' && <MissionAndSafetySection />}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12 no-print">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <div className="font-mono">
            ORBITG · OBSERVE. UNDERSTAND. PROTECT. · Document ID: ORBITG-ENG-003 (Rev B PDR)
          </div>
          <div className="font-mono">
            Target: ESA Envisat · Conceptual PDR Engineering Package · Not Flight-Certified
          </div>
        </div>
      </footer>
    </div>
  );
}
