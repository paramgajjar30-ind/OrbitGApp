import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeOrbitalState,
  computeHohmannTransfer,
  computeInclinationChangeDv,
  computeSequentialPropellantBudget,
  computePowerAndSolarSizing,
  computeCaptureMechanics,
  computeThermalBalance,
  computeLinkBudget,
} from './calculations';

test('orbital state at Envisat ~762 km SSO matches physics', () => {
  const res = computeOrbitalState(762);
  // Circular velocity around 762 km is ~7.475 km/s, period ~100.1 min
  assert.ok(res.velocityMs > 7450 && res.velocityMs < 7500, `Expected ~7475 m/s, got ${res.velocityMs}`);
  assert.ok(res.periodMin > 99.5 && res.periodMin < 100.6, `Expected ~100.1 min, got ${res.periodMin}`);
});

test('Hohmann transfer 500 km to 762 km yields expected ~141.5 m/s total dv', () => {
  const res = computeHohmannTransfer(500, 762);
  assert.ok(res.dvTotalMs > 138 && res.dvTotalMs < 145, `Expected ~141.5 m/s, got ${res.dvTotalMs}`);
  assert.ok(res.transferTimeMin > 47 && res.transferTimeMin < 49);
});

test('Inclination change 0.5 deg at 762 km requires ~65 m/s', () => {
  const dv = computeInclinationChangeDv(762, 0.5);
  assert.ok(dv > 64 && dv < 67, `Expected ~65.2 m/s, got ${dv}`);
});

test('Sequential rocket equation for Envisat ADR matches physical propellant mass regime', () => {
  const res = computeSequentialPropellantBudget({
    chaserDryMassKg: 745,
    targetMassKg: 7911,
    insertionAltKm: 500,
    targetAltKm: 762,
    reentryPerigeeKm: 65,
    planeAndPhasingDvMs: 85,
    rendezvousDvMs: 45,
    targetSpinDegS: 2.5,
    targetMaxInertiaKgM2: 129000,
    rcsLeverArmM: 1.15,
    mainIspS: 315,
    rcsIspS: 225,
    gravityLossPct: 12,
    propellantMarginPct: 10,
  });

  // Ideal deorbit dv ~194.6 m/s -> with 12% gravity loss ~218 m/s
  assert.ok(res.idealDeorbitDvMs > 190 && res.idealDeorbitDvMs < 200);
  // Deorbit propellant on ~8656 kg stack should be ~600-660 kg
  assert.ok(res.propDeorbitKg > 590 && res.propDeorbitKg < 670, `Got ${res.propDeorbitKg}`);
  // Total chaser wet mass should be in Vega/Vega-C class (~1500 - 1850 kg)
  assert.ok(res.chaserWetMassKg > 1500 && res.chaserWetMassKg < 1900, `Got ${res.chaserWetMassKg}`);
  assert.ok(res.propellantMassFraction > 0.45 && res.propellantMassFraction < 0.65);
});

test('Power and solar array sizing handles worst-case LEO eclipse correctly', () => {
  const res = computePowerAndSolarSizing({
    orbitPeriodMin: 100.1,
    maxEclipseMin: 35.2,
    daylightLoadW: 920,
    eclipseLoadW: 680,
    cellEfficiencyPct: 29.5,
    missionLifeYears: 2.0,
    annualDegradationPct: 2.75,
    sunIncidenceDeg: 20,
    batteryDodLimitPct: 40,
    busVoltageV: 28,
  });
  assert.ok(res.requiredEolPowerW > 1400 && res.requiredEolPowerW < 1900);
  assert.ok(res.solarArrayAreaM2 > 5 && res.solarArrayAreaM2 < 9);
  assert.ok(res.batteryEnergyWh > 950 && res.batteryEnergyWh < 1400);
});

test('Capture mechanics calculates realistic LAR speed and CoM gimbal angle', () => {
  const res = computeCaptureMechanics({
    targetMassKg: 7911,
    chaserMassAtCaptureKg: 1450,
    targetSpinDegS: 2.5,
    larRadiusM: 0.833,
    solarPanelTipRadiusM: 14.5,
    targetMaxInertiaKgM2: 129000,
    rcsTorqueNm: 18,
    mainThrustN: 420,
    comLateralOffsetM: 0.28,
    chaserComToClampM: 1.35,
    targetComToClampM: 3.85,
  });
  // Panel tip speed at 2.5 deg/s * 14.5 m = ~0.63 m/s
  assert.ok(res.panelTipSpeedMs > 0.55 && res.panelTipSpeedMs < 0.70);
  // Stack CoM stays inside target side near clamp
  assert.ok(res.stackComFromClampM > 2.5 && res.stackComFromClampM < 3.6);
  // Thrust gimbal required < 5 deg
  assert.ok(res.thrustVectorGimbalDeg > 1.5 && res.thrustVectorGimbalDeg < 6.0);
});

test('Thermal equilibrium and RF link budget return valid margins', () => {
  const thermal = computeThermalBalance({
    radiatorAreaM2: 2.4,
    emissivity: 0.88,
    absorptivity: 0.16,
    internalDissipationHotW: 850,
    internalDissipationColdW: 260,
    sunIncidentFluxW: 350,
    earthIrWm2: 237,
    albedoFactor: 0.30,
    viewFactorEarth: 0.32,
  });
  assert.ok(thermal.hotTempC > 10 && thermal.hotTempC < 75);
  assert.ok(thermal.coldTempC < thermal.hotTempC);

  const link = computeLinkBudget({
    frequencyGhz: 2.25,
    altitudeKm: 762,
    minElevationDeg: 10,
    txPowerW: 5,
    txAntennaGainDbi: 4.5,
    txLossesDb: 1.8,
    rxGOverTDbK: 22.0,
    dataRateKbps: 256,
    requiredEbN0Db: 4.5,
    atmosphericAndPointingLossDb: 2.5,
  });
  assert.ok(link.slantRangeKm > 2100 && link.slantRangeKm < 2500);
  assert.ok(link.linkMarginDb > 3.0, `Expected positive margin > 3 dB, got ${link.linkMarginDb}`);
});
