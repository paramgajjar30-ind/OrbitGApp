import React from 'react';
import {
  CLASSIFICATIONS,
  DOCUMENT_HEADER,
  ENVISAT_BASELINE_FACTS,
  EXECUTIVE_SUMMARY,
} from '../data/pdrOverviewData';
import { ClassificationTag } from './ClassificationBadge';

export function OverviewSection({
  onNavigate,
}: {
  onNavigate: (tab: 'overview' | 'subsystems' | 'blueprints' | 'calculations' | 'mission') => void;
}) {
  return (
    <div className="space-y-10">
      {/* Executive Header Block */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-500">
          <span>{DOCUMENT_HEADER.docId}</span>
          <span aria-hidden="true">·</span>
          <span>{DOCUMENT_HEADER.revision}</span>
          <span aria-hidden="true">·</span>
          <span>{DOCUMENT_HEADER.company} — {DOCUMENT_HEADER.tagline}</span>
          <span aria-hidden="true">·</span>
          <span>{DOCUMENT_HEADER.date}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mt-3 max-w-4xl text-balance">
          {DOCUMENT_HEADER.title}
        </h1>
        <p className="text-base text-slate-700 mt-4 max-w-4xl leading-relaxed">
          {EXECUTIVE_SUMMARY.missionThesis}
        </p>

        {/* Full-width 4-Column Baseline Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-200">
          <div>
            <div className="text-xs font-mono text-slate-500">Target Mass (Est. EOL)</div>
            <div className="text-2xl font-mono font-semibold text-slate-900 mt-1">
              7,911 <span className="text-xs font-normal text-slate-500">kg</span>
            </div>
            <div className="mt-1">
              <ClassificationTag type="verified" compact />
            </div>
          </div>
          <div>
            <div className="text-xs font-mono text-slate-500">Chaser Wet Mass (Baseline)</div>
            <div className="text-2xl font-mono font-semibold text-slate-900 mt-1">
              1,593 <span className="text-xs font-normal text-slate-500">kg</span>
            </div>
            <div className="mt-1">
              <ClassificationTag type="estimate" compact />
            </div>
          </div>
          <div>
            <div className="text-xs font-mono text-slate-500">Target Orbit (SSO)</div>
            <div className="text-2xl font-mono font-semibold text-slate-900 mt-1">
              762 <span className="text-xs font-normal text-slate-500">km · 98.4°</span>
            </div>
            <div className="mt-1">
              <ClassificationTag type="verified" compact />
            </div>
          </div>
          <div>
            <div className="text-xs font-mono text-slate-500">Mission Δv Capability</div>
            <div className="text-2xl font-mono font-semibold text-slate-900 mt-1">
              ~520 <span className="text-xs font-normal text-slate-500">m/s</span>
            </div>
            <div className="mt-1">
              <ClassificationTag type="estimate" compact />
            </div>
          </div>
        </div>
      </section>

      {/* Feasibility Verdict & Quick Section Routing */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <div className="text-xs font-mono text-amber-700 font-semibold">
                System Feasibility Gate Assessment
              </div>
              <h2 className="text-xl font-semibold text-slate-900 mt-1">
                Why Envisat Removal Is Not Automatically Feasible
              </h2>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                {EXECUTIVE_SUMMARY.feasibilityVerdict}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-md">
                <div className="text-xs font-mono font-semibold text-slate-900">Gate 01 · Spin Check</div>
                <p className="text-xs text-slate-600 mt-1">Verify tumble ≤ 3.5°/s at 20 m before arm commit.</p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-md">
                <div className="text-xs font-mono font-semibold text-slate-900">Gate 02 · LAR Clear</div>
                <p className="text-xs text-slate-600 mt-1">Confirm 360° aft ring free of MLI/harness fouling.</p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-md">
                <div className="text-xs font-mono font-semibold text-slate-900">Gate 03 · CoM Lock</div>
                <p className="text-xs text-slate-600 mt-1">Hold stack TVC offset inside ±6.0° gimbal limit.</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('blueprints')}
              className="px-4 py-2 text-xs font-medium bg-blue-700 hover:bg-blue-800 text-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Inspect 14 CAD Blueprints
            </button>
            <button
              type="button"
              onClick={() => onNavigate('calculations')}
              className="px-4 py-2 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Open Physics &amp; Mass Budgets
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mission')}
              className="px-4 py-2 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Review FMEA &amp; Trade Studies
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6">
          <h2 className="text-base font-semibold text-slate-900">
            Data Classification Standard (PDR Rigor)
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Every mass, power, and physical value across ORBITG-ENG-003 is tagged under one of four traceability tiers:
          </p>
          <div className="mt-4 space-y-3 divide-y divide-slate-100">
            {Object.values(CLASSIFICATIONS).map((meta) => (
              <div key={meta.key} className="pt-2.5 first:pt-0">
                <ClassificationTag type={meta.key} />
                <p className="text-xs text-slate-600 mt-1">{meta.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Envisat Physical & Orbital Condition Table */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <p className="text-xs font-mono text-slate-500">Section 01 · Uncooperative Target State</p>
          <h2 className="text-lg font-semibold text-slate-900 mt-0.5">
            Target Reference: ESA Envisat ({DOCUMENT_HEADER.target})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-mono text-slate-600">
                <th className="py-3 px-6 font-semibold">Parameter</th>
                <th className="py-3 px-4 font-semibold">Established Value / State</th>
                <th className="py-3 px-4 font-semibold">Classification</th>
                <th className="py-3 px-6 font-semibold">Traceable Source / Engineering Basis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {ENVISAT_BASELINE_FACTS.map((row) => (
                <tr key={row.parameter} className="hover:bg-slate-50/60">
                  <td className="py-3.5 px-6 font-medium text-slate-900 align-top">
                    {row.parameter}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-800 align-top">
                    {row.value}
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    <ClassificationTag type={row.classification} />
                  </td>
                  <td className="py-3.5 px-6 text-xs text-slate-600 align-top leading-relaxed">
                    {row.source}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Top-Level System Requirements */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <p className="text-xs font-mono text-slate-500">Section 02 · Driving Mission Requirements</p>
        <h2 className="text-lg font-semibold text-slate-900 mt-0.5 mb-4">
          Level-1 System Requirements Baseline
        </h2>
        <div className="divide-y divide-slate-100">
          {EXECUTIVE_SUMMARY.keyRequirements.map((req) => (
            <div key={req.id} className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
              <span className="text-xs font-mono font-semibold text-blue-700 shrink-0 w-28">
                {req.id}
              </span>
              <p className="text-sm text-slate-700 leading-relaxed">{req.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
