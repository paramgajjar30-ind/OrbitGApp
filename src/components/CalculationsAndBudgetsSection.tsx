import React, { useMemo, useState } from 'react';
import { MASS_BUDGET_ITEMS, POWER_BUDGET_ITEMS } from '../data/pdrOverviewData';
import {
  computeCaptureMechanics,
  computeHohmannTransfer,
  computeLinkBudget,
  computeOrbitalState,
  computePowerAndSolarSizing,
  computeSequentialPropellantBudget,
  computeThermalBalance,
} from '../engineering/calculations';
import { DataClassification } from '../engineering/types';
import { ClassificationTag } from './ClassificationBadge';
import { RotateCcw } from 'lucide-react';

const BASELINE = {
  targetMassKg: 7911,
  reentryPerigeeKm: 65,
  mainIspS: 315,
  targetSpinDegS: 2.5,
  daylightLoadW: 920,
  eclipseLoadW: 680,
  radiatorAreaM2: 2.4,
  sBandDataRateKbps: 256,
};

export function CalculationsAndBudgetsSection() {
  const [targetMassKg, setTargetMassKg] = useState(BASELINE.targetMassKg);
  const [reentryPerigeeKm, setReentryPerigeeKm] = useState(BASELINE.reentryPerigeeKm);
  const [mainIspS, setMainIspS] = useState(BASELINE.mainIspS);
  const [targetSpinDegS, setTargetSpinDegS] = useState(BASELINE.targetSpinDegS);
  const [daylightLoadW, setDaylightLoadW] = useState(BASELINE.daylightLoadW);
  const [eclipseLoadW, setEclipseLoadW] = useState(BASELINE.eclipseLoadW);
  const [radiatorAreaM2, setRadiatorAreaM2] = useState(BASELINE.radiatorAreaM2);
  const [sBandDataRateKbps, setSBandDataRateKbps] = useState(BASELINE.sBandDataRateKbps);

  const [classFilter, setClassFilter] = useState<'all' | DataClassification>('all');

  const cbeDryTotal = useMemo(
    () => MASS_BUDGET_ITEMS.reduce((acc, item) => acc + item.cbeMassKg, 0),
    []
  );
  const maxDryTotal = useMemo(
    () => MASS_BUDGET_ITEMS.reduce((acc, item) => acc + item.maxExpectedKg, 0),
    []
  );

  const orbitEnvisat = useMemo(() => computeOrbitalState(762), []);
  const hohmannAscent = useMemo(() => computeHohmannTransfer(500, 762), []);

  const propResult = useMemo(
    () =>
      computeSequentialPropellantBudget({
        chaserDryMassKg: maxDryTotal,
        targetMassKg,
        insertionAltKm: 500,
        targetAltKm: 762,
        reentryPerigeeKm,
        planeAndPhasingDvMs: 85,
        rendezvousDvMs: 45,
        targetSpinDegS,
        targetMaxInertiaKgM2: 129000,
        rcsLeverArmM: 1.15,
        mainIspS,
        rcsIspS: 225,
        gravityLossPct: 12,
        propellantMarginPct: 10,
      }),
    [maxDryTotal, targetMassKg, reentryPerigeeKm, targetSpinDegS, mainIspS]
  );

  const powerResult = useMemo(
    () =>
      computePowerAndSolarSizing({
        orbitPeriodMin: orbitEnvisat.periodMin,
        maxEclipseMin: 35.2,
        daylightLoadW,
        eclipseLoadW,
        cellEfficiencyPct: 29.5,
        missionLifeYears: 2.0,
        annualDegradationPct: 2.75,
        sunIncidenceDeg: 20,
        batteryDodLimitPct: 40,
        busVoltageV: 28,
      }),
    [orbitEnvisat.periodMin, daylightLoadW, eclipseLoadW]
  );

  const captureResult = useMemo(
    () =>
      computeCaptureMechanics({
        targetMassKg,
        chaserMassAtCaptureKg: maxDryTotal + propResult.propDeorbitKg + propResult.propDetumbleKg,
        targetSpinDegS,
        larRadiusM: 0.833,
        solarPanelTipRadiusM: 14.5,
        targetMaxInertiaKgM2: 129000,
        rcsTorqueNm: 18,
        mainThrustN: 420,
        comLateralOffsetM: 0.28,
        chaserComToClampM: 1.27,
        targetComToClampM: 3.85,
      }),
    [targetMassKg, maxDryTotal, propResult.propDeorbitKg, propResult.propDetumbleKg, targetSpinDegS]
  );

  const thermalResult = useMemo(
    () =>
      computeThermalBalance({
        radiatorAreaM2,
        emissivity: 0.88,
        absorptivity: 0.16,
        internalDissipationHotW: 850,
        internalDissipationColdW: 260,
        sunIncidentFluxW: 350,
        earthIrWm2: 237,
        albedoFactor: 0.3,
        viewFactorEarth: 0.32,
      }),
    [radiatorAreaM2]
  );

  const linkResult = useMemo(
    () =>
      computeLinkBudget({
        frequencyGhz: 2.25,
        altitudeKm: 762,
        minElevationDeg: 10,
        txPowerW: 5,
        txAntennaGainDbi: 4.5,
        txLossesDb: 1.8,
        rxGOverTDbK: 22.0,
        dataRateKbps: sBandDataRateKbps,
        requiredEbN0Db: 4.5,
        atmosphericAndPointingLossDb: 2.5,
      }),
    [sBandDataRateKbps]
  );

  const powerTotals = useMemo(() => {
    const nom = POWER_BUDGET_ITEMS.reduce((a, b) => a + b.nominalW, 0);
    const peak = POWER_BUDGET_ITEMS.reduce((a, b) => a + b.proxOpsPeakW, 0);
    const safe = POWER_BUDGET_ITEMS.reduce((a, b) => a + b.safeModeW, 0);
    const avg = POWER_BUDGET_ITEMS.reduce(
      (a, b) => a + b.nominalW * (b.dutyCyclePct / 100),
      0
    );
    return { nom, peak, safe, avg };
  }, []);

  const filteredMass =
    classFilter === 'all'
      ? MASS_BUDGET_ITEMS
      : MASS_BUDGET_ITEMS.filter((m) => m.classification === classFilter);
  const filteredPower =
    classFilter === 'all'
      ? POWER_BUDGET_ITEMS
      : POWER_BUDGET_ITEMS.filter((p) => p.classification === classFilter);

  const resetBaseline = () => {
    setTargetMassKg(BASELINE.targetMassKg);
    setReentryPerigeeKm(BASELINE.reentryPerigeeKm);
    setMainIspS(BASELINE.mainIspS);
    setTargetSpinDegS(BASELINE.targetSpinDegS);
    setDaylightLoadW(BASELINE.daylightLoadW);
    setEclipseLoadW(BASELINE.eclipseLoadW);
    setRadiatorAreaM2(BASELINE.radiatorAreaM2);
    setSBandDataRateKbps(BASELINE.sBandDataRateKbps);
  };

  return (
    <div className="space-y-10">
      {/* Header & Interactive Sensitivity Controls */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-mono text-slate-500">
              Section 05 &amp; 07 · Parametric Physics &amp; Classified Budgets
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mt-1">
              Engineering Calculations, Sensitivity Workbench &amp; Mass/Power Budgets
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              Adjust mission assumptions below to inspect live Tsiolkovsky propellant staging, solar/battery sizing, capture angular momentum, thermal equilibrium, and RF link margins in SI units.
            </p>
          </div>
          <button
            type="button"
            onClick={resetBaseline}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Baseline
          </button>
        </div>

        {/* Interactive Parameter Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-700">Envisat Mass (m_target)</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">{targetMassKg} kg</span>
            </div>
            <input
              type="range"
              min={7600}
              max={8211}
              step={25}
              value={targetMassKg}
              onChange={(e) => setTargetMassKg(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-700">Target Spin Rate (ω)</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">{targetSpinDegS.toFixed(1)} °/s</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={5.0}
              step={0.1}
              value={targetSpinDegS}
              onChange={(e) => setTargetSpinDegS(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-700">Main Engine Isp</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">{mainIspS} s</span>
            </div>
            <input
              type="range"
              min={225}
              max={325}
              step={5}
              value={mainIspS}
              onChange={(e) => setMainIspS(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-700">Reentry Perigee (h_p)</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">{reentryPerigeeKm} km</span>
            </div>
            <input
              type="range"
              min={45}
              max={120}
              step={5}
              value={reentryPerigeeKm}
              onChange={(e) => setReentryPerigeeKm(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-700">Daylight Bus Load</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">{daylightLoadW} W</span>
            </div>
            <input
              type="range"
              min={600}
              max={1400}
              step={20}
              value={daylightLoadW}
              onChange={(e) => setDaylightLoadW(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-700">Eclipse Bus Load</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">{eclipseLoadW} W</span>
            </div>
            <input
              type="range"
              min={400}
              max={1000}
              step={20}
              value={eclipseLoadW}
              onChange={(e) => setEclipseLoadW(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-700">OSR Radiator Area</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">{radiatorAreaM2.toFixed(1)} m²</span>
            </div>
            <input
              type="range"
              min={1.4}
              max={3.6}
              step={0.1}
              value={radiatorAreaM2}
              onChange={(e) => setRadiatorAreaM2(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-700">S-Band Downlink Rate</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">{sBandDataRateKbps} kbps</span>
            </div>
            <input
              type="range"
              min={64}
              max={1024}
              step={64}
              value={sBandDataRateKbps}
              onChange={(e) => setSBandDataRateKbps(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>
        </div>

        {/* Live Output KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mt-6 pt-5 border-t border-slate-200">
          <div>
            <div className="text-xs font-mono text-slate-500">Chaser Dry Mass (Max Exp)</div>
            <div className="text-xl font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
              {maxDryTotal.toFixed(1)} <span className="text-xs text-slate-500">kg</span>
            </div>
          </div>
          <div>
            <div className="text-xs font-mono text-slate-500">Total Propellant Req.</div>
            <div className="text-xl font-mono font-semibold text-blue-700 tabular-nums mt-0.5" data-testid="calc-propellant">
              {propResult.totalPropellantKg.toFixed(1)} <span className="text-xs text-slate-500">kg</span>
            </div>
          </div>
          <div>
            <div className="text-xs font-mono text-slate-500">Chaser Wet Mass</div>
            <div className="text-xl font-mono font-semibold text-slate-900 tabular-nums mt-0.5" data-testid="calc-wetmass">
              {propResult.chaserWetMassKg.toFixed(1)} <span className="text-xs text-slate-500">kg</span>
            </div>
          </div>
          <div>
            <div className="text-xs font-mono text-slate-500">Solar Area / Battery</div>
            <div className="text-xl font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
              {powerResult.solarArrayAreaM2.toFixed(2)} <span className="text-xs text-slate-500">m²</span> · {powerResult.batteryEnergyWh.toFixed(0)} <span className="text-xs text-slate-500">Wh</span>
            </div>
          </div>
          <div>
            <div className="text-xs font-mono text-slate-500">Hot Rad / S-Band Margin</div>
            <div className="text-xl font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
              {thermalResult.hotTempC.toFixed(1)} <span className="text-xs text-slate-500">°C</span> · +{linkResult.linkMarginDb.toFixed(1)} <span className="text-xs text-slate-500">dB</span>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Equation Derivations Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Orbital Transfer & Sequential Rocket Equation */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div>
            <div className="text-xs font-mono text-blue-700 font-semibold">Derivation 01</div>
            <h3 className="text-lg font-semibold text-slate-900">
              Orbital Transfers &amp; Sequential Rocket Equation
            </h3>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-md p-3 font-mono text-xs text-slate-800 space-y-1 overflow-x-auto">
            <div>v_circ = √(μ / r),   μ = 3.986004×10¹⁴ m³/s²,   R_E = 6,371 km</div>
            <div>Δv_Hohmann = |v_t1 − v_1| + |v_2 − v_t2|   (500 → 762 km)</div>
            <div>m_prop,k = m_final,k · [ exp(Δv_k / (I_sp · g₀)) − 1 ]</div>
          </div>
          <div className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
            <p>
              <strong>762 km Target State:</strong> v_circ = <span className="font-mono font-semibold text-slate-900">{orbitEnvisat.velocityMs.toFixed(1)} m/s</span>, orbital period T = <span className="font-mono font-semibold text-slate-900">{orbitEnvisat.periodMin.toFixed(2)} min</span>, mean motion n = <span className="font-mono font-semibold text-slate-900">{(orbitEnvisat.meanMotionRadS * 1000).toFixed(4)}×10⁻³ rad/s</span>.
            </p>
            <p>
              <strong>Backwards Staging (Mass Jump at Capture):</strong> Because Envisat ({targetMassKg} kg) is added prior to disposal, the deorbit burn ({propResult.effectiveDeorbitDvMs.toFixed(1)} m/s incl. +12% finite-burn gravity loss from {propResult.idealDeorbitDvMs.toFixed(1)} m/s ideal) dominates fuel mass:
            </p>
          </div>
          <div className="overflow-x-auto border border-slate-200 rounded-md">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-2 px-3">Burn Phase</th>
                  <th className="py-2 px-3">Δv / Impulse</th>
                  <th className="py-2 px-3">Propellant</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                <tr>
                  <td className="py-2 px-3 font-sans text-slate-800">1. Ascent + Phasing (500→762 km)</td>
                  <td className="py-2 px-3">{hohmannAscent.dvTotalMs.toFixed(1)} + 85 = {propResult.totalAscentPhasingDvMs.toFixed(1)} m/s</td>
                  <td className="py-2 px-3 font-semibold text-slate-900">{propResult.propAscentPhasingKg.toFixed(1)} kg</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-sans text-slate-800">2. Rendezvous &amp; Prox Ops (RCS)</td>
                  <td className="py-2 px-3">45.0 m/s (Isp 225 s)</td>
                  <td className="py-2 px-3 font-semibold text-slate-900">{propResult.propRendezvousKg.toFixed(1)} kg</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-sans text-slate-800">3. Post-Capture Detumble (H = I·ω)</td>
                  <td className="py-2 px-3">{propResult.detumbleImpulseNs.toFixed(0)} N·s</td>
                  <td className="py-2 px-3 font-semibold text-slate-900">{propResult.propDetumbleKg.toFixed(1)} kg</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-sans text-slate-800">4. Combined Stack Deorbit ({reentryPerigeeKm} km)</td>
                  <td className="py-2 px-3">{propResult.effectiveDeorbitDvMs.toFixed(1)} m/s (Isp {mainIspS} s)</td>
                  <td className="py-2 px-3 font-semibold text-blue-700">{propResult.propDeorbitKg.toFixed(1)} kg</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-sans text-slate-800">5. Residuals &amp; Margin (+10%)</td>
                  <td className="py-2 px-3">PMD unusable + reserve</td>
                  <td className="py-2 px-3 font-semibold text-slate-900">{propResult.propMarginAndResidualKg.toFixed(1)} kg</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. Solar Array, Battery & Power Sizing */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div>
            <div className="text-xs font-mono text-blue-700 font-semibold">Derivation 02</div>
            <h3 className="text-lg font-semibold text-slate-900">
              Power Generation, Solar Array &amp; Battery Sizing
            </h3>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-md p-3 font-mono text-xs text-slate-800 space-y-1 overflow-x-auto">
            <div>P_sa,EOL = (P_d · T_d / X_d + P_e · T_e / X_e) / T_d   (X_d=0.85, X_e=0.65)</div>
            <div>A_sa = P_sa,EOL / (1361 · η_cell · I_d · cos(θ) · (1 − deg)^L)</div>
            <div>C_batt = (P_e · T_e) / (DoD_max · η_trans · V_bus)</div>
          </div>
          <div className="text-xs text-slate-600 space-y-2 leading-relaxed">
            <p>
              <strong>Orbit Lighting:</strong> T_orbit = <span className="font-mono font-semibold text-slate-900">{orbitEnvisat.periodMin.toFixed(1)} min</span>, worst-case T_eclipse = <span className="font-mono font-semibold text-slate-900">35.2 min</span>, sunlit T_d = <span className="font-mono font-semibold text-slate-900">{powerResult.sunlitMin.toFixed(1)} min</span>.
            </p>
            <p>
              <strong>Required Array Output:</strong> EOL Power = <span className="font-mono font-semibold text-slate-900">{powerResult.requiredEolPowerW.toFixed(0)} W</span> (BOL = <span className="font-mono font-semibold text-slate-900">{powerResult.requiredBolPowerW.toFixed(0)} W</span>) at η = 29.5% 3J GaAs, 20° incidence, 2.75%/yr LEO radiation degradation over 2 years → <span className="font-mono font-semibold text-blue-700">{powerResult.solarArrayAreaM2.toFixed(2)} m²</span>.
            </p>
            <p>
              <strong>Li-Ion Storage (28 V Bus, 40% DoD):</strong> Eclipse energy = <span className="font-mono font-semibold text-slate-900">{powerResult.eclipseEnergyWh.toFixed(0)} Wh</span> → Sized pack capacity = <span className="font-mono font-semibold text-blue-700">{powerResult.batteryEnergyWh.toFixed(0)} Wh ({powerResult.batteryCapacityAh.toFixed(1)} Ah)</span>.
            </p>
          </div>
        </div>

        {/* 3. Relative Motion, Tumble Dynamics & Structural Loads */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div>
            <div className="text-xs font-mono text-blue-700 font-semibold">Derivation 03</div>
            <h3 className="text-lg font-semibold text-slate-900">
              Relative Motion, Capture Kinematics &amp; Stack Loads
            </h3>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-md p-3 font-mono text-xs text-slate-800 space-y-1 overflow-x-auto">
            <div>v_tan = ω · r,   H = I_target · ω,   t_detumble = H / τ_RCS</div>
            <div>x_CoM,stack = (m_t · x_t − m_c · x_c) / (m_t + m_c)</div>
            <div>θ_gimbal = atan(e_lat / L_thruster→CoM),   M_clamp = F_main · e_lat</div>
          </div>
          <div className="text-xs text-slate-600 space-y-2 leading-relaxed">
            <p>
              <strong>Target Tip Speeds (at ω = {targetSpinDegS.toFixed(1)} °/s):</strong> LAR Flange (r = 0.833 m) moves at <span className="font-mono font-semibold text-slate-900">{captureResult.larTangentialSpeedMs.toFixed(3)} m/s</span>; 14 m Solar Wing tip (r = 14.5 m) sweeps at <span className="font-mono font-semibold text-rose-700">{captureResult.panelTipSpeedMs.toFixed(2)} m/s</span>.
            </p>
            <p>
              <strong>Momentum &amp; Detumble Time:</strong> Angular momentum H = <span className="font-mono font-semibold text-slate-900">{captureResult.angularMomentumNms.toFixed(0)} N·m·s</span> (assuming I_max = 129,000 kg·m²). At 18 N·m pure-couple RCS torque, detumbling requires <span className="font-mono font-semibold text-blue-700">{captureResult.detumbleTimeMin.toFixed(1)} min</span> continuous equivalent burn.
            </p>
            <p>
              <strong>Stack CoM &amp; Clamp Bending:</strong> Combined CoM shifts to <span className="font-mono font-semibold text-slate-900">+{captureResult.stackComFromClampM.toFixed(2)} m</span> inside Envisat. Assuming ±0.28 m lateral asymmetry, 420 N TVC requires <span className="font-mono font-semibold text-slate-900">{captureResult.thrustVectorGimbalDeg.toFixed(2)}°</span> gimbal (within ±6° limit) and induces <span className="font-mono font-semibold text-slate-900">{captureResult.clampBendingMomentNm.toFixed(1)} N·m</span> static bending (plus dynamic modal factor).
            </p>
          </div>
        </div>

        {/* 4. Thermal Balance & RF Link Budget */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div>
            <div className="text-xs font-mono text-blue-700 font-semibold">Derivation 04</div>
            <h3 className="text-lg font-semibold text-slate-900">
              Thermal Equilibrium &amp; S-Band Communication Link Budget
            </h3>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-md p-3 font-mono text-xs text-slate-800 space-y-1 overflow-x-auto">
            <div>T_rad = [ (Q_int + Q_IR + Q_albedo + Q_sun) / (ε · σ · A_rad) ]^(1/4)</div>
            <div>FSPL = 20·log10(4π·d / λ),   E_b/N_0 = EIRP − FSPL − L_atm + G/T − k − 10·log10(R_b)</div>
          </div>
          <div className="text-xs text-slate-600 space-y-2 leading-relaxed">
            <p>
              <strong>Radiator Equilibrium (A = {radiatorAreaM2.toFixed(1)} m², ε = 0.88, α = 0.16):</strong> Worst-case hot load ({thermalResult.hotHeatLoadW.toFixed(0)} W) yields <span className="font-mono font-semibold text-amber-700">+{thermalResult.hotTempC.toFixed(1)} °C</span>; eclipse cold load ({thermalResult.coldHeatLoadW.toFixed(0)} W) drops to <span className="font-mono font-semibold text-blue-700">{thermalResult.coldTempC.toFixed(1)} °C</span> (heaters maintain tanks &gt; +5 °C).
            </p>
            <p>
              <strong>S-Band Downlink (2.25 GHz, 10° Min Elevation):</strong> Slant range d = <span className="font-mono font-semibold text-slate-900">{linkResult.slantRangeKm.toFixed(0)} km</span>, FSPL = <span className="font-mono font-semibold text-slate-900">{linkResult.fsplDb.toFixed(1)} dB</span>, EIRP = <span className="font-mono font-semibold text-slate-900">{linkResult.eirpDbw.toFixed(1)} dBW</span>. At {sBandDataRateKbps} kbps into KSAT ground station (G/T = 22 dB/K), received E_b/N_0 = <span className="font-mono font-semibold text-slate-900">{linkResult.ebN0Db.toFixed(1)} dB</span> → Margin = <span className={`font-mono font-semibold ${linkResult.linkMarginDb >= 3 ? 'text-emerald-700' : 'text-rose-700'}`}>+{linkResult.linkMarginDb.toFixed(1)} dB</span> (threshold ≥ 3.0 dB).
            </p>
          </div>
        </div>
      </section>

      {/* Classification Filter for Mass & Power Tables */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <h3 className="text-xl font-semibold text-slate-900">
          Classified System Mass &amp; Power Budgets
        </h3>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(['all', 'verified', 'estimate', 'assumption', 'unknown'] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setClassFilter(tier)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                classFilter === tier
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tier === 'all' ? 'All Tiers' : tier.charAt(0).toUpperCase() + tier.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Mass Budget Table */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-base font-semibold text-slate-900">
              Table 7.1 — Spacecraft Mass Budget (SI Kilograms)
            </h4>
            <p className="text-xs text-slate-500">
              Dry mass includes component maturity margins per ECSS-E-ST-10C; propellant mass dynamically linked to physics model above.
            </p>
          </div>
          <div className="text-xs font-mono text-slate-700 tabular-nums">
            Dry CBE: <strong>{cbeDryTotal.toFixed(1)} kg</strong> · Wet Mass: <strong>{propResult.chaserWetMassKg.toFixed(1)} kg</strong>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-mono text-slate-600">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Subsystem &amp; Component</th>
                <th className="py-3 px-4 text-right">CBE (kg)</th>
                <th className="py-3 px-4 text-right">Margin</th>
                <th className="py-3 px-4 text-right">Max Exp (kg)</th>
                <th className="py-3 px-4">Classification</th>
                <th className="py-3 px-4">Basis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredMass.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/60">
                  <td className="py-3 px-4 font-mono text-xs text-slate-500">{row.id}</td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-slate-900">{row.subsystem}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{row.component}</div>
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-800">
                    {row.cbeMassKg.toFixed(1)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-500">
                    {row.marginPct}%
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                    {row.maxExpectedKg.toFixed(1)}
                  </td>
                  <td className="py-3 px-4">
                    <ClassificationTag type={row.classification} />
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600 max-w-xs">{row.basis}</td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-semibold border-t-2 border-slate-200">
                <td className="py-3 px-4 font-mono text-xs" colSpan={2}>
                  TOTAL CHASER DRY MASS (All Subsystems + System Reserve)
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums">{cbeDryTotal.toFixed(1)}</td>
                <td className="py-3 px-4 text-right font-mono tabular-nums">12.4%</td>
                <td className="py-3 px-4 text-right font-mono tabular-nums">{maxDryTotal.toFixed(1)}</td>
                <td className="py-3 px-4" colSpan={2}>
                  <ClassificationTag type="estimate" />
                </td>
              </tr>
              <tr className="bg-blue-50/50 font-semibold border-t border-slate-200">
                <td className="py-3 px-4 font-mono text-xs" colSpan={2}>
                  PROPELLANT LOADED (MMH / MON-3 + 10% Residual/Margin)
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums">—</td>
                <td className="py-3 px-4 text-right font-mono tabular-nums">10%</td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-blue-800">
                  {propResult.totalPropellantKg.toFixed(1)}
                </td>
                <td className="py-3 px-4" colSpan={2}>
                  <ClassificationTag type="estimate" />
                </td>
              </tr>
              <tr className="bg-slate-900 text-white font-semibold">
                <td className="py-3.5 px-4 font-mono text-xs" colSpan={2}>
                  TOTAL CHASER WET LAUNCH MASS (Vega-C SSO Target ≤ 2,100 kg)
                </td>
                <td className="py-3.5 px-4 text-right font-mono tabular-nums" colSpan={3}>
                  {propResult.chaserWetMassKg.toFixed(1)} kg
                </td>
                <td className="py-3.5 px-4 text-xs font-mono text-emerald-300" colSpan={2}>
                  Mass Fraction: {(propResult.propellantMassFraction * 100).toFixed(1)}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Power Budget Table */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-base font-semibold text-slate-900">
              Table 7.2 — Spacecraft Power Budget (Watts @ 28 V Regulated Bus)
            </h4>
            <p className="text-xs text-slate-500">
              Array generates 1,620 W EOL (2,110 W BOL); 20% system power margin maintained over orbital average load.
            </p>
          </div>
          <div className="text-xs font-mono text-slate-700 tabular-nums">
            Nominal: <strong>{powerTotals.nom} W</strong> · Prox Peak: <strong>{powerTotals.peak} W</strong> · Safe: <strong>{powerTotals.safe} W</strong>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-mono text-slate-600">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Subsystem</th>
                <th className="py-3 px-4 text-right">Nominal (W)</th>
                <th className="py-3 px-4 text-right">Prox Peak (W)</th>
                <th className="py-3 px-4 text-right">Safe Mode (W)</th>
                <th className="py-3 px-4 text-right">Duty</th>
                <th className="py-3 px-4">Classification</th>
                <th className="py-3 px-4">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredPower.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/60">
                  <td className="py-3 px-4 font-mono text-xs text-slate-500">{row.id}</td>
                  <td className="py-3 px-4 font-medium text-slate-900">{row.subsystem}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">{row.nominalW}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-blue-700">
                    {row.proxOpsPeakW}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600">{row.safeModeW}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-500">{row.dutyCyclePct}%</td>
                  <td className="py-3 px-4">
                    <ClassificationTag type={row.classification} />
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600 max-w-xs">{row.notes}</td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-semibold border-t-2 border-slate-200">
                <td className="py-3 px-4 font-mono text-xs" colSpan={2}>
                  TOTAL BUS LOAD (Unmargined / +20% PDR System Margin on Nominal)
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums">
                  {powerTotals.nom} W ({Math.round(powerTotals.nom * 1.2)} W)
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-blue-800">
                  {powerTotals.peak} W
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums">{powerTotals.safe} W</td>
                <td className="py-3 px-4 text-right font-mono tabular-nums">
                  {Math.round(powerTotals.avg)} W avg
                </td>
                <td className="py-3 px-4" colSpan={2}>
                  <ClassificationTag type="estimate" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
