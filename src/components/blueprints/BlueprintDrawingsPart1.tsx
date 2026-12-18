import React from 'react';

export interface DrawingProps {
  darkSheet: boolean;
}

const usePalette = (darkSheet: boolean) => ({
  stroke: darkSheet ? '#e2e8f0' : '#0f172a',
  accent: darkSheet ? '#38bdf8' : '#1d4ed8',
  amber: darkSheet ? '#fbbf24' : '#b45309',
  emerald: darkSheet ? '#34d399' : '#047857',
  muted: darkSheet ? '#64748b' : '#94a3b8',
  dim: darkSheet ? '#94a3b8' : '#475569',
  fillPanel: darkSheet ? 'rgba(30, 41, 59, 0.65)' : 'rgba(241, 245, 249, 0.85)',
  fillHighlight: darkSheet ? 'rgba(56, 189, 248, 0.14)' : 'rgba(37, 99, 235, 0.08)',
  fillSolar: darkSheet ? 'rgba(30, 58, 138, 0.55)' : 'rgba(219, 234, 254, 0.8)',
  fillThermal: darkSheet ? 'rgba(245, 158, 11, 0.16)' : 'rgba(254, 243, 199, 0.75)',
});

export function CoMMarker({ cx, cy, stroke, label }: { cx: number; cy: number; stroke: string; label?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={8} fill="none" stroke={stroke} strokeWidth={1.3} />
      <path d={`M ${cx} ${cy} L ${cx + 8} ${cy} A 8 8 0 0 0 ${cx} ${cy - 8} Z`} fill={stroke} />
      <path d={`M ${cx} ${cy} L ${cx - 8} ${cy} A 8 8 0 0 0 ${cx} ${cy + 8} Z`} fill={stroke} />
      <line x1={cx - 13} y1={cy} x2={cx + 13} y2={cy} stroke={stroke} strokeWidth={0.8} />
      <line x1={cx} y1={cy - 13} x2={cx} y2={cy + 13} stroke={stroke} strokeWidth={0.8} />
      {label && (
        <text x={cx + 12} y={cy - 10} fill={stroke} fontSize={10} fontFamily="IBM Plex Mono, monospace">
          {label}
        </text>
      )}
    </g>
  );
}

export function DimensionLine({
  x1,
  y1,
  x2,
  y2,
  label,
  color,
  offset = 0,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  color: string;
  offset?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const ax1 = x1 + nx * offset;
  const ay1 = y1 + ny * offset;
  const ax2 = x2 + nx * offset;
  const ay2 = y2 + ny * offset;
  const mx = (ax1 + ax2) / 2;
  const my = (ay1 + ay2) / 2;

  return (
    <g>
      {offset !== 0 && (
        <>
          <line x1={x1} y1={y1} x2={ax1 + nx * 4} y2={ay1 + ny * 4} stroke={color} strokeWidth={0.75} strokeDasharray="2 2" />
          <line x1={x2} y1={y2} x2={ax2 + nx * 4} y2={ay2 + ny * 4} stroke={color} strokeWidth={0.75} strokeDasharray="2 2" />
        </>
      )}
      <line x1={ax1} y1={ay1} x2={ax2} y2={ay2} stroke={color} strokeWidth={1} />
      <circle cx={ax1} cy={ay1} r={2} fill={color} />
      <circle cx={ax2} cy={ay2} r={2} fill={color} />
      <rect x={mx - label.length * 3.4 - 4} y={my - 8} width={label.length * 6.8 + 8} height={15} fill={color === '#94a3b8' ? '#0b1120' : '#ffffff'} fillOpacity={0.85} rx={2} />
      <text x={mx} y={my + 3} textAnchor="middle" fill={color} fontSize={10} fontFamily="IBM Plex Mono, monospace" fontWeight={600}>
        {label}
      </text>
    </g>
  );
}

export function renderBlueprintPart1(id: number, darkSheet: boolean): React.ReactNode {
  const p = usePalette(darkSheet);

  switch (id) {
    case 1: // 01. Full Spacecraft Isometric View
      return (
        <g>
          {/* Reference coordinate triad */}
          <g transform="translate(80, 405)">
            <line x1={0} y1={0} x2={34} y2={-16} stroke={p.accent} strokeWidth={1.5} />
            <line x1={0} y1={0} x2={-30} y2={-14} stroke={p.emerald} strokeWidth={1.5} />
            <line x1={0} y1={0} x2={0} y2={-36} stroke={p.amber} strokeWidth={1.5} />
            <text x={38} y={-14} fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">+X (Capture)</text>
            <text x={-48} y={-14} fill={p.emerald} fontSize={10} fontFamily="IBM Plex Mono">+Y</text>
            <text x={4} y={-38} fill={p.amber} fontSize={10} fontFamily="IBM Plex Mono">+Z</text>
          </g>

          {/* Left Swept Solar Wing (-Y) */}
          <g>
            <polygon points="395,255 245,320 270,358 420,292" fill={p.fillSolar} stroke={p.accent} strokeWidth={1.4} />
            <line x1={345} y1={276} x2={370} y2={314} stroke={p.accent} strokeWidth={0.9} />
            <line x1={295} y1={298} x2={320} y2={336} stroke={p.accent} strokeWidth={0.9} />
            <line x1={245} y1={320} x2={420} y2={292} stroke={p.accent} strokeWidth={0.5} strokeDasharray="3 3" />
          </g>

          {/* Right Swept Solar Wing (+Y) */}
          <g>
            <polygon points="505,198 675,115 702,155 532,238" fill={p.fillSolar} stroke={p.accent} strokeWidth={1.4} />
            <line x1={562} y1={170} x2={589} y2={210} stroke={p.accent} strokeWidth={0.9} />
            <line x1={619} y1={142} x2={646} y2={182} stroke={p.accent} strokeWidth={0.9} />
            <rect x={498} y={194} width={14} height={14} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.2} />
          </g>

          {/* Octagonal Bus Isometric Body */}
          <polygon points="410,195 495,155 555,185 555,285 495,325 410,285" fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.8} />
          <polygon points="410,195 465,222 525,192 495,155" fill={p.fillHighlight} stroke={p.stroke} strokeWidth={1.3} />
          <line x1={465} y1={222} x2={465} y2={310} stroke={p.stroke} strokeWidth={1.2} />
          <line x1={525} y1={192} x2={525} y2={298} stroke={p.stroke} strokeWidth={1.2} />

          {/* Internal Thrust Cylinder Hint (Dashed) */}
          <ellipse cx={455} cy={238} rx={26} ry={34} fill="none" stroke={p.muted} strokeWidth={1} strokeDasharray="4 3" />

          {/* Aft 420 N Gimballed Engine */}
          <path d="M 525 270 L 560 288 L 570 328 L 512 310 Z" fill={p.fillPanel} stroke={p.amber} strokeWidth={1.5} />
          <ellipse cx={542} cy={318} rx={28} ry={11} transform="rotate(-18 542 318)" fill="none" stroke={p.amber} strokeWidth={1.5} />

          {/* RCS Outrigger Pods */}
          <line x1={520} y1={295} x2={535} y2={345} stroke={p.stroke} strokeWidth={2} />
          <rect x={526} y={336} width={18} height={14} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.3} />
          <line x1={465} y1={165} x2={465} y2={135} stroke={p.stroke} strokeWidth={2} />
          <rect x={456} y={126} width={18} height={12} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.3} />

          {/* Forward 3-Jaw LAR Capture Ring */}
          <ellipse cx={418} cy={240} rx={34} ry={48} transform="rotate(-12 418 240)" fill={p.fillHighlight} stroke={p.accent} strokeWidth={2} />
          <ellipse cx={418} cy={240} rx={23} ry={34} transform="rotate(-12 418 240)" fill="none" stroke={p.stroke} strokeWidth={1.2} strokeDasharray="3 2" />
          {/* 3 Clamping Paws */}
          <rect x={408} y={187} width={14} height={10} fill={p.amber} />
          <rect x={383} y={248} width={12} height={12} fill={p.amber} />
          <rect x={432} y={276} width={14} height={10} fill={p.amber} />

          {/* 7-DOF Robotic Capture Arm */}
          <polyline points="425,210 385,175 348,195 322,225" fill="none" stroke={p.emerald} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={425} cy={210} r={5} fill={p.stroke} />
          <circle cx={385} cy={175} r={5} fill={p.stroke} />
          <circle cx={348} cy={195} r={4.5} fill={p.stroke} />
          <path d="M 322 225 L 308 218 M 322 225 L 310 236" stroke={p.emerald} strokeWidth={2.5} />

          {/* GNC Sensor Deck (LiDAR + LWIR) */}
          <rect x={460} y={196} width={32} height={16} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.4} />
          <circle cx={470} cy={204} r={4} fill={p.accent} />
          <circle cx={483} cy={204} r={4} fill={p.amber} />

          <DimensionLine x1={245} y1={368} x2={702} y2={165} label="Deployed Span: 9.40 m (Swept -35°)" color={p.dim} offset={28} />
        </g>
      );

    case 2: // 02. Front Elevation (+X Docking Face)
      return (
        <g>
          {/* Centerlines */}
          <line x1={450} y1={70} x2={450} y2={420} stroke={p.muted} strokeWidth={0.9} strokeDasharray="8 4 2 4" />
          <line x1={120} y1={245} x2={780} y2={245} stroke={p.muted} strokeWidth={0.9} strokeDasharray="8 4 2 4" />

          {/* Solar Wings Extended ±Y */}
          <rect x={150} y={215} width={190} height={60} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.5} />
          <line x1={213} y1={215} x2={213} y2={275} stroke={p.accent} strokeWidth={1} />
          <line x1={276} y1={215} x2={276} y2={275} stroke={p.accent} strokeWidth={1} />
          <rect x={560} y={215} width={190} height={60} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.5} />
          <line x1={623} y1={215} x2={623} y2={275} stroke={p.accent} strokeWidth={1} />
          <line x1={686} y1={215} x2={686} y2={275} stroke={p.accent} strokeWidth={1} />

          {/* SADA Shafts */}
          <rect x={340} y={237} width={25} height={16} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.4} />
          <rect x={535} y={237} width={25} height={16} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.4} />

          {/* Octagonal Bus Outer Contour (1.85 m x 1.85 m) */}
          <polygon
            points="405,155 495,155 540,200 540,290 495,335 405,335 360,290 360,200"
            fill={p.fillPanel}
            stroke={p.stroke}
            strokeWidth={2}
          />

          {/* 4x RCS Outrigger Pods */}
          {[
            { x: 345, y: 155 },
            { x: 540, y: 155 },
            { x: 345, y: 320 },
            { x: 540, y: 320 },
          ].map((pod, idx) => (
            <g key={idx}>
              <rect x={pod.x} y={pod.y} width={16} height={16} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.4} />
              <circle cx={pod.x + 8} cy={pod.y + 8} r={3} fill={p.amber} />
            </g>
          ))}

          {/* Concentric 1666 mm & 1194 mm Clamp Rings */}
          <circle cx={450} cy={245} r={76} fill={p.fillHighlight} stroke={p.accent} strokeWidth={2} />
          <circle cx={450} cy={245} r={54} fill="none" stroke={p.stroke} strokeWidth={1.4} strokeDasharray="4 3" />
          {/* 3 Clamping Paws at 120 deg */}
          <rect x={442} y={162} width={16} height={14} fill={p.amber} stroke={p.stroke} strokeWidth={1} />
          <rect x={374} y={276} width={16} height={14} transform="rotate(-60 382 283)" fill={p.amber} stroke={p.stroke} strokeWidth={1} />
          <rect x={510} y={276} width={16} height={14} transform="rotate(60 518 283)" fill={p.amber} stroke={p.stroke} strokeWidth={1} />

          {/* Stowed 7-DOF Arm */}
          <polyline points="450,210 420,235 455,265 480,245" fill="none" stroke={p.emerald} strokeWidth={4} strokeLinecap="round" />
          <circle cx={450} cy={210} r={5} fill={p.stroke} />
          <circle cx={480} cy={245} r={5} fill={p.emerald} />

          {/* Boresighted LiDAR & LWIR Window */}
          <rect x={375} y={176} width={40} height={20} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.5} />
          <circle cx={386} cy={186} r={5} fill={p.accent} />
          <circle cx={404} cy={186} r={4} fill={p.amber} />

          <DimensionLine x1={150} y1={215} x2={750} y2={215} label="9.40 m Deployed Wingspan" color={p.dim} offset={-130} />
          <DimensionLine x1={360} y1={335} x2={540} y2={335} label="1.85 m Bus" color={p.dim} offset={38} />
          <DimensionLine x1={374} y1={245} x2={526} y2={245} label="Ø 1,666 mm Ring" color={p.accent} offset={95} />
        </g>
      );

    case 3: // 03. Side Elevation (+Y View)
      return (
        <g>
          {/* Longitudinal Reference Axis */}
          <line x1={130} y1={245} x2={790} y2={245} stroke={p.muted} strokeWidth={0.9} strokeDasharray="8 4 2 4" />
          <line x1={260} y1={110} x2={260} y2={380} stroke={p.muted} strokeWidth={0.8} strokeDasharray="3 3" />
          <text x={260} y={102} textAnchor="middle" fill={p.dim} fontSize={10} fontFamily="IBM Plex Mono">DATUM X=0 (Aft Plane)</text>

          {/* Main Bus Side Profile (X = 260 to 580 -> 2.45 m) */}
          <rect x={260} y={160} width={320} height={170} fill={p.fillPanel} stroke={p.stroke} strokeWidth={2} />
          {/* Internal Thrust Tube (Dashed) */}
          <rect x={260} y={190} width={320} height={110} fill="none" stroke={p.muted} strokeWidth={1.2} strokeDasharray="5 3" />

          {/* 420 N Gimballed Nozzle */}
          <polygon points="260,225 225,212 205,205 205,285 225,278 260,265" fill={p.fillHighlight} stroke={p.amber} strokeWidth={1.8} />
          {/* ±6 deg Gimbal Envelope */}
          <line x1={260} y1={245} x2={180} y2={232} stroke={p.amber} strokeWidth={0.9} strokeDasharray="3 2" />
          <line x1={260} y1={245} x2={180} y2={258} stroke={p.amber} strokeWidth={0.9} strokeDasharray="3 2" />

          {/* OSR Thermal Radiator on Zenith (+Z) Face */}
          <rect x={295} y={146} width={165} height={14} fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.4} />
          {/* SADA Side Profile */}
          <circle cx={415} cy={245} r={22} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.5} />
          <rect x={392} y={240} width={46} height={10} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.2} />

          {/* CoM Marker at X = 1.18 m */}
          <CoMMarker cx={414} cy={245} stroke={p.stroke} label="Dry CoM (X=1.18 m)" />

          {/* Forward Capture Clamp Bulkhead (X = 2.45 m) */}
          <rect x={580} y={150} width={22} height={190} fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.8} />
          <rect x={602} y={162} width={18} height={18} fill={p.amber} />
          <rect x={602} y={310} width={18} height={18} fill={p.amber} />

          {/* Extended 7-DOF Arm Envelope (Dashed) */}
          <polyline points="602,205 665,175 725,215 765,240" fill="none" stroke={p.emerald} strokeWidth={3.5} strokeLinecap="round" strokeDasharray="6 3" />
          <circle cx={765} cy={240} r={6} fill={p.emerald} />

          <DimensionLine x1={260} y1={330} x2={580} y2={330} label="2.45 m Bus Length" color={p.dim} offset={42} />
          <DimensionLine x1={580} y1={330} x2={765} y2={330} label="2.65 m Arm Reach" color={p.emerald} offset={42} />
        </g>
      );

    case 4: // 04. Top Elevation (XY Plan View)
      return (
        <g>
          <line x1={450} y1={60} x2={450} y2={420} stroke={p.muted} strokeWidth={0.9} strokeDasharray="8 4 2 4" />
          <line x1={80} y1={245} x2={820} y2={245} stroke={p.muted} strokeWidth={0.9} strokeDasharray="8 4 2 4" />

          {/* Left Solar Wing (-Y, 3 Panels) */}
          {[0, 1, 2].map((i) => (
            <rect key={`l-${i}`} x={115 + i * 78} y={205} width={74} height={80} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.4} />
          ))}
          {/* Right Solar Wing (+Y, 3 Panels) */}
          {[0, 1, 2].map((i) => (
            <rect key={`r-${i}`} x={555 + i * 78} y={205} width={74} height={80} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.4} />
          ))}
          {/* Wing Hinges */}
          <rect x={349} y={235} width={21} height={20} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.3} />
          <rect x={530} y={235} width={25} height={20} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.3} />

          {/* Top Bus Deck (1.85 m Wide × 2.45 m Long, +X Upward) */}
          <rect x={370} y={135} width={160} height={220} fill={p.fillPanel} stroke={p.stroke} strokeWidth={2} />
          {/* Zenith OSR Radiator Grid */}
          <rect x={390} y={175} width={120} height={110} fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.4} />
          <line x1={390} y1={212} x2={510} y2={212} stroke={p.accent} strokeWidth={0.8} />
          <line x1={390} y1={248} x2={510} y2={248} stroke={p.accent} strokeWidth={0.8} />
          <text x={450} y={234} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">ZENITH OSR RADIATOR</text>

          {/* Dual Star Trackers 60 deg Cant */}
          <polygon points="395,145 380,115 410,115" fill={p.fillPanel} stroke={p.amber} strokeWidth={1.4} />
          <polygon points="505,145 490,115 520,115" fill={p.fillPanel} stroke={p.amber} strokeWidth={1.4} />

          {/* Forward Capture Ring Profile */}
          <rect x={375} y={118} width={150} height={17} fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.6} />

          {/* Aft Nozzle + X-Band Dish */}
          <polygon points="425,355 475,355 490,390 410,390" fill={p.fillPanel} stroke={p.amber} strokeWidth={1.5} />
          <circle cx={495} cy={325} r={16} fill={p.fillPanel} stroke={p.emerald} strokeWidth={1.4} />

          <DimensionLine x1={115} y1={205} x2={785} y2={205} label="9.40 m Span (3.70 m × 1.00 m per wing)" color={p.dim} offset={-110} />
          <DimensionLine x1={370} y1={135} x2={370} y2={355} label="2.45 m" color={p.dim} offset={-35} />
        </g>
      );

    case 5: // 05. Exploded Spacecraft Assembly
      return (
        <g>
          <line x1={80} y1={245} x2={820} y2={245} stroke={p.muted} strokeWidth={1} strokeDasharray="8 4 2 4" />

          {/* 1. Aft Propulsion Module */}
          <g transform="translate(110, 175)">
            <rect x={20} y={20} width={80} height={100} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.6} />
            <polygon points="20,48 -15,35 -15,105 20,92" fill={p.fillHighlight} stroke={p.amber} strokeWidth={1.5} />
            <text x={55} y={138} textAnchor="middle" fill={p.dim} fontSize={10} fontFamily="IBM Plex Mono">MOD-1: AFT PROP</text>
          </g>

          {/* 2. Central Thrust Tube + 4 Tanks */}
          <g transform="translate(275, 160)">
            <rect x={0} y={35} width={120} height={100} fill={p.fillHighlight} stroke={p.stroke} strokeWidth={1.8} />
            <rect x={15} y={5} width={40} height={30} rx={8} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.3} />
            <rect x={65} y={5} width={40} height={30} rx={8} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.3} />
            <rect x={15} y={135} width={40} height={30} rx={8} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.3} />
            <rect x={65} y={135} width={40} height={30} rx={8} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.3} />
            <text x={60} y={185} textAnchor="middle" fill={p.dim} fontSize={10} fontFamily="IBM Plex Mono">MOD-2: CORE + TANKS</text>
          </g>

          {/* 3. Removable Avionics Shear Panels */}
          <g transform="translate(450, 130)">
            <rect x={0} y={0} width={90} height={55} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.5} />
            <rect x={0} y={175} width={90} height={55} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.5} />
            <rect x={12} y={12} width={28} height={30} fill={p.fillHighlight} stroke={p.stroke} strokeWidth={1} />
            <rect x={48} y={12} width={28} height={30} fill={p.fillHighlight} stroke={p.stroke} strokeWidth={1} />
            <text x={45} y={248} textAnchor="middle" fill={p.dim} fontSize={10} fontFamily="IBM Plex Mono">MOD-3: AVIONICS PANELS</text>
          </g>

          {/* 4. Solar Array Wings */}
          <g transform="translate(455, 290)">
            <rect x={15} y={35} width={110} height={42} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.4} />
            <text x={70} y={92} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">MOD-4: ±Y WINGS</text>
          </g>

          {/* 5. Forward Capture Bulkhead + 7-DOF Arm */}
          <g transform="translate(615, 165)">
            <rect x={15} y={10} width={35} height={140} fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.8} />
            <rect x={50} y={18} width={14} height={14} fill={p.amber} />
            <rect x={50} y={128} width={14} height={14} fill={p.amber} />
            <polyline points="50,45 95,28 128,55 148,78" fill="none" stroke={p.emerald} strokeWidth={4} strokeLinecap="round" />
            <text x={60} y={172} textAnchor="middle" fill={p.dim} fontSize={10} fontFamily="IBM Plex Mono">MOD-5: CAPTURE ASSY</text>
          </g>
        </g>
      );

    case 6: // 06. Internal Subsystem Arrangement (Cutaway)
      return (
        <g>
          {/* Outer Bus Shell Cross-Section */}
          <rect x={170} y={115} width={560} height={260} fill="none" stroke={p.stroke} strokeWidth={2.5} />
          <rect x={178} y={123} width={544} height={244} fill={p.fillPanel} stroke={p.muted} strokeWidth={1} strokeDasharray="4 3" />

          {/* Central Structural Tube */}
          <rect x={235} y={175} width={185} height={140} fill={p.fillHighlight} stroke={p.stroke} strokeWidth={1.6} />
          <circle cx={290} cy={245} r={24} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.4} />
          <circle cx={355} cy={245} r={24} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.4} />
          <text x={322} y={248} textAnchor="middle" fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">2× He COPV</text>

          {/* 4× Propellant Tanks around Central Tube */}
          <rect x={245} y={128} width={75} height={38} rx={12} fill={p.fillThermal} stroke={p.amber} strokeWidth={1.4} />
          <text x={282} y={151} textAnchor="middle" fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">MMH-1</text>
          <rect x={335} y={128} width={75} height={38} rx={12} fill={p.fillThermal} stroke={p.amber} strokeWidth={1.4} />
          <text x={372} y={151} textAnchor="middle" fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">MON3-1</text>
          <rect x={245} y={324} width={75} height={38} rx={12} fill={p.fillThermal} stroke={p.amber} strokeWidth={1.4} />
          <text x={282} y={347} textAnchor="middle" fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">MON3-2</text>
          <rect x={335} y={324} width={75} height={38} rx={12} fill={p.fillThermal} stroke={p.amber} strokeWidth={1.4} />
          <text x={372} y={347} textAnchor="middle" fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">MMH-2</text>

          {/* Avionics & Reaction Wheel Bay */}
          <rect x={445} y={135} width={115} height={60} fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.4} />
          <text x={502} y={162} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">GR740 OBC A/B</text>
          <text x={502} y={177} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">+ Vision FPGA</text>

          <rect x={445} y={210} width={115} height={70} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.4} />
          <circle cx={475} cy={245} r={14} fill="none" stroke={p.emerald} strokeWidth={1.5} />
          <circle cx={525} cy={245} r={14} fill="none" stroke={p.emerald} strokeWidth={1.5} />
          <text x={502} y={272} textAnchor="middle" fill={p.emerald} fontSize={9} fontFamily="IBM Plex Mono">4× RW PYRAMID</text>

          <rect x={445} y={295} width={115} height={62} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.4} />
          <text x={502} y={324} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">48 Ah Li-Ion</text>
          <text x={502} y={339} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">+ PCDU</text>

          {/* Forward Sensor & Capture Electronics */}
          <rect x={580} y={135} width={125} height={222} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.4} />
          <text x={642} y={180} textAnchor="middle" fill={p.stroke} fontSize={10} fontFamily="IBM Plex Mono">S-Band / X-Band</text>
          <text x={642} y={240} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">3D LiDAR + LWIR</text>
          <text x={642} y={300} textAnchor="middle" fill={p.emerald} fontSize={10} fontFamily="IBM Plex Mono">Arm Motor Drive</text>
        </g>
      );

    case 7: // 07. Propulsion System Layout & P&ID
      return (
        <g>
          {/* He COPVs */}
          <circle cx={140} cy={155} r={24} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.6} />
          <text x={140} y={159} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">He-1</text>
          <circle cx={140} cy={225} r={24} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.6} />
          <text x={140} y={229} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">He-2</text>

          {/* Pressurant Manifold + Regulators */}
          <polyline points="164,155 215,155 215,225 164,225" fill="none" stroke={p.accent} strokeWidth={1.5} />
          <line x1={215} y1={190} x2={265} y2={190} stroke={p.accent} strokeWidth={1.5} />
          <polygon points="265,178 295,190 265,202" fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.4} />
          <text x={280} y={170} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">REG 310→18 bar</text>

          {/* Dual Check/Latch Valves */}
          <line x1={295} y1={190} x2={345} y2={190} stroke={p.accent} strokeWidth={1.5} />
          <polyline points="345,190 345,145 415,145" fill="none" stroke={p.amber} strokeWidth={1.5} />
          <polyline points="345,190 345,235 415,235" fill="none" stroke={p.emerald} strokeWidth={1.5} />
          <rect x={360} y={137} width={22} height={16} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.3} />
          <rect x={360} y={227} width={22} height={16} fill={p.fillPanel} stroke={p.emerald} strokeWidth={1.3} />

          {/* MMH & MON-3 PMD Tanks */}
          <rect x={415} y={115} width={95} height={58} rx={16} fill={p.fillThermal} stroke={p.amber} strokeWidth={1.6} />
          <text x={462} y={142} textAnchor="middle" fill={p.amber} fontSize={10} fontFamily="IBM Plex Mono">2× MMH</text>
          <text x={462} y={156} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">PMD Tanks</text>

          <rect x={415} y={208} width={95} height={58} rx={16} fill={p.fillHighlight} stroke={p.emerald} strokeWidth={1.6} />
          <text x={462} y={235} textAnchor="middle" fill={p.emerald} fontSize={10} fontFamily="IBM Plex Mono">2× MON-3</text>
          <text x={462} y={249} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">PMD Tanks</text>

          {/* Feed Lines to Main Engine & RCS */}
          <line x1={510} y1={144} x2={650} y2={144} stroke={p.amber} strokeWidth={1.8} />
          <line x1={510} y1={237} x2={650} y2={237} stroke={p.emerald} strokeWidth={1.8} />
          <polyline points="650,144 685,175" fill="none" stroke={p.amber} strokeWidth={1.8} />
          <polyline points="650,237 685,205" fill="none" stroke={p.emerald} strokeWidth={1.8} />

          {/* 420 N Main Engine */}
          <polygon points="685,175 725,175 755,155 755,225 725,205 685,205" fill={p.fillPanel} stroke={p.amber} strokeWidth={1.8} />
          <text x={720} y={194} textAnchor="middle" fill={p.amber} fontSize={10} fontFamily="IBM Plex Mono">420 N</text>

          {/* RCS Manifold Branch */}
          <line x1={580} y1={144} x2={580} y2={335} stroke={p.amber} strokeWidth={1.4} />
          <line x1={600} y1={237} x2={600} y2={355} stroke={p.emerald} strokeWidth={1.4} />
          <line x1={580} y1={335} x2={675} y2={335} stroke={p.amber} strokeWidth={1.4} />
          <line x1={600} y1={355} x2={675} y2={355} stroke={p.emerald} strokeWidth={1.4} />
          <rect x={675} y={315} width={95} height={58} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.5} />
          <text x={722} y={341} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">4×4 22 N RCS</text>
          <text x={722} y={356} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">16 Thrusters</text>
        </g>
      );

    default:
      return null;
  }
}
