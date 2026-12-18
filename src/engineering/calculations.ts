// Pure aerospace engineering calculation module (SI units throughout)
// Every equation, constant, and assumption is explicitly exposed for PDR traceability.

export const CONSTANTS = {
  MU_EARTH: 3.986004418e14, // m^3 / s^2 (WGS84 / EGM96)
  R_EARTH: 6371.0e3, // m (Mean Earth volumetric radius)
  G0: 9.80665, // m / s^2 (Standard gravity)
  SOLAR_CONSTANT: 1361.0, // W / m^2 (1 AU mean TSI)
  STEFAN_BOLTZMANN: 5.670374419e-8, // W / (m^2 * K^4)
  C_LIGHT: 2.99792458e8, // m / s
  BOLTZMANN_K: 1.380649e-23, // J / K
} as const;

export interface OrbitalStateResult {
  altitudeKm: number;
  radiusM: number;
  velocityMs: number;
  periodSec: number;
  periodMin: number;
  meanMotionRadS: number;
}

export function computeOrbitalState(altitudeKm: number): OrbitalStateResult {
  const radiusM = CONSTANTS.R_EARTH + altitudeKm * 1000;
  const velocityMs = Math.sqrt(CONSTANTS.MU_EARTH / radiusM);
  const periodSec = 2 * Math.PI * Math.sqrt(Math.pow(radiusM, 3) / CONSTANTS.MU_EARTH);
  const meanMotionRadS = Math.sqrt(CONSTANTS.MU_EARTH / Math.pow(radiusM, 3));
  return {
    altitudeKm,
    radiusM,
    velocityMs,
    periodSec,
    periodMin: periodSec / 60,
    meanMotionRadS,
  };
}

export interface HohmannResult {
  r1M: number;
  r2M: number;
  aTransferM: number;
  v1Ms: number;
  v2Ms: number;
  vt1Ms: number;
  vt2Ms: number;
  dv1Ms: number;
  dv2Ms: number;
  dvTotalMs: number;
  transferTimeMin: number;
}

export function computeHohmannTransfer(h1Km: number, h2Km: number): HohmannResult {
  const r1M = CONSTANTS.R_EARTH + h1Km * 1000;
  const r2M = CONSTANTS.R_EARTH + h2Km * 1000;
  const aTransferM = (r1M + r2M) / 2;

  const v1Ms = Math.sqrt(CONSTANTS.MU_EARTH / r1M);
  const v2Ms = Math.sqrt(CONSTANTS.MU_EARTH / r2M);

  const vt1Ms = Math.sqrt(CONSTANTS.MU_EARTH * (2 / r1M - 1 / aTransferM));
  const vt2Ms = Math.sqrt(CONSTANTS.MU_EARTH * (2 / r2M - 1 / aTransferM));

  const dv1Ms = Math.abs(vt1Ms - v1Ms);
  const dv2Ms = Math.abs(v2Ms - vt2Ms);
  const dvTotalMs = dv1Ms + dv2Ms;
  const transferTimeSec = Math.PI * Math.sqrt(Math.pow(aTransferM, 3) / CONSTANTS.MU_EARTH);

  return {
    r1M,
    r2M,
    aTransferM,
    v1Ms,
    v2Ms,
    vt1Ms,
    vt2Ms,
    dv1Ms,
    dv2Ms,
    dvTotalMs,
    transferTimeMin: transferTimeSec / 60,
  };
}

export function computeInclinationChangeDv(altitudeKm: number, deltaIncDeg: number): number {
  const { velocityMs } = computeOrbitalState(altitudeKm);
  const rad = (deltaIncDeg * Math.PI) / 180;
  return 2 * velocityMs * Math.sin(Math.abs(rad) / 2);
}

export interface MissionPropellantParams {
  chaserDryMassKg: number;
  targetMassKg: number;
  insertionAltKm: number;
  targetAltKm: number;
  reentryPerigeeKm: number;
  planeAndPhasingDvMs: number;
  rendezvousDvMs: number;
  targetSpinDegS: number;
  targetMaxInertiaKgM2: number;
  rcsLeverArmM: number;
  mainIspS: number;
  rcsIspS: number;
  gravityLossPct: number;
  propellantMarginPct: number;
}

export interface MissionPropellantResult {
  ascentHohmannDvMs: number;
  totalAscentPhasingDvMs: number;
  idealDeorbitDvMs: number;
  effectiveDeorbitDvMs: number;
  detumbleImpulseNs: number;
  propDeorbitKg: number;
  propDetumbleKg: number;
  propRendezvousKg: number;
  propAscentPhasingKg: number;
  propMarginAndResidualKg: number;
  totalPropellantKg: number;
  chaserWetMassKg: number;
  combinedStackAtDeorbitStartKg: number;
  propellantMassFraction: number;
}

export function computeSequentialPropellantBudget(
  params: MissionPropellantParams
): MissionPropellantResult {
  const ascentTransfer = computeHohmannTransfer(params.insertionAltKm, params.targetAltKm);
  const totalAscentPhasingDvMs = ascentTransfer.dvTotalMs + params.planeAndPhasingDvMs;

  // Deorbit burn: single impulsive lowering from circular targetAltKm to elliptical (targetAltKm x reentryPerigeeKm)
  const rA = CONSTANTS.R_EARTH + params.targetAltKm * 1000;
  const rP = CONSTANTS.R_EARTH + params.reentryPerigeeKm * 1000;
  const aDeorbit = (rA + rP) / 2;
  const vCirc = Math.sqrt(CONSTANTS.MU_EARTH / rA);
  const vApogeeDeorbit = Math.sqrt(CONSTANTS.MU_EARTH * (2 / rA - 1 / aDeorbit));
  const idealDeorbitDvMs = Math.max(0, vCirc - vApogeeDeorbit);
  const effectiveDeorbitDvMs = idealDeorbitDvMs * (1 + params.gravityLossPct / 100);

  const veMain = params.mainIspS * CONSTANTS.G0;
  const veRcs = params.rcsIspS * CONSTANTS.G0;

  // Backwards pass via Tsiolkovsky rocket equation
  // Step 4: Controlled Disposal (Combined Stack = Chaser Dry + Target Mass)
  const mStackPostDeorbit = params.chaserDryMassKg + params.targetMassKg;
  const propDeorbitKg = mStackPostDeorbit * (Math.exp(effectiveDeorbitDvMs / veMain) - 1);
  const combinedStackAtDeorbitStartKg = mStackPostDeorbit + propDeorbitKg;

  // Step 3: Post-capture detumbling & stabilization impulse (angular momentum H = I * omega)
  const omegaRadS = (params.targetSpinDegS * Math.PI) / 180;
  const angularMomentumNms = params.targetMaxInertiaKgM2 * omegaRadS;
  const detumbleImpulseNs = angularMomentumNms / Math.max(0.2, params.rcsLeverArmM);
  // Add 15% cosine/duty-cycle factor for coupled 3-axis nutation damping
  const propDetumbleKg = (detumbleImpulseNs * 1.15) / veRcs;

  // Step 2: Rendezvous & Proximity Operations (Chaser only before capture, carrying disposal + detumble fuel)
  const mChaserBeforeRendezvousBurnout = params.chaserDryMassKg + propDeorbitKg + propDetumbleKg;
  const propRendezvousKg =
    mChaserBeforeRendezvousBurnout * (Math.exp(params.rendezvousDvMs / veRcs) - 1);

  // Step 1: Orbit Transfer, RAAN/Plane Matching & Phasing (Chaser only, Main Engine)
  const mChaserBeforeAscentBurnout = mChaserBeforeRendezvousBurnout + propRendezvousKg;
  const propAscentPhasingKg =
    mChaserBeforeAscentBurnout * (Math.exp(totalAscentPhasingDvMs / veMain) - 1);

  const nominalPropellantKg =
    propDeorbitKg + propDetumbleKg + propRendezvousKg + propAscentPhasingKg;
  const propMarginAndResidualKg = nominalPropellantKg * (params.propellantMarginPct / 100);
  const totalPropellantKg = nominalPropellantKg + propMarginAndResidualKg;
  const chaserWetMassKg = params.chaserDryMassKg + totalPropellantKg;

  return {
    ascentHohmannDvMs: ascentTransfer.dvTotalMs,
    totalAscentPhasingDvMs,
    idealDeorbitDvMs,
    effectiveDeorbitDvMs,
    detumbleImpulseNs,
    propDeorbitKg,
    propDetumbleKg,
    propRendezvousKg,
    propAscentPhasingKg,
    propMarginAndResidualKg,
    totalPropellantKg,
    chaserWetMassKg,
    combinedStackAtDeorbitStartKg,
    propellantMassFraction: totalPropellantKg / chaserWetMassKg,
  };
}

export interface PowerSizingParams {
  orbitPeriodMin: number;
  maxEclipseMin: number;
  daylightLoadW: number;
  eclipseLoadW: number;
  cellEfficiencyPct: number;
  missionLifeYears: number;
  annualDegradationPct: number;
  sunIncidenceDeg: number;
  batteryDodLimitPct: number;
  busVoltageV: number;
}

export interface PowerSizingResult {
  sunlitMin: number;
  requiredEolPowerW: number;
  requiredBolPowerW: number;
  solarArrayAreaM2: number;
  batteryEnergyWh: number;
  batteryCapacityAh: number;
  eclipseEnergyWh: number;
}

export function computePowerAndSolarSizing(params: PowerSizingParams): PowerSizingResult {
  const sunlitMin = Math.max(1, params.orbitPeriodMin - params.maxEclipseMin);
  const xd = 0.85; // Direct path regulation & harness efficiency
  const xe = 0.65; // Battery charge-discharge roundtrip efficiency

  const tdHr = sunlitMin / 60;
  const teHr = params.maxEclipseMin / 60;

  // SMAD solar array power equation
  const requiredEolPowerW =
    (params.daylightLoadW * tdHr / xd + params.eclipseLoadW * teHr / xe) / tdHr;

  const lifeFactor = Math.pow(1 - params.annualDegradationPct / 100, params.missionLifeYears);
  const inherentDegradation = 0.77; // Packing factor, thermal loss (60 C), UV/coverglass
  const cosIncidence = Math.max(0.2, Math.cos((params.sunIncidenceDeg * Math.PI) / 180));

  const bolPowerDensityWm2 =
    CONSTANTS.SOLAR_CONSTANT * (params.cellEfficiencyPct / 100) * inherentDegradation * cosIncidence;
  const eolPowerDensityWm2 = bolPowerDensityWm2 * lifeFactor;

  const solarArrayAreaM2 = requiredEolPowerW / eolPowerDensityWm2;
  const requiredBolPowerW = solarArrayAreaM2 * bolPowerDensityWm2;

  const eclipseEnergyWh = params.eclipseLoadW * teHr;
  const transmissionEff = 0.90;
  const batteryEnergyWh = eclipseEnergyWh / ((params.batteryDodLimitPct / 100) * transmissionEff);
  const batteryCapacityAh = batteryEnergyWh / params.busVoltageV;

  return {
    sunlitMin,
    requiredEolPowerW,
    requiredBolPowerW,
    solarArrayAreaM2,
    batteryEnergyWh,
    batteryCapacityAh,
    eclipseEnergyWh,
  };
}

export interface CaptureMechanicsParams {
  targetMassKg: number;
  chaserMassAtCaptureKg: number;
  targetSpinDegS: number;
  larRadiusM: number;
  solarPanelTipRadiusM: number;
  targetMaxInertiaKgM2: number;
  rcsTorqueNm: number;
  mainThrustN: number;
  comLateralOffsetM: number;
  chaserComToClampM: number;
  targetComToClampM: number;
}

export interface CaptureMechanicsResult {
  larTangentialSpeedMs: number;
  panelTipSpeedMs: number;
  angularMomentumNms: number;
  detumbleTimeSec: number;
  detumbleTimeMin: number;
  stackComFromClampM: number;
  thrustVectorGimbalDeg: number;
  clampBendingMomentNm: number;
  synodicPeriodSec: number;
}

export function computeCaptureMechanics(params: CaptureMechanicsParams): CaptureMechanicsResult {
  const omega = (params.targetSpinDegS * Math.PI) / 180;
  const larTangentialSpeedMs = omega * params.larRadiusM;
  const panelTipSpeedMs = omega * params.solarPanelTipRadiusM;
  const angularMomentumNms = params.targetMaxInertiaKgM2 * omega;

  const detumbleTimeSec = angularMomentumNms / Math.max(0.1, params.rcsTorqueNm);
  const totalMass = params.targetMassKg + params.chaserMassAtCaptureKg;

  // CoM relative to clamp plane (+ into target, - into chaser)
  const stackComFromClampM =
    (params.targetMassKg * params.targetComToClampM -
      params.chaserMassAtCaptureKg * params.chaserComToClampM) /
    totalMass;

  // Distance from chaser main thruster (at aft end ~ 2.4 m from clamp) to stack CoM
  const thrusterToStackComM = Math.max(0.5, params.chaserComToClampM + 1.1 + stackComFromClampM);
  const thrustVectorGimbalDeg =
    (Math.atan2(params.comLateralOffsetM, thrusterToStackComM) * 180) / Math.PI;
  const clampBendingMomentNm = params.mainThrustN * params.comLateralOffsetM;
  const synodicPeriodSec = omega > 0 ? (2 * Math.PI) / omega : Infinity;

  return {
    larTangentialSpeedMs,
    panelTipSpeedMs,
    angularMomentumNms,
    detumbleTimeSec,
    detumbleTimeMin: detumbleTimeSec / 60,
    stackComFromClampM,
    thrustVectorGimbalDeg,
    clampBendingMomentNm,
    synodicPeriodSec,
  };
}

export interface ThermalBalanceParams {
  radiatorAreaM2: number;
  emissivity: number;
  absorptivity: number;
  internalDissipationHotW: number;
  internalDissipationColdW: number;
  sunIncidentFluxW: number;
  earthIrWm2: number;
  albedoFactor: number;
  viewFactorEarth: number;
}

export interface ThermalBalanceResult {
  hotTempK: number;
  hotTempC: number;
  coldTempK: number;
  coldTempC: number;
  hotHeatLoadW: number;
  coldHeatLoadW: number;
}

export function computeThermalBalance(params: ThermalBalanceParams): ThermalBalanceResult {
  // Radiator receives solar (worst hot angle), Earth IR, albedo, plus internal electronics dissipation
  const qEarthIr = params.radiatorAreaM2 * params.emissivity * params.earthIrWm2 * params.viewFactorEarth;
  const qAlbedo =
    params.radiatorAreaM2 *
    params.absorptivity *
    CONSTANTS.SOLAR_CONSTANT *
    params.albedoFactor *
    params.viewFactorEarth;
  const qSolar = params.radiatorAreaM2 * params.absorptivity * params.sunIncidentFluxW;

  const hotHeatLoadW = params.internalDissipationHotW + qEarthIr + qAlbedo + qSolar;
  const coldHeatLoadW = params.internalDissipationColdW + qEarthIr * 0.7;

  const denom = Math.max(1e-12, params.radiatorAreaM2 * params.emissivity * CONSTANTS.STEFAN_BOLTZMANN);
  const hotTempK = Math.pow(hotHeatLoadW / denom, 0.25);
  const coldTempK = Math.pow(coldHeatLoadW / denom, 0.25);

  return {
    hotTempK,
    hotTempC: hotTempK - 273.15,
    coldTempK,
    coldTempC: coldTempK - 273.15,
    hotHeatLoadW,
    coldHeatLoadW,
  };
}

export interface LinkBudgetParams {
  frequencyGhz: number;
  altitudeKm: number;
  minElevationDeg: number;
  txPowerW: number;
  txAntennaGainDbi: number;
  txLossesDb: number;
  rxGOverTDbK: number;
  dataRateKbps: number;
  requiredEbN0Db: number;
  atmosphericAndPointingLossDb: number;
}

export interface LinkBudgetResult {
  slantRangeKm: number;
  eirpDbw: number;
  fsplDb: number;
  receivedCOverN0DbHz: number;
  ebN0Db: number;
  linkMarginDb: number;
}

export function computeLinkBudget(params: LinkBudgetParams): LinkBudgetResult {
  const reKm = CONSTANTS.R_EARTH / 1000;
  const elRad = (params.minElevationDeg * Math.PI) / 180;
  // Exact spherical Earth slant range equation
  const slantRangeKm =
    Math.sqrt(
      Math.pow(reKm + params.altitudeKm, 2) - Math.pow(reKm * Math.cos(elRad), 2)
    ) -
    reKm * Math.sin(elRad);

  const slantRangeM = slantRangeKm * 1000;
  const freqHz = params.frequencyGhz * 1e9;
  const lambdaM = CONSTANTS.C_LIGHT / freqHz;

  const txPowerDbw = 10 * Math.log10(params.txPowerW);
  const eirpDbw = txPowerDbw + params.txAntennaGainDbi - params.txLossesDb;
  const fsplDb = 20 * Math.log10((4 * Math.PI * slantRangeM) / lambdaM);
  const kDbw = 10 * Math.log10(CONSTANTS.BOLTZMANN_K); // -228.6 dBW/(K*Hz)

  const receivedCOverN0DbHz =
    eirpDbw - fsplDb - params.atmosphericAndPointingLossDb + params.rxGOverTDbK - kDbw;
  const bitRateDbHz = 10 * Math.log10(params.dataRateKbps * 1000);
  const ebN0Db = receivedCOverN0DbHz - bitRateDbHz;
  const linkMarginDb = ebN0Db - params.requiredEbN0Db;

  return {
    slantRangeKm,
    eirpDbw,
    fsplDb,
    receivedCOverN0DbHz,
    ebN0Db,
    linkMarginDb,
  };
}
