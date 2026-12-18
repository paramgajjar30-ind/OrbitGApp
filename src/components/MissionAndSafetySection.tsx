import React, { useState } from 'react';
import {
  DEVELOPMENT_ROADMAP,
  FMEA_ROWS,
  MISSION_STAGES,
  RESEARCH_QUESTIONS,
  TRADE_STUDIES,
  TRL_ASSESSMENT,
  VERIFICATION_PLAN,
} from '../data/missionAndSafetyData';
import { ClassificationTag } from './ClassificationBadge';

export function MissionAndSafetySection() {
  const [selectedStageIdx, setSelectedStageIdx] = useState<number>(1);
  const [selectedTradeId, setSelectedTradeId] = useState<string>(TRADE_STUDIES[0].id);
  const [minRpnFilter, setMinRpnFilter] = useState<number>(0);

  const activeStage =
    MISSION_STAGES.find((s) => s.index === selectedStageIdx) ?? MISSION_STAGES[0];
  const activeTrade =
    TRADE_STUDIES.find((t) => t.id === selectedTradeId) ?? TRADE_STUDIES[0];

  const filteredFmea = FMEA_ROWS.filter(
    (r) => r.severity * r.likelihood * r.detectability >= minRpnFilter
  );

  return (
    <div className="space-y-10">
      {/* 1. 10-Stage Mission Architecture */}
      <section className="space-y-4">
        <div className="border-b border-slate-200 pb-4">
          <p className="text-xs font-mono text-slate-500">Section 06 · End-to-End Mission Sequence</p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mt-1">
            10-Stage Concept of Operations (Launch to Controlled Disposal)
          </h2>
        </div>

        {/* Interactive Stage Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
          {MISSION_STAGES.map((stage) => {
            const isActive = stage.index === activeStage.index;
            return (
              <button
                key={stage.index}
                type="button"
                onClick={() => setSelectedStageIdx(stage.index)}
                className={`text-left p-3 rounded-md border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className={`text-xs font-mono ${isActive ? 'text-blue-200' : 'text-slate-400'}`}>
                  Stage {String(stage.index).padStart(2, '0')}
                </div>
                <div className="text-xs font-semibold mt-1 leading-tight">{stage.name}</div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Card */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Stage {activeStage.index}: {activeStage.name}
              </h3>
              <p className="text-xs font-mono text-slate-500 mt-0.5">
                Orbit Regime: {activeStage.altitudeRangeKm} · Window: {activeStage.durationEstimate}
              </p>
            </div>
            <div className="text-xs font-mono text-slate-600">
              Active Subsystems: {activeStage.requiredSubsystems.join(' / ')}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
            <div>
              <h4 className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Stage Objectives
              </h4>
              <ul className="space-y-1.5 text-slate-700 list-disc pl-4">
                {activeStage.objectives.map((o, i) => (
                  <li key={i}>{o}</li>
                ))}
              </ul>

              <h4 className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mt-4 mb-2">
                Required Maneuvers
              </h4>
              <ul className="space-y-1.5 text-slate-700 list-disc pl-4">
                {activeStage.maneuvers.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono font-semibold text-rose-700 uppercase tracking-wider mb-2">
                Operational Risks
              </h4>
              <ul className="space-y-1.5 text-slate-700 list-disc pl-4">
                {activeStage.operationalRisks.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>

              <h4 className="text-xs font-mono font-semibold text-emerald-700 uppercase tracking-wider mt-4 mb-2">
                Go / No-Go Gate Conditions
              </h4>
              <ul className="space-y-1.5 text-slate-700 list-disc pl-4">
                {activeStage.goNoGoConditions.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
              <h4 className="text-xs font-mono font-semibold text-amber-800 uppercase tracking-wider mb-2">
                Failure Recovery Strategy
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeStage.failureRecovery}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Design Trade Studies */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-mono text-slate-500">Section 08 · Architectural Trade-Offs</p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mt-1">
              Design Trade Studies (5 Critical Domains)
            </h2>
          </div>

          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
            {TRADE_STUDIES.map((ts) => (
              <button
                key={ts.id}
                type="button"
                onClick={() => setSelectedTradeId(ts.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  ts.id === activeTrade.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {ts.domain}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <div className="text-xs font-mono text-blue-700">{activeTrade.id}</div>
            <h3 className="text-lg font-semibold text-slate-900">{activeTrade.domain}</h3>
            <p className="text-sm text-slate-600 mt-1">{activeTrade.decisionSummary}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-mono text-slate-600">
                  <th className="py-3 px-4">Alternative</th>
                  <th className="py-3 px-4">TRL / Heritage</th>
                  <th className="py-3 px-4">Technical Advantages</th>
                  <th className="py-3 px-4">Limitations / Disadvantages</th>
                  <th className="py-3 px-4">Mass &amp; Economic Impact</th>
                  <th className="py-3 px-4">Verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {activeTrade.alternatives.map((alt) => (
                  <tr key={alt.name} className={alt.verdict === 'Selected Baseline' ? 'bg-blue-50/35' : ''}>
                    <td className="py-3.5 px-4 font-semibold text-slate-900 text-sm align-top">
                      {alt.name}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-600 align-top">
                      {alt.heritageOrTrl}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 align-top">
                      <ul className="list-disc pl-4 space-y-1">
                        {alt.technicalPros.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 align-top">
                      <ul className="list-disc pl-4 space-y-1">
                        {alt.technicalCons.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 align-top">
                      <div className="font-mono font-medium text-slate-800">{alt.massPenalty}</div>
                      <div className="mt-1">{alt.economicImpact}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold align-top whitespace-nowrap">
                      <span
                        className={
                          alt.verdict === 'Selected Baseline'
                            ? 'text-emerald-700'
                            : alt.verdict === 'Backup Option'
                              ? 'text-amber-700'
                              : 'text-rose-700'
                        }
                      >
                        {alt.verdict}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 text-sm text-slate-700">
            <strong className="text-slate-900">Engineering Justification: </strong>
            {activeTrade.baselineJustification}
          </div>
        </div>
      </section>

      {/* 3. Preliminary FMEA Risk Matrix */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-slate-500">Section 09 · Safety &amp; Reliability</p>
            <h2 className="text-lg font-semibold text-slate-900">
              Preliminary Failure Modes and Effects Analysis (FMEA)
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {[
              { label: 'All Risks', val: 0 },
              { label: 'RPN ≥ 20', val: 20 },
              { label: 'Critical (RPN ≥ 24)', val: 24 },
            ].map((f) => (
              <button
                key={f.val}
                type="button"
                onClick={() => setMinRpnFilter(f.val)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                  minRpnFilter === f.val
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-mono text-slate-600">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Failure Mode &amp; Cause</th>
                <th className="py-3 px-4">Mission Effect</th>
                <th className="py-3 px-3 text-center">S</th>
                <th className="py-3 px-3 text-center">L</th>
                <th className="py-3 px-3 text-center">D</th>
                <th className="py-3 px-3 text-center">RPN</th>
                <th className="py-3 px-4">Mitigation &amp; Traceability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredFmea.map((row) => {
                const rpn = row.severity * row.likelihood * row.detectability;
                return (
                  <tr key={row.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-4 font-mono text-slate-600 align-top whitespace-nowrap">
                      <div className="font-semibold text-slate-900">{row.id}</div>
                      <div className="text-[11px] mt-0.5">{row.subsystem}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-xs">
                      <div className="font-semibold text-slate-900 text-sm">{row.failureMode}</div>
                      <div className="text-slate-600 mt-1">Cause: {row.cause}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 align-top max-w-xs">
                      <div>{row.missionEffect}</div>
                      <div className="text-slate-500 mt-1">Local: {row.localEffect}</div>
                    </td>
                    <td className="py-3.5 px-3 text-center font-mono tabular-nums align-top">{row.severity}</td>
                    <td className="py-3.5 px-3 text-center font-mono tabular-nums align-top">{row.likelihood}</td>
                    <td className="py-3.5 px-3 text-center font-mono tabular-nums align-top">{row.detectability}</td>
                    <td
                      className={`py-3.5 px-3 text-center font-mono font-bold tabular-nums align-top ${
                        rpn >= 24 ? 'text-rose-700' : rpn >= 16 ? 'text-amber-700' : 'text-slate-700'
                      }`}
                    >
                      {rpn}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 align-top max-w-sm">
                      <div>{row.mitigation}</div>
                      <div className="mt-1.5">
                        <ClassificationTag type={row.classification} compact />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Verification Plan & TRL Assessment */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <p className="text-xs font-mono text-slate-500">Section 10 · Verification Matrix</p>
            <h3 className="text-base font-semibold text-slate-900">
              PDR-to-CDR Verification &amp; Qualification Plan
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {VERIFICATION_PLAN.map((v) => (
              <div key={v.id} className="p-4 space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-semibold text-blue-700">{v.id} · {v.subsystem}</span>
                  <span className="text-slate-600">{v.method}</span>
                </div>
                <div className="text-sm font-medium text-slate-900">{v.requirement}</div>
                <div className="text-xs text-slate-600">
                  <strong>Facility:</strong> {v.facilityOrTool} · <strong>Pass Criteria:</strong> {v.passCriteria}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <p className="text-xs font-mono text-slate-500">Section 11 · Maturity Audit</p>
            <h3 className="text-base font-semibold text-slate-900">
              Technology Readiness Assessment (TRL)
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {TRL_ASSESSMENT.map((t) => (
              <div key={t.technology} className="p-4 space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500">{t.subsystem}</span>
                  <span className={t.currentTrl <= 5 ? 'text-amber-700 font-semibold' : 'text-emerald-700 font-semibold'}>
                    TRL {t.currentTrl} → {t.targetPdrTrl}
                  </span>
                </div>
                <div className="text-sm font-semibold text-slate-900">{t.technology}</div>
                <div className="text-xs text-slate-600">{t.heritageReference}</div>
                <div className="text-xs text-slate-700 mt-1">Plan: {t.closingPlan}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Outstanding Research Questions & Development Roadmap */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <p className="text-xs font-mono text-rose-700">Section 12 · Open Technical Unknowns</p>
            <h3 className="text-base font-semibold text-slate-900">
              Outstanding Research Questions Prior to Phase C Commit
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {RESEARCH_QUESTIONS.map((rq) => (
              <div key={rq.id} className="p-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-semibold text-slate-900">{rq.id} · {rq.domain}</span>
                  <span
                    className={
                      rq.priority === 'Critical'
                        ? 'text-rose-700 font-semibold'
                        : rq.priority === 'High'
                          ? 'text-amber-700 font-semibold'
                          : 'text-slate-600'
                    }
                  >
                    {rq.priority} Priority
                  </span>
                </div>
                <div className="text-sm font-medium text-slate-900">{rq.question}</div>
                <div className="text-xs text-slate-600">
                  <strong>Impact:</strong> {rq.impactOnDesign}
                </div>
                <div className="text-xs text-blue-800">
                  <strong>Resolution Path:</strong> {rq.verificationMethod}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <p className="text-xs font-mono text-slate-500">Section 13 · Program Schedule</p>
            <h3 className="text-base font-semibold text-slate-900">
              Phased Development Roadmap (52-Month Baseline)
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {DEVELOPMENT_ROADMAP.map((item) => (
              <div key={item.phase} className="p-4 space-y-1">
                <div className="text-xs font-mono text-blue-700 font-semibold">{item.window}</div>
                <div className="text-sm font-semibold text-slate-900">{item.phase}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.milestones}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
