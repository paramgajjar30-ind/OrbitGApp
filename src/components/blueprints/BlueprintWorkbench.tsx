import React, { useState } from 'react';
import { BLUEPRINTS } from '../../data/blueprintsData';
import { BlueprintDefinition } from '../../engineering/types';
import { renderBlueprintPart1 } from './BlueprintDrawingsPart1';
import { renderBlueprintPart2 } from './BlueprintDrawingsPart2';
import { Eye, EyeOff, Grid, Layers, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

export function BlueprintWorkbench() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [darkSheet, setDarkSheet] = useState<boolean>(true);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [showAnnotations, setShowAnnotations] = useState<boolean>(true);
  const [zoom, setZoom] = useState<number>(1);
  const [activeAnnotationId, setActiveAnnotationId] = useState<string | null>(null);

  const categories = ['All', 'Configuration', 'Mechanical', 'Electrical & Avionics', 'Operations'];
  const filteredBlueprints =
    categoryFilter === 'All'
      ? BLUEPRINTS
      : BLUEPRINTS.filter((b) => b.category === categoryFilter);

  const activeDrawing: BlueprintDefinition =
    BLUEPRINTS.find((b) => b.id === selectedId) ?? BLUEPRINTS[0];

  const handleSelectDrawing = (id: number) => {
    setSelectedId(id);
    setActiveAnnotationId(null);
    setZoom(1);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-mono text-slate-500">Section 04 · Engineering Blueprints</p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mt-1">
            Conceptual Spacecraft &amp; System Architecture Drawings (14 Sheets)
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-3xl">
            Every drawing represents a Preliminary Design Review (PDR) conceptual baseline in SI units. These sheets are not manufacturing-released CAD.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Drawing Index */}
        <aside className="lg:col-span-4 xl:col-span-3 border border-slate-200 bg-white rounded-lg overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">Drawing Index</span>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              {filteredBlueprints.length} / 14
            </span>
          </div>
          <nav aria-label="Blueprint index" className="divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
            {filteredBlueprints.map((bp) => {
              const isSelected = bp.id === activeDrawing.id;
              return (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => handleSelectDrawing(bp.id)}
                  className={`w-full text-left px-4 py-3 transition-colors cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'bg-blue-50/70 text-blue-950'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span
                    className={`text-xs font-mono tabular-nums mt-0.5 shrink-0 ${
                      isSelected ? 'text-blue-700 font-semibold' : 'text-slate-400'
                    }`}
                  >
                    {bp.code}
                  </span>
                  <div className="min-w-0">
                    <div className={`text-sm font-medium leading-snug ${isSelected ? 'text-blue-900' : 'text-slate-900'}`}>
                      {bp.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 truncate">
                      {bp.category} · {bp.scale}
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Interactive CAD Sheet */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-4">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-white border border-slate-200 rounded-lg">
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <span className="font-mono font-semibold text-slate-900">{activeDrawing.code}</span>
              <span aria-hidden="true">·</span>
              <span>{activeDrawing.projection}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{activeDrawing.scale}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setDarkSheet((v) => !v)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-md bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer whitespace-nowrap"
              >
                <Layers className="w-3.5 h-3.5" />
                {darkSheet ? 'Whiteprint' : 'Blueprint'}
              </button>
              <button
                type="button"
                onClick={() => setShowGrid((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border rounded-md cursor-pointer whitespace-nowrap ${
                  showGrid
                    ? 'border-blue-200 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                Grid
              </button>
              <button
                type="button"
                onClick={() => setShowAnnotations((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border rounded-md cursor-pointer whitespace-nowrap ${
                  showAnnotations
                    ? 'border-blue-200 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                {showAnnotations ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                Callouts
              </button>

              <div className="flex items-center border border-slate-200 rounded-md overflow-hidden bg-slate-50">
                <button
                  type="button"
                  aria-label="Zoom out blueprint"
                  onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                  className="p-1.5 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 text-xs font-mono tabular-nums text-slate-700">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  aria-label="Zoom in blueprint"
                  onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
                  className="p-1.5 hover:bg-slate-200 text-slate-700 cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Reset blueprint zoom"
                  onClick={() => setZoom(1)}
                  className="p-1.5 hover:bg-slate-200 text-slate-700 border-l border-slate-200 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Vector CAD Sheet Viewport */}
          <div
            data-testid="blueprint-viewport"
            className={`border rounded-lg overflow-auto transition-colors ${
              darkSheet ? 'bg-[#0b1120] border-slate-800' : 'bg-white border-slate-300'
            }`}
          >
            <div
              className="min-w-[760px] transition-transform duration-150 origin-top-left"
              style={{ transform: `scale(${zoom})`, width: `${100 / Math.min(1, zoom)}%` }}
            >
              <svg
                viewBox="0 0 900 520"
                className="w-full h-auto block select-none"
                role="img"
                aria-label={`${activeDrawing.code}: ${activeDrawing.title}`}
              >
                <defs>
                  <pattern id="bp-minor-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke={darkSheet ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.06)'}
                      strokeWidth="0.6"
                    />
                  </pattern>
                  <pattern id="bp-major-grid" width="100" height="100" patternUnits="userSpaceOnUse">
                    <rect width="100" height="100" fill="url(#bp-minor-grid)" />
                    <path
                      d="M 100 0 L 0 0 0 100"
                      fill="none"
                      stroke={darkSheet ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.12)'}
                      strokeWidth="0.9"
                    />
                  </pattern>
                </defs>

                {/* Sheet Background + Grid */}
                <rect
                  x={0}
                  y={0}
                  width={900}
                  height={520}
                  fill={darkSheet ? '#0b1120' : '#ffffff'}
                />
                {showGrid && <rect x={16} y={16} width={868} height={488} fill="url(#bp-major-grid)" />}

                {/* Outer Technical Border Frame */}
                <rect
                  x={16}
                  y={16}
                  width={868}
                  height={488}
                  fill="none"
                  stroke={darkSheet ? '#475569' : '#334155'}
                  strokeWidth={1.5}
                />
                <rect
                  x={22}
                  y={22}
                  width={856}
                  height={476}
                  fill="none"
                  stroke={darkSheet ? '#334155' : '#cbd5e1'}
                  strokeWidth={0.75}
                />

                {/* Top Left Sheet Stamp */}
                <text
                  x={34}
                  y={42}
                  fill={darkSheet ? '#94a3b8' : '#475569'}
                  fontSize={10}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {activeDrawing.code} · {activeDrawing.title.toUpperCase()} · ALL UNITS SI
                </text>

                {/* Main Technical Drawing Content */}
                {activeDrawing.id <= 7
                  ? renderBlueprintPart1(activeDrawing.id, darkSheet)
                  : renderBlueprintPart2(activeDrawing.id, darkSheet)}

                {/* Engineering Callout Leader Lines & Numbered Nodes */}
                {showAnnotations &&
                  activeDrawing.annotations.map((ann) => {
                    const isFocused = activeAnnotationId === ann.id;
                    const strokeColor = isFocused
                      ? darkSheet
                        ? '#fbbf24'
                        : '#d97706'
                      : darkSheet
                        ? '#38bdf8'
                        : '#1d4ed8';
                    // Keep text anchored inward if lx is close to left/right frame borders
                    const anchorMode: 'start' | 'end' =
                      ann.lx < 235 ? 'start' : ann.lx > 640 ? 'end' : ann.lx > 450 ? 'start' : 'end';
                    const textX = anchorMode === 'start' ? ann.lx + 14 : ann.lx - 14;
                    return (
                      <g
                        key={ann.id}
                        className="cursor-pointer"
                        onClick={() =>
                          setActiveAnnotationId(isFocused ? null : ann.id)
                        }
                      >
                        <line
                          x1={ann.x}
                          y1={ann.y}
                          x2={ann.lx}
                          y2={ann.ly}
                          stroke={strokeColor}
                          strokeWidth={isFocused ? 1.8 : 1.1}
                          strokeDasharray={isFocused ? undefined : '3 2'}
                        />
                        <circle cx={ann.x} cy={ann.y} r={3.2} fill={strokeColor} />
                        <circle
                          cx={ann.lx}
                          cy={ann.ly}
                          r={10}
                          fill={darkSheet ? '#0f172a' : '#ffffff'}
                          stroke={strokeColor}
                          strokeWidth={isFocused ? 2 : 1.3}
                        />
                        <text
                          x={ann.lx}
                          y={ann.ly + 3.5}
                          textAnchor="middle"
                          fill={strokeColor}
                          fontSize={9.5}
                          fontFamily="IBM Plex Mono, monospace"
                          fontWeight={600}
                        >
                          {ann.code}
                        </text>
                        <text
                          x={textX}
                          y={ann.ly + 3.5}
                          textAnchor={anchorMode}
                          fill={darkSheet ? '#f1f5f9' : '#0f172a'}
                          stroke={darkSheet ? '#0b1120' : '#ffffff'}
                          strokeWidth={3}
                          paintOrder="stroke"
                          fontSize={9.5}
                          fontFamily="IBM Plex Sans, sans-serif"
                          fontWeight={isFocused ? 700 : 500}
                        >
                          {ann.label}
                        </text>
                      </g>
                    );
                  })}

                {/* Aerospace Title Block (Bottom Right) */}
                <g transform="translate(566, 434)">
                  <rect
                    x={0}
                    y={0}
                    width={312}
                    height={64}
                    fill={darkSheet ? '#0f172a' : '#f8fafc'}
                    stroke={darkSheet ? '#475569' : '#334155'}
                    strokeWidth={1.2}
                  />
                  <line x1={0} y1={22} x2={312} y2={22} stroke={darkSheet ? '#334155' : '#cbd5e1'} strokeWidth={0.9} />
                  <line x1={0} y1={43} x2={312} y2={43} stroke={darkSheet ? '#334155' : '#cbd5e1'} strokeWidth={0.9} />
                  <line x1={180} y1={22} x2={180} y2={64} stroke={darkSheet ? '#334155' : '#cbd5e1'} strokeWidth={0.9} />

                  <text x={8} y={14} fill={darkSheet ? '#f8fafc' : '#0f172a'} fontSize={10} fontFamily="IBM Plex Mono" fontWeight={600}>
                    ORBITG AEROSPACE · ORBITG-ENG-003
                  </text>
                  <text x={8} y={36} fill={darkSheet ? '#cbd5e1' : '#334155'} fontSize={9.5} fontFamily="IBM Plex Mono">
                    {activeDrawing.code} · {activeDrawing.scale}
                  </text>
                  <text x={188} y={36} fill={darkSheet ? '#94a3b8' : '#475569'} fontSize={9.5} fontFamily="IBM Plex Mono">
                    REV B (PDR)
                  </text>
                  <text x={8} y={56} fill={darkSheet ? '#fbbf24' : '#b45309'} fontSize={8.5} fontFamily="IBM Plex Mono">
                    CONCEPTUAL PDR — NOT FOR MFG
                  </text>
                  <text x={188} y={56} fill={darkSheet ? '#94a3b8' : '#475569'} fontSize={9} fontFamily="IBM Plex Mono">
                    UNITS: SI
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Drawing Summary & Interactive Callout Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-white border border-slate-200 rounded-lg p-5">
            <div className="md:col-span-5 space-y-2">
              <h3 className="text-base font-semibold text-slate-900">
                {activeDrawing.code}: {activeDrawing.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeDrawing.summary}
              </p>
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
                Engineering Caveat: {activeDrawing.limitationsNote}
              </p>
            </div>

            <div className="md:col-span-7">
              <div className="text-xs font-semibold text-slate-700 mb-2">
                Subsystem &amp; Dimension Callouts (Click to highlight on drawing)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeDrawing.annotations.map((ann) => {
                  const isFocused = activeAnnotationId === ann.id;
                  return (
                    <button
                      key={ann.id}
                      type="button"
                      onClick={() => setActiveAnnotationId(isFocused ? null : ann.id)}
                      className={`text-left p-2.5 rounded-md border transition-colors cursor-pointer ${
                        isFocused
                          ? 'border-blue-400 bg-blue-50/70'
                          : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-semibold text-blue-700">
                          [{ann.code}]
                        </span>
                        <span className="text-xs font-semibold text-slate-900 truncate">
                          {ann.label}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 mt-1">{ann.detail}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
