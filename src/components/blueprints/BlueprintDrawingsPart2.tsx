import React from 'react';
import { CoMMarker, DimensionLine } from './BlueprintDrawingsPart1';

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

export function renderBlueprintPart2(id: number, darkSheet: boolean): React.ReactNode {
  const p = usePalette(darkSheet);

  switch (id) {
    case 8: // 08. Solar Panel Deployment Configuration
      return (
        <g>
          {/* Mode 1: Stowed inside Vega-C Fairing */}
          <g transform="translate(110, 125)">
            <path d="M 35 190 L 35 55 Q 85 5 135 55 L 135 190" fill="none" stroke={p.muted} strokeWidth={1.3} strokeDasharray="5 3" />
            <rect x={55} y={65} width={60} height={110} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.8} />
            <rect x={45} y={70} width={10} height={95} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.3} />
            <rect x={115} y={70} width={10} height={95} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.3} />
            <text x={85} y={215} textAnchor="middle" fill={p.dim} fontSize={10} fontFamily="IBM Plex Mono">MODE 1: STOWED</text>
            <text x={85} y={230} textAnchor="middle" fill={p.muted} fontSize={9} fontFamily="IBM Plex Mono">Ø 3.3 m Vega-C Fairing</text>
          </g>

          {/* Mode 2: Nominal Sun-Tracking Planar */}
          <g transform="translate(330, 145)">
            <rect x={100} y={50} width={60} height={95} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.8} />
            <rect x={10} y={72} width={90} height={50} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.4} />
            <line x1={40} y1={72} x2={40} y2={122} stroke={p.accent} strokeWidth={0.9} />
            <line x1={70} y1={72} x2={70} y2={122} stroke={p.accent} strokeWidth={0.9} />
            <rect x={160} y={72} width={90} height={50} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.4} />
            <line x1={190} y1={72} x2={190} y2={122} stroke={p.accent} strokeWidth={0.9} />
            <line x1={220} y1={72} x2={220} y2={122} stroke={p.accent} strokeWidth={0.9} />
            <text x={130} y={195} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">MODE 2: PLANAR TRACK</text>
            <text x={130} y={210} textAnchor="middle" fill={p.muted} fontSize={9} fontFamily="IBM Plex Mono">9.40 m · 1,620 W EOL</text>
          </g>

          {/* Mode 3: -35 deg Swept-Back Proximity Ops */}
          <g transform="translate(615, 145)">
            <rect x={75} y={40} width={60} height={95} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.8} />
            <polygon points="75,78 12,126 30,152 75,118" fill={p.fillSolar} stroke={p.emerald} strokeWidth={1.5} />
            <polygon points="135,78 198,126 180,152 135,118" fill={p.fillSolar} stroke={p.emerald} strokeWidth={1.5} />
            <path d="M 45 78 A 30 30 0 0 0 52 96" fill="none" stroke={p.amber} strokeWidth={1.4} />
            <text x={32} y={72} fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">-35°</text>
            <text x={105} y={195} textAnchor="middle" fill={p.emerald} fontSize={10} fontFamily="IBM Plex Mono">MODE 3: SWEPT PROX</text>
            <text x={105} y={210} textAnchor="middle" fill={p.muted} fontSize={9} fontFamily="IBM Plex Mono">-1.6 m Fore Clearance</text>
          </g>
        </g>
      );

    case 9: // 09. Capture Mechanism Detailed Drawing
      return (
        <g>
          {/* Chaser Forward Bulkhead (Left) */}
          <rect x={140} y={115} width={110} height={260} fill={p.fillPanel} stroke={p.stroke} strokeWidth={2} />
          <text x={195} y={248} textAnchor="middle" fill={p.dim} fontSize={10} fontFamily="IBM Plex Mono">CHASER FWD</text>

          {/* 3-Jaw Motorized Clamping Ring & Ballscrew Paws */}
          <rect x={250} y={120} width={45} height={250} fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.8} />
          {/* Upper Jaw */}
          <path d="M 295 135 L 485 135 L 505 162 L 475 162 L 465 148 L 295 148 Z" fill={p.fillThermal} stroke={p.amber} strokeWidth={1.6} />
          {/* Lower Jaw */}
          <path d="M 295 355 L 485 355 L 505 328 L 475 328 L 465 342 L 295 342 Z" fill={p.fillThermal} stroke={p.amber} strokeWidth={1.6} />

          {/* Ballscrew Linear Actuators */}
          <rect x={295} y={152} width={85} height={14} fill="none" stroke={p.amber} strokeWidth={1.2} strokeDasharray="3 2" />
          <rect x={295} y={324} width={85} height={14} fill="none" stroke={p.amber} strokeWidth={1.2} strokeDasharray="3 2" />

          {/* Pyro Emergency Separation Bolts */}
          <circle cx={265} cy={175} r={6} fill={p.amber} />
          <circle cx={265} cy={315} r={6} fill={p.amber} />

          {/* 7-DOF Arm Soft Grasp */}
          <polyline points="265,205 345,175 420,195 495,180" fill="none" stroke={p.emerald} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={265} cy={205} r={7} fill={p.stroke} />
          <circle cx={345} cy={175} r={7} fill={p.stroke} />
          <circle cx={420} cy={195} r={6} fill={p.stroke} />
          {/* Parallel Jaw End Effector */}
          <path d="M 495 180 L 530 165 L 530 175 L 508 180 L 530 188 L 530 198 Z" fill={p.emerald} stroke={p.stroke} strokeWidth={1} />

          {/* Target Envisat Aft LAR Flange (Right) */}
          <rect x={545} y={135} width={28} height={220} fill={p.fillHighlight} stroke={p.stroke} strokeWidth={2} />
          <rect x={515} y={160} width={30} height={18} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.6} />
          <rect x={515} y={312} width={30} height={18} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.6} />
          <rect x={573} y={115} width={150} height={260} fill={p.fillPanel} stroke={p.muted} strokeWidth={1.6} strokeDasharray="6 3" />
          <text x={648} y={240} textAnchor="middle" fill={p.stroke} fontSize={11} fontFamily="IBM Plex Mono">ENVISAT AFT</text>
          <text x={648} y={258} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">PAF 1194 / 1666 LAR</text>

          <DimensionLine x1={530} y1={160} x2={530} y2={330} label="Ø 1,666 mm Target LAR" color={p.accent} offset={-110} />
        </g>
      );

    case 10: // 10. Electrical Power Architecture
      return (
        <g>
          {/* Solar Wings */}
          <rect x={85} y={120} width={135} height={70} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.6} />
          <text x={152} y={150} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">2× 3J GaAs Wings</text>
          <text x={152} y={166} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">7.4 m² · 1,620 W EOL</text>

          {/* SADA Slip Rings */}
          <line x1={220} y1={155} x2={265} y2={155} stroke={p.accent} strokeWidth={2} />
          <circle cx={242} cy={155} r={8} fill={p.fillPanel} stroke={p.amber} strokeWidth={1.4} />

          {/* MPPT PCDU */}
          <rect x={265} y={105} width={150} height={110} fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.8} />
          <text x={340} y={142} textAnchor="middle" fill={p.accent} fontSize={11} fontFamily="IBM Plex Mono" fontWeight={600}>PCDU (MPPT)</text>
          <text x={340} y={160} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">28 V DC Regulated</text>
          <text x={340} y={175} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">Dual Bus A / B LCL</text>

          {/* Li-Ion Battery */}
          <line x1={340} y1={215} x2={340} y2={285} stroke={p.amber} strokeWidth={2} />
          <rect x={265} y={285} width={150} height={85} fill={p.fillThermal} stroke={p.amber} strokeWidth={1.6} />
          <text x={340} y={320} textAnchor="middle" fill={p.amber} fontSize={10} fontFamily="IBM Plex Mono" fontWeight={600}>8s6p Li-Ion Battery</text>
          <text x={340} y={338} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">48 Ah · 1,344 Wh</text>
          <text x={340} y={352} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">40% Nominal DoD</text>

          {/* Distribution Bus Bars */}
          <line x1={415} y1={140} x2={520} y2={140} stroke={p.accent} strokeWidth={2.5} />
          <line x1={415} y1={185} x2={475} y2={185} stroke={p.emerald} strokeWidth={2.5} />
          <polyline points="475,185 475,315 520,315" fill="none" stroke={p.emerald} strokeWidth={2.5} />

          {/* Essential Avionics Bus */}
          <rect x={520} y={95} width={275} height={115} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.5} />
          <text x={657} y={122} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono" fontWeight={600}>ESSENTIAL BUS A/B (LCL)</text>
          <text x={657} y={144} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">GR740 OBC (65 W) · Star Trackers/RW (95 W)</text>
          <text x={657} y={162} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">S-Band TT&C (38 W) · Survival Heaters (110 W)</text>
          <text x={657} y={182} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">Safe Mode Total: 320 W Continuous</text>

          {/* High-Power Payload/Actuator Bus */}
          <rect x={520} y={245} width={275} height={125} fill={p.fillPanel} stroke={p.emerald} strokeWidth={1.5} />
          <text x={657} y={272} textAnchor="middle" fill={p.emerald} fontSize={10} fontFamily="IBM Plex Mono" fontWeight={600}>PROX OPS & ACTUATOR BUS</text>
          <text x={657} y={295} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">3D LiDAR + LWIR + FPGA (245 W Peak)</text>
          <text x={657} y={313} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">7-DOF Arm + Clamp Ring (320 W Peak)</text>
          <text x={657} y={331} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">Propulsion Catalyst Heaters (140 W)</text>
          <text x={657} y={350} textAnchor="middle" fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">Combined Peak Load: 1,268 W</text>
        </g>
      );

    case 11: // 11. Communication Architecture
      return (
        <g>
          {/* OBC & Mass Memory */}
          <rect x={95} y={145} width={150} height={155} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.8} />
          <text x={170} y={190} textAnchor="middle" fill={p.stroke} fontSize={11} fontFamily="IBM Plex Mono" fontWeight={600}>Dual GR740 OBC</text>
          <text x={170} y={210} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">SpaceWire Cross-Strap</text>
          <rect x={115} y={230} width={110} height={45} fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.2} />
          <text x={170} y={257} textAnchor="middle" fill={p.accent} fontSize={9} fontFamily="IBM Plex Mono">256 GB Mass Memory</text>

          {/* S-Band Transponders */}
          <line x1={245} y1={175} x2={345} y2={145} stroke={p.accent} strokeWidth={1.8} />
          <rect x={345} y={100} width={175} height={100} fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.6} />
          <text x={432} y={130} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono" fontWeight={600}>Dual S-Band TT&C (5 W)</text>
          <text x={432} y={148} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">2.07 GHz Up / 2.25 GHz Down</text>
          <text x={432} y={164} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">64 kbps CMD / 256 kbps TLM</text>
          <text x={432} y={180} textAnchor="middle" fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">+ Hardware Reset Decoder</text>

          {/* X-Band High-Rate */}
          <line x1={245} y1={260} x2={345} y2={305} stroke={p.emerald} strokeWidth={1.8} />
          <rect x={345} y={255} width={175} height={95} fill={p.fillPanel} stroke={p.emerald} strokeWidth={1.6} />
          <text x={432} y={285} textAnchor="middle" fill={p.emerald} fontSize={10} fontFamily="IBM Plex Mono" fontWeight={600}>X-Band Payload Tx (15 W)</text>
          <text x={432} y={303} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">8.20 GHz · 8PSK @ 50 Mbps</text>
          <text x={432} y={321} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">LiDAR Point Clouds + Video</text>

          {/* Antennas & Ground Stations */}
          <line x1={520} y1={145} x2={605} y2={145} stroke={p.accent} strokeWidth={1.8} />
          <rect x={605} y={108} width={175} height={74} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.4} />
          <text x={692} y={140} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">4× S-Band Patches</text>
          <text x={692} y={158} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">Near-4π sr Coverage</text>

          <line x1={520} y1={302} x2={605} y2={302} stroke={p.emerald} strokeWidth={1.8} />
          <rect x={605} y={265} width={175} height={82} fill={p.fillPanel} stroke={p.emerald} strokeWidth={1.4} />
          <text x={692} y={295} textAnchor="middle" fill={p.emerald} fontSize={10} fontFamily="IBM Plex Mono">X-Band Gimbal Dish</text>
          <text x={692} y={313} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">KSAT Svalbard / Troll</text>
          <text x={692} y={331} textAnchor="middle" fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">+9.8 dB Link Margin</text>
        </g>
      );

    case 12: // 12. Thermal Control Architecture
      return (
        <g>
          {/* Propulsion Thermal Zone */}
          <rect x={95} y={120} width={190} height={155} fill={p.fillThermal} stroke={p.amber} strokeWidth={1.8} />
          <text x={190} y={150} textAnchor="middle" fill={p.amber} fontSize={10} fontFamily="IBM Plex Mono" fontWeight={600}>PROPULSION BAY</text>
          <text x={190} y={170} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">Band: +5 °C to +40 °C</text>
          <text x={190} y={188} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">20-Layer Aluminized MLI</text>
          <text x={190} y={206} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">MON-3 Freeze: -11 °C</text>
          <text x={190} y={236} textAnchor="middle" fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">Kapton Heaters (110–145 W)</text>

          {/* Avionics + Loop Heat Pipes */}
          <rect x={345} y={120} width={195} height={110} fill={p.fillHighlight} stroke={p.accent} strokeWidth={1.8} />
          <text x={442} y={150} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono" fontWeight={600}>AVIONICS & VISION FPGA</text>
          <text x={442} y={168} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">Max Dissipation: 850 W</text>
          <text x={442} y={186} textAnchor="middle" fill={p.emerald} fontSize={9} fontFamily="IBM Plex Mono">Ammonia Loop Heat Pipes →</text>

          {/* Battery Isolated Zone */}
          <rect x={345} y={260} width={195} height={95} fill={p.fillPanel} stroke={p.emerald} strokeWidth={1.6} />
          <text x={442} y={290} textAnchor="middle" fill={p.emerald} fontSize={10} fontFamily="IBM Plex Mono" fontWeight={600}>Li-ION BATTERY BAY</text>
          <text x={442} y={308} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">0 °C to +35 °C (G10 Standoffs)</text>
          <text x={442} y={326} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">Dedicated Trim Radiator</text>

          {/* OSR Radiators & Space Sink */}
          <line x1={540} y1={175} x2={605} y2={175} stroke={p.accent} strokeWidth={2.4} />
          <rect x={605} y={115} width={185} height={130} fill={p.fillPanel} stroke={p.accent} strokeWidth={1.8} />
          <text x={697} y={145} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono" fontWeight={600}>2.40 m² OSR RADIATORS</text>
          <text x={697} y={165} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">ε = 0.88 · α = 0.16</text>
          <text x={697} y={185} textAnchor="middle" fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">Hot Eq: +42.9 °C</text>
          <text x={697} y={203} textAnchor="middle" fill={p.emerald} fontSize={9} fontFamily="IBM Plex Mono">Cold Eq: -18.4 °C (Heaters)</text>

          {/* Orbital Loads Box */}
          <rect x={605} y={265} width={185} height={90} fill={p.fillPanel} stroke={p.muted} strokeWidth={1.2} strokeDasharray="4 3" />
          <text x={697} y={292} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">762 km SSO Environment:</text>
          <text x={697} y={310} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">Solar 1361 W/m² · IR 237 W/m²</text>
          <text x={697} y={328} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">Max Eclipse: 35.2 min</text>
        </g>
      );

    case 13: // 13. Spacecraft-Target Capture Configuration (Full Stack)
      return (
        <g>
          {/* Longitudinal Thrust/Stack Axis */}
          <line x1={80} y1={255} x2={825} y2={255} stroke={p.muted} strokeWidth={0.9} strokeDasharray="8 4 2 4" />

          {/* ORBITG-1 Chaser (2.45 m) */}
          <polygon points="150,238 175,228 175,282 150,272" fill={p.fillHighlight} stroke={p.amber} strokeWidth={1.6} />
          <rect x={175} y={215} width={95} height={80} fill={p.fillPanel} stroke={p.accent} strokeWidth={2} />
          <text x={222} y={259} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">ORBITG-1</text>

          {/* 3-Jaw LAR Rigid Clamp Joint */}
          <rect x={270} y={210} width={22} height={90} fill={p.fillThermal} stroke={p.amber} strokeWidth={2} />

          {/* Envisat Spacecraft (Scale ~26 m overall with booms & 14 m wing) */}
          <rect x={292} y={190} width={310} height={130} fill={p.fillPanel} stroke={p.stroke} strokeWidth={2} />
          {/* Envisat 14 m × 5 m Asymmetric Solar Wing (+Z) */}
          <rect x={395} y={58} width={115} height={132} fill={p.fillSolar} stroke={p.accent} strokeWidth={1.5} />
          <line x1={433} y1={58} x2={433} y2={190} stroke={p.accent} strokeWidth={0.8} />
          <line x1={471} y1={58} x2={471} y2={190} stroke={p.accent} strokeWidth={0.8} />
          <text x={452} y={128} textAnchor="middle" fill={p.accent} fontSize={9} fontFamily="IBM Plex Mono">14 m × 5 m Wing</text>

          {/* ASAR Radar Antenna & Forward Booms */}
          <rect x={320} y={320} width={220} height={24} fill={p.fillHighlight} stroke={p.dim} strokeWidth={1.4} />
          <text x={430} y={336} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">ASAR Antenna (10 m × 1.3 m)</text>
          <rect x={602} y={230} width={145} height={16} fill={p.fillPanel} stroke={p.stroke} strokeWidth={1.4} />
          <text x={674} y={222} textAnchor="middle" fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">DORIS / RA-2 Mast</text>

          {/* Combined Stack CoM (+3.12 m inside Envisat, shifted +0.28 m toward wing) */}
          <CoMMarker cx={448} cy={238} stroke={p.amber} label="Stack CoM (8,656 kg)" />

          {/* Thrust Vector Alignment Line */}
          <line x1={150} y1={255} x2={448} y2={238} stroke={p.amber} strokeWidth={1.5} strokeDasharray="4 3" />
          <text x={240} y={310} fill={p.amber} fontSize={9} fontFamily="IBM Plex Mono">420 N TVC Gimbal (~2.4° to CoM)</text>

          <DimensionLine x1={175} y1={365} x2={747} y2={365} label="Combined Stack Span: ~28.5 m" color={p.dim} offset={28} />
        </g>
      );

    case 14: // 14. Complete Mission Operational Sequence
      return (
        <g>
          {/* Earth Limb Arc at Bottom */}
          <path d="M 40 430 Q 450 325 860 430" fill="none" stroke={p.accent} strokeWidth={2.5} />
          <text x={450} y={405} textAnchor="middle" fill={p.accent} fontSize={10} fontFamily="IBM Plex Mono">EARTH ATMOSPHERE / SPOUA ENTRY INTERFACE (120 km → 65 km Perigee)</text>

          {/* Altitude Bands */}
          <line x1={60} y1={295} x2={840} y2={295} stroke={p.muted} strokeWidth={0.8} strokeDasharray="4 4" />
          <text x={72} y={288} fill={p.dim} fontSize={9} fontFamily="IBM Plex Mono">500 km LEOP</text>

          <line x1={60} y1={155} x2={840} y2={155} stroke={p.emerald} strokeWidth={1} strokeDasharray="6 3" />
          <text x={72} y={148} fill={p.emerald} fontSize={9} fontFamily="IBM Plex Mono">762 km SSO (ENVISAT ORBIT)</text>

          {/* Trajectory Curve */}
          <path
            d="M 110 345 C 145 295, 195 295, 225 275 C 265 245, 300 175, 355 170 L 580 155 C 660 155, 725 235, 785 370"
            fill="none"
            stroke={p.amber}
            strokeWidth={2.5}
          />

          {/* Stage Nodes */}
          {[
            { x: 110, y: 345, t: '1-2. Launch/LEOP' },
            { x: 245, y: 255, t: '3-4. Acq & Match' },
            { x: 355, y: 170, t: '5. Phasing (2 km)' },
            { x: 470, y: 162, t: '6-7. Safe Ellipse (20 m)' },
            { x: 580, y: 155, t: '8-9. Capture & Detumble' },
            { x: 750, y: 300, t: '10. SPOUA Deorbit' },
          ].map((n, i) => (
            <g key={i}>
              <circle cx={n.x} cy={n.y} r={6} fill={p.amber} stroke={p.stroke} strokeWidth={1.5} />
              <text x={n.x} y={n.y - 14} textAnchor="middle" fill={p.stroke} fontSize={9.5} fontFamily="IBM Plex Mono" fontWeight={600}>
                {n.t}
              </text>
            </g>
          ))}

          {/* Safety Ellipse Zoom Box */}
          <ellipse cx={470} cy={162} rx={36} ry={18} fill="none" stroke={p.accent} strokeWidth={1.2} strokeDasharray="3 2" />
        </g>
      );

    default:
      return null;
  }
}
