import React, { useState } from 'react';
import { SUBSYSTEMS } from '../data/subsystemsData';
import { ClassificationTag } from './ClassificationBadge';

export function SubsystemsSection() {
  const [selectedCode, setSelectedCode] = useState<string>('A');
  const active = SUBSYSTEMS.find((s) => s.code === selectedCode) ?? SUBSYSTEMS[0];

  return (
    <section className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <p className="text-xs font-mono text-slate-500">Section 03 · Spacecraft Subsystems (A – I)</p>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mt-1">
          Detailed Spacecraft Subsystem Architecture
        </h2>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          Inspect hardware selection, key SI sizing metrics, redundancy architectures, and explicit technical limitations across all nine ORBITG-1 subsystems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Subsystem Selector List */}
        <aside className="lg:col-span-4 xl:col-span-3 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
            Subsystems Index (9 Modules)
          </div>
          <nav aria-label="Subsystem index" className="divide-y divide-slate-100">
            {SUBSYSTEMS.map((sub) => {
              const isSelected = sub.code === active.code;
              return (
                <button
                  key={sub.code}
                  type="button"
                  onClick={() => setSelectedCode(sub.code)}
                  className={`w-full text-left px-4 py-3 transition-colors cursor-pointer flex items-start gap-3 ${
                    isSelected ? 'bg-blue-50/70 text-blue-950' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span
                    className={`text-xs font-mono font-semibold mt-0.5 shrink-0 ${
                      isSelected ? 'text-blue-700' : 'text-slate-400'
                    }`}
                  >
                    [{sub.code}]
                  </span>
                  <div className="min-w-0">
                    <div className={`text-sm font-medium ${isSelected ? 'text-blue-900' : 'text-slate-900'}`}>
                      {sub.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 truncate">{sub.trl}</div>
                  </div>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active Subsystem Specification Sheet */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-6">
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
              <span>Subsystem {active.code}</span>
              <span>{active.trl}</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mt-1">{active.title}</h3>
            <p className="text-sm text-slate-700 mt-2 leading-relaxed">{active.summary}</p>

            <div className="mt-4 p-3.5 bg-slate-50 border border-slate-200 rounded-md">
              <div className="text-xs font-mono text-slate-500">Selected Baseline Architecture</div>
              <div className="text-sm font-medium text-slate-900 mt-0.5">
                {active.selectedArchitecture}
              </div>
            </div>

            {/* Key Parameters Table */}
            <div className="mt-6 overflow-x-auto border border-slate-200 rounded-md">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-mono text-slate-600">
                    <th className="py-2.5 px-4 font-semibold">Parameter</th>
                    <th className="py-2.5 px-4 font-semibold">Value</th>
                    <th className="py-2.5 px-4 font-semibold">Unit</th>
                    <th className="py-2.5 px-4 font-semibold">Classification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {active.keyParameters.map((kp) => (
                    <tr key={kp.label}>
                      <td className="py-2.5 px-4 font-medium text-slate-800">{kp.label}</td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-slate-900 font-semibold">
                        {kp.value}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-xs text-slate-500">{kp.unit}</td>
                      <td className="py-2.5 px-4">
                        <ClassificationTag type={kp.classification} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Engineering Implementation & Limitations Split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-slate-200">
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-2">
                  Design &amp; Functional Allocation
                </h4>
                <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-4">
                  {active.engineeringDetails.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-rose-900 mb-2">
                    Technology Limitations &amp; Open Gaps
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-4">
                    {active.limitationsAndGaps.map((gap, idx) => (
                      <li key={idx}>{gap}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-md">
                  <div className="text-xs font-mono text-slate-500">Redundancy &amp; Fault Tolerance</div>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                    {active.redundancyStrategy}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
