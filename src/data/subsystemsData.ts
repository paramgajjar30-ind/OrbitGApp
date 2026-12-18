import { SubsystemSpec } from '../engineering/types';

export const SUBSYSTEMS: SubsystemSpec[] = [
  {
    code: 'A',
    title: 'Primary Spacecraft Structure',
    summary:
      'Octagonal CFRP/Aluminum-honeycomb bus built around a central 1194 mm load-bearing thrust cylinder to survive Vega-C launch vibration and carry combined-stack axial/bending loads during Envisat deorbit.',
    selectedArchitecture: 'Central 1194 mm Al-7075/CFRP Thrust Tube + 8 Shear Panels + Aft Clamping Bulkhead',
    trl: 'TRL 8 (Bus) / TRL 6 (Combined-Stack Load Path)',
    keyParameters: [
      { label: 'Stowed Envelope (L × W × H)', value: '2.45 × 1.85 × 1.85', unit: 'm', classification: 'estimate' },
      { label: 'Deployed Span (Solar Tips)', value: '9.40', unit: 'm', classification: 'estimate' },
      { label: 'Primary Structural Dry Mass (CBE)', value: '178.0', unit: 'kg', classification: 'estimate' },
      { label: 'Launch Adapter Interface', value: '1194 mm Clampband', unit: 'ISO', classification: 'verified' },
      { label: 'Chaser Dry CoM (from Aft Plane)', value: '1.18 ± 0.04', unit: 'm', classification: 'estimate' },
      { label: 'Combined Stack CoM Shift', value: '+3.12 (inside target)', unit: 'm from clamp', classification: 'estimate' },
    ],
    engineeringDetails: [
      'Central thrust cylinder manufactured from M55J CFRP skin over 5056 aluminum honeycomb core directly transfers main engine thrust (420 N) and Vega-C launch loads (6.0 g axial, 2.5 g lateral) without bending moments in secondary equipment panels.',
      'Forward capture bulkhead integrates a 3-point titanium ring interface designed to mate directly to Envisat’s aft Ariane 5 Launch Adapter Ring (LAR) after the robotic arm arrests relative rotation.',
      'Removable honeycomb shear panels house electronics boxes on internal heat-pipe plates for modular AIT (Assembly, Integration, and Testing).',
    ],
    limitationsAndGaps: [
      'Envisat’s exact aft LAR thickness, fastener clearance, and possible protruding MLI flaps cannot be confirmed from public mission archives alone; local structural FEM requires ESA design drawings.',
      'Combined-stack first bending mode could drop below 2.5 Hz if the clamp pre-load is insufficient, coupling with the 420 N deorbit engine control loop.',
    ],
    redundancyStrategy: 'Dual-load-path titanium fittings at all primary joints; fail-safe mechanical latches on capture bulkhead.',
  },
  {
    code: 'B',
    title: 'Propulsion Subsystem',
    summary:
      'Dual-mode storable bipropellant system (MMH / MON-3) combining a single gimballed 420 N main engine for orbit transfer and controlled deorbit with 16× 22 N RCS thrusters for rendezvous and 3-axis detumbling.',
    selectedArchitecture: '420 N Gimballed MMH/MON-3 Main Engine + 16× 22 N Bipropellant RCS (4 Clusters of 4)',
    trl: 'TRL 9 (Thrusters/Tanks) / TRL 7 (2-Axis Gimbal Under Stack CoM Uncertainty)',
    keyParameters: [
      { label: 'Main Engine Vacuum Thrust', value: '420', unit: 'N', classification: 'verified' },
      { label: 'Main Engine Specific Impulse (Isp)', value: '315', unit: 's', classification: 'verified' },
      { label: 'RCS Specific Impulse (Pulsed)', value: '225 – 285', unit: 's', classification: 'estimate' },
      { label: 'Propellant / Oxidizer', value: 'MMH / MON-3', unit: 'Hypergolic', classification: 'verified' },
      { label: 'Total Propellant Loaded (incl. 10% margin)', value: '848', unit: 'kg', classification: 'estimate' },
      { label: 'Main Engine Gimbal Authority', value: '±6.0', unit: 'deg (2-axis)', classification: 'assumption' },
    ],
    engineeringDetails: [
      'Four identical surface-tension Propellant Management Device (PMD) titanium tanks (2× MMH, 2× MON-3, ~240 L each) arranged symmetrically around the central thrust tube to minimize CoM lateral migration during propellant depletion.',
      'Helium pressurization via two carbon-overwrapped pressure vessels (COPV, 310 bar) regulated down to 18 bar feed pressure for pressure-fed main burns and blowdown fallback.',
      'Four RCS thruster pods mounted on cantilevered outriggers at 1.15 m radial moment arm provide pure force-couple capability (zero parasitic Δv during attitude detumbling) and 6-DOF proximity translation.',
    ],
    limitationsAndGaps: [
      'Electric propulsion (Hall/ion) was rejected for the deorbit phase because low thrust (~0.1–0.3 N) spirals Envisat slowly through the crowded 760–500 km LEO shell for months and cannot target a controlled SPOUA ocean reentry corridor.',
      'Hypergolic MMH/MON-3 requires strict ground-handling safety protocols and continuous thermal conditioning above +5 °C (MON-3 freezes at -11 °C).',
    ],
    redundancyStrategy: 'Dual-string isolation latch valves, redundant check valves, dual-coil solenoid thruster valves, and 16-thruster layout allowing full 6-DOF control after any single thruster failure.',
  },
  {
    code: 'C',
    title: 'Electrical Power Subsystem (EPS)',
    summary:
      'Regulated 28 V DC bus powered by two single-axis canted triple-junction GaAs solar wings (7.4 m² total) and a 48 Ah Li-Ion battery sized for worst-case 35.2 min LEO sun-synchronous eclipses.',
    selectedArchitecture: '28 V Regulated Bus + 2× Triple-Junction GaAs Wings (7.4 m²) + 1,344 Wh Li-Ion Pack',
    trl: 'TRL 9 (Cells/Batteries) / TRL 8 (PCDU)',
    keyParameters: [
      { label: 'Required EOL Array Power', value: '1,620', unit: 'W', classification: 'estimate' },
      { label: 'Solar Array Area (2 Wings)', value: '7.40', unit: 'm²', classification: 'estimate' },
      { label: 'Cell Efficiency (BOL)', value: '29.5', unit: '% (3J GaAs)', classification: 'verified' },
      { label: 'Battery Capacity (8s6p Li-Ion)', value: '1,344 (48 Ah @ 28 V)', unit: 'Wh', classification: 'estimate' },
      { label: 'Nominal Eclipse Depth of Discharge', value: '≤ 40', unit: '%', classification: 'assumption' },
      { label: 'Proximity Ops Peak Bus Load', value: '1,268', unit: 'W', classification: 'estimate' },
    ],
    engineeringDetails: [
      'Two 3-panel fold-out solar wings mounted on ±Y Solar Array Drive Assemblies (SADA) allow continuous sun-tracking during phasing while locking in a swept-back (-35°) configuration during proximity operations to avoid fouling Envisat’s 14 m solar wing.',
      'Power Conditioning and Distribution Unit (PCDU) provides Maximum Power Point Tracking (MPPT) across 6 independent array strings and solid-state current limiters (LCLs) on all avionics and actuator rails.',
    ],
    limitationsAndGaps: [
      'Proximity operations at Envisat’s aft LAR place ORBITG in partial self-shadowing and target-reflected stray light; SADA rotation must be paused immediately before capture to prevent dynamic structural coupling.',
    ],
    redundancyStrategy: 'Dual-bus A/B power distribution to critical OBC, GNC, and S-band transponders; modular battery string isolation against single-cell thermal runaway.',
  },
  {
    code: 'D',
    title: 'Guidance, Navigation & Control (GNC)',
    summary:
      'Multi-tier sensor suite bridging absolute orbital navigation (>150 km to 2 km) and uncooperative 6-DOF relative pose estimation (2 km to contact) via optical cameras, thermal IR, and 3D scanning LiDAR.',
    selectedArchitecture: 'Dual Star Trackers + FOG IMU + Multi-GNSS + Narrow/Wide Optical + Thermal LWIR + 3D LiDAR',
    trl: 'TRL 8 (Absolute GNC) / TRL 6 (Autonomous Uncooperative 6-DOF Pose Fusion)',
    keyParameters: [
      { label: 'Star Trackers (2× Optical Head)', value: '≤ 5 arcsec (3σ)', unit: 'cross-boresight', classification: 'verified' },
      { label: 'IMU (Fiber-Optic Gyro)', value: '0.015', unit: 'deg/√hr ARW', classification: 'verified' },
      { label: '3D Scanning / Flash LiDAR Range', value: '2,000 → 1.0', unit: 'm', classification: 'estimate' },
      { label: 'Thermal LWIR Camera (8–14 µm)', value: '640 × 512', unit: 'px (eclipse ops)', classification: 'verified' },
      { label: 'Reaction Wheels (4× Pyramidal)', value: '25 N·m·s / 0.25 N·m', unit: 'each', classification: 'verified' },
      { label: 'Relative Position Knowledge (<10 m)', value: '< 0.03 (3σ)', unit: 'm', classification: 'assumption' },
    ],
    engineeringDetails: [
      'Far-range angles-only navigation (150 km → 2 km) uses narrow-FOV visible camera against star background to refine Envisat’s cross-track and along-track orbit uncertainty prior to ground confirmation.',
      'Mid- and close-range navigation (<2 km) switches to fused 3D LiDAR point clouds matched via Iterative Closest Point (ICP) against a known Envisat CAD mesh, corroborated by thermal LWIR during 35-minute orbital eclipses.',
      'Four reaction wheels arranged in a skewed pyramid absorb cyclic disturbance torques during inspection without expending RCS propellant, desaturating via magnetorquers in phasing orbit.',
    ],
    limitationsAndGaps: [
      'High-reflectance MLI blankets and specular solar cells on Envisat induce LiDAR multipath returns and camera saturation near zero solar phase angle; multi-spectral fusion (LWIR + LiDAR) is mandatory.',
      'GNSS carrier-phase differential (CDGNSS) cannot be used because Envisat is unpowered and broadcasts no GNSS telemetry.',
    ],
    redundancyStrategy: 'Cold-redundant IMU, dual star trackers oriented 60° apart to prevent simultaneous solar/Earth blinding, and dual independent optical/LiDAR channels.',
  },
  {
    code: 'E',
    title: 'Autonomous Intelligence & Relative Trajectory Control',
    summary:
      'Onboard relative state estimator, passive-safe trajectory planner, and collision avoidance monitor designed so the chaser remains on naturally diverging drift orbits in any thrust failure before final clamp.',
    selectedArchitecture: 'Multiplicative EKF + Tube-Based MPC + Passive-Safe Walking Safety Ellipses',
    trl: 'TRL 5–6 (Requires High-Fidelity HIL & Dynamic Air-Bearing Validation)',
    keyParameters: [
      { label: 'Relative State Filter Rate', value: '10', unit: 'Hz (EKF/UKF)', classification: 'assumption' },
      { label: 'Target Inertia Estimation Window', value: '3 – 5', unit: 'tumble cycles', classification: 'estimate' },
      { label: 'Passive Abort Drift Guarantee', value: '≥ 24', unit: 'hr collision-free', classification: 'assumption' },
      { label: 'CAM Trigger Latency', value: '< 200', unit: 'ms', classification: 'assumption' },
      { label: 'Safe Hold-Point Stand-Offs', value: '2,000 / 250 / 50 / 20', unit: 'm', classification: 'estimate' },
    ],
    engineeringDetails: [
      'During the 50 m and 20 m inspection orbits, the autonomous estimator solves Euler’s rigid-body equations on-orbit to extract Envisat’s principal inertia ratios and instantaneous angular momentum vector.',
      'Approaches execute along passive-safe eccentric/inclination-separated relative orbits (walking safety ellipse / teardrop holding points) so loss of propulsion causes natural cross-track clearance rather than impact.',
      'Autonomous Collision Avoidance Maneuver (CAM) monitors time-to-closest-approach (TCA) and relative velocity vector independently of the primary GNC planner via a dedicated safety monitor.',
    ],
    limitationsAndGaps: [
      'Autonomous classification of damaged or unlatched appendages (e.g., bent S-band antenna booms) cannot rely purely on nominal 2002 pre-launch CAD models; anomaly segmentation from 3D point clouds must be validated.',
    ],
    redundancyStrategy: 'Hardware-isolated Safety Supervisor Monitor triggers hardwired abort sequence (15 N·s retrograde radial-away pulse) if keep-out-zone corridor is violated.',
  },
  {
    code: 'F',
    title: 'Capture Mechanism Subsystem',
    summary:
      'Hybrid 7-DOF robotic manipulator + 3-jaw retractable LAR clamping ring. The arm captures and dampens Envisat’s LAR rim softly, then retracts to lock the target rigid against the chaser’s structural 3-point clamp ring.',
    selectedArchitecture: '7-DOF Fault-Tolerant Arm (Soft Capture) + 3-Jaw Motorized LAR Clamp Ring (Rigid Lock)',
    trl: 'TRL 5 (Arm-to-Clamp Handoff on Uncooperative LAR)',
    keyParameters: [
      { label: 'Robotic Arm Reach', value: '2.65', unit: 'm (7-DOF)', classification: 'estimate' },
      { label: 'End-Effector Gripper Span', value: '180 (LAR flange)', unit: 'mm jaw', classification: 'estimate' },
      { label: 'Rigid Clamp Diameter', value: '1,666 / 1,194', unit: 'mm dual-adaptable', classification: 'assumption' },
      { label: 'Max Capture Spin Rate Envelope', value: '≤ 3.5 (goal 5.0)', unit: 'deg/s', classification: 'estimate' },
      { label: 'Rigid Stack Bending Capacity', value: '≥ 18.0', unit: 'kN·m', classification: 'assumption' },
    ],
    engineeringDetails: [
      'Phase 1 (Soft Capture): Chaser matches Envisat’s instantaneous LAR angular velocity vector (synchronized station-keeping at 1.8 m standoff); the 7-DOF arm with impedance/admittance control grasps the exposed LAR flange.',
      'Phase 2 (Compliance & Damping): Active joint torque control absorbs residual contact momentum (<200 N peak contact force) to prevent exciting low-frequency whip modes in Envisat’s 14 m solar array.',
      'Phase 3 (Rigidization): Arm retracts Envisat onto three deployable capture paws around the chaser’s forward structural ring, engaging pre-loaded motorized ballscrews to form a stiff structural joint for the 420 N deorbit burns.',
    ],
    limitationsAndGaps: [
      'If Envisat’s tumble rate exceeds ~4–5°/s or exhibits severe high-nutation coning, synchronized robotic arm tracking approaches propellant and actuator torque limits.',
      'Uncooperative LAR flange may have umbilical separation remnants or thermal blanket obstructions at specific clock angles, requiring optical inspection of the entire 360° ring before selecting grasp coordinates.',
    ],
    redundancyStrategy: 'Dual-winding brushless DC joint actuators, mechanical slip clutches on wrist pitch/yaw, and pyrotechnic emergency release bolts if capture stalls mid-latch (to allow chaser separation).',
  },
  {
    code: 'G',
    title: 'Communication Subsystem',
    summary:
      'Dual-band CCSDS RF architecture combining omnidirectional S-band TT&C for all-attitude commandability with a high-rate X-band downlink for LiDAR point clouds and real-time proximity inspection video.',
    selectedArchitecture: 'Dual S-Band Transponders (4× Patch Antennas) + X-Band 50 Mbps Downlink',
    trl: 'TRL 9',
    keyParameters: [
      { label: 'S-Band Uplink / Downlink', value: '2.07 / 2.25', unit: 'GHz (CCSDS)', classification: 'verified' },
      { label: 'S-Band Data Rate', value: '64 kbps cmd / 256 kbps tlm', unit: 'BPSK/QPSK', classification: 'verified' },
      { label: 'X-Band Payload Downlink', value: '8.20 GHz @ 50 Mbps', unit: '8PSK', classification: 'verified' },
      { label: 'RF Output Power (S / X)', value: '5.0 / 15.0', unit: 'W', classification: 'estimate' },
      { label: 'Ground Network', value: 'KSAT Svalbard + Troll + Kiruna', unit: 'Polar SSO', classification: 'verified' },
    ],
    engineeringDetails: [
      'Four S-band hemispherical patch antennas arranged on opposing corners provide near-4π steradian spherical coverage, guaranteeing command reception even during tumbling detumble phases.',
      'Polar ground stations (Svalbard 78°N, Troll 72°S) provide contact almost every 100-minute orbit (8–11 min passes) for high-cadence telemetry review before Go/No-Go commits.',
    ],
    limitationsAndGaps: [
      'Continuous real-time human-in-the-loop teleoperation during capture is impossible due to 85-minute inter-pass gaps unless geostationary relay (EDRS / Ka-band) is added; therefore proximity capture MUST be autonomous onboard.',
    ],
    redundancyStrategy: 'Cross-strapped dual S-band transponders in hot-standby RX mode; hardware command decoder capable of resetting hung OBC independently.',
  },
  {
    code: 'H',
    title: 'Thermal Control Subsystem (TCS)',
    summary:
      'Passive MLI and Optical Solar Reflector (OSR) radiators paired with variable-conductance heat pipes and thermostat-controlled survival heaters to maintain hypergolic propellants and Li-Ion cells within strict operational limits.',
    selectedArchitecture: '20-Layer Aluminized Kapton MLI + 2.4 m² OSR Radiators + Ammonia Loop Heat Pipes',
    trl: 'TRL 8–9',
    keyParameters: [
      { label: 'OSR Radiator Area', value: '2.40', unit: 'm² (ε=0.88, α=0.16)', classification: 'estimate' },
      { label: 'Propellant Tank Survival Range', value: '+5 to +40', unit: '°C (MON-3 freeze -11 °C)', classification: 'verified' },
      { label: 'Li-Ion Battery Operating Range', value: '0 to +35', unit: '°C', classification: 'verified' },
      { label: 'Worst-Case Hot Radiator Equilibrium', value: '+42.9', unit: '°C (calculated)', classification: 'estimate' },
      { label: 'Worst-Case Cold Equilibrium', value: '-18.4 (heaters active >+5)', unit: '°C', classification: 'estimate' },
    ],
    engineeringDetails: [
      'Dedicated cold-biased OSR radiators on the anti-sun (±Y / zenith) faces reject peak 850 W internal dissipation from vision FPGA, reaction wheels, and capture actuators.',
      'Kapton film heaters with dual-series solid-state relays protect propellant lines, thruster catalyst beds, and tanks during 35.2 min eclipses and cold attitudes during target synchronization.',
    ],
    limitationsAndGaps: [
      'Once docked to Envisat, chaser orientation is dictated by the target’s spin axis during detumble, exposing normally shaded radiators to direct solar illumination for multi-minute cycles.',
    ],
    redundancyStrategy: 'Dual primary/redundant heater circuits with independent mechanical thermostats and software thermistor voting.',
  },
  {
    code: 'I',
    title: 'Onboard Computing & Fault Management',
    summary:
      'Dual-redundant radiation-hardened flight computer (LEON4 / GR740) handling mission management and GNC, paired with a space-grade FPGA vision co-processor and an independent hardware FDIR safety watchdog.',
    selectedArchitecture: 'Dual GR740 Quad-Core LEON4 OBC + Kintex UltraScale Vision FPGA + Hardwired FDIR Supervisor',
    trl: 'TRL 8 (OBC) / TRL 6 (Space-Qualified Vision FPGA)',
    keyParameters: [
      { label: 'Primary Flight Processor', value: 'GR740 Quad LEON4', unit: '250 MHz Rad-Hard', classification: 'verified' },
      { label: 'Vision Co-Processor', value: 'XQRKU060 FPGA', unit: 'Rad-Tolerant', classification: 'verified' },
      { label: 'Flight Software Architecture', value: 'cFS / RTEMS-SMP', unit: 'Partitioned ARINC-653', classification: 'estimate' },
      { label: 'SEU Scrubbing & EDAC', value: 'BCH / TMR + Watchdog', unit: '100 krad TID', classification: 'verified' },
      { label: 'Onboard Mass Memory', value: '256', unit: 'GB NAND Flash (RAID)', classification: 'verified' },
    ],
    engineeringDetails: [
      'Time- and space-partitioned RTOS isolates deterministic 10 Hz GNC control loops from lower-priority image processing and telemetry compression tasks.',
      'Independent Failure Detection, Isolation, and Recovery (FDIR) supervisor monitors bus voltages, thruster valve currents, keep-out-zone range, and processor heartbeats, executing autonomous CAM abort if primary OBC freezes.',
    ],
    limitationsAndGaps: [
      'High-rate 3D LiDAR point-cloud matching and neural/feature-based target pose tracking require rigorous worst-case execution time (WCET) certification on FPGA prior to Flight Readiness Review.',
    ],
    redundancyStrategy: 'Hot/cold-spare OBC failover (<1.5 s switchover) via SpaceWire cross-strap matrix; separate non-programmable FPGA abort state machine.',
  },
];
