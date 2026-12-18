export type DataClassification =
  | 'verified'
  | 'estimate'
  | 'assumption'
  | 'unknown';

export interface ClassificationMeta {
  key: DataClassification;
  label: string;
  symbol: string;
  description: string;
}

export interface MassBudgetItem {
  id: string;
  subsystem: string;
  component: string;
  cbeMassKg: number; // Current Best Estimate (kg)
  marginPct: number;
  maxExpectedKg: number; // CBE * (1 + marginPct/100)
  classification: DataClassification;
  basis: string;
}

export interface PowerBudgetItem {
  id: string;
  subsystem: string;
  nominalW: number;
  proxOpsPeakW: number;
  safeModeW: number;
  dutyCyclePct: number;
  classification: DataClassification;
  notes: string;
}

export interface SubsystemSpec {
  code: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I';
  title: string;
  summary: string;
  selectedArchitecture: string;
  trl: string;
  keyParameters: {
    label: string;
    value: string;
    unit: string;
    classification: DataClassification;
  }[];
  engineeringDetails: string[];
  limitationsAndGaps: string[];
  redundancyStrategy: string;
}

export interface MissionStage {
  index: number;
  name: string;
  altitudeRangeKm: string;
  durationEstimate: string;
  objectives: string[];
  requiredSubsystems: string[];
  maneuvers: string[];
  operationalRisks: string[];
  goNoGoConditions: string[];
  failureRecovery: string;
}

export interface TradeAlternative {
  name: string;
  heritageOrTrl: string;
  technicalPros: string[];
  technicalCons: string[];
  economicImpact: string;
  massPenalty: string;
  verdict: 'Selected Baseline' | 'Backup Option' | 'Rejected';
}

export interface TradeStudy {
  id: string;
  domain: string;
  decisionSummary: string;
  alternatives: TradeAlternative[];
  baselineJustification: string;
}

export interface FmeaRow {
  id: string;
  subsystem: string;
  failureMode: string;
  cause: string;
  localEffect: string;
  missionEffect: string;
  severity: 1 | 2 | 3 | 4 | 5;
  likelihood: 1 | 2 | 3 | 4 | 5;
  detectability: 1 | 2 | 3 | 4 | 5;
  mitigation: string;
  classification: DataClassification;
}

export interface BlueprintAnnotation {
  id: string;
  x: number;
  y: number;
  lx: number;
  ly: number;
  code: string;
  label: string;
  detail: string;
}

export interface BlueprintDefinition {
  id: number;
  code: string;
  title: string;
  category: 'Configuration' | 'Mechanical' | 'Electrical & Avionics' | 'Operations';
  scale: string;
  projection: string;
  summary: string;
  limitationsNote: string;
  annotations: BlueprintAnnotation[];
}

export interface ResearchQuestion {
  id: string;
  priority: 'Critical' | 'High' | 'Medium';
  domain: string;
  question: string;
  impactOnDesign: string;
  verificationMethod: string;
}

export interface VerificationItem {
  id: string;
  subsystem: string;
  requirement: string;
  method: 'Analysis' | 'Test' | 'Demonstration' | 'Inspection';
  facilityOrTool: string;
  passCriteria: string;
}

export interface TrlAssessmentItem {
  technology: string;
  subsystem: string;
  currentTrl: number;
  targetPdrTrl: number;
  heritageReference: string;
  closingPlan: string;
}
