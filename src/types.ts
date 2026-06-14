export enum UserRole {
  PATIENT = "PATIENT",
  DOCTOR = "DOCTOR",
  ADMIN = "ADMIN",
}

export interface PatientProfile {
  id: string;
  fullName: string;
  age: number;
  bloodGroup: string;
  allergies: string[];
  chronicConditions: string[];
  currentMedications: string[];
  lastConsultation: string;
  gender: string;
  height: string;
  weight: string;
}

export interface OTPRecord {
  code: string;
  expiresInSeconds: number;
  generatedAt: string;
  accessHistory: {
    doctorName: string;
    accessedAt: string;
    granted: boolean;
  }[];
}

export interface MedicalRecordFile {
  id: string;
  fileName: string;
  category: "Prescription" | "Lab Report" | "MRI" | "CT Scan" | "X-Ray" | "Ultrasound" | "Discharge Summary" | "Vaccination Record";
  uploadDate: string;
  bodyPart: "Brain" | "Heart" | "Lungs" | "Kidneys" | "Abdomen" | "Bones" | "Limbs" | "Systemic" | "Other";
  size: string;
  confidence?: string;
  extractedText?: string;
  interpretation?: string;
  hotspotColor?: "green" | "yellow" | "orange" | "red";
  prescriptionSummary?: {
    medicationName: string;
    dosage: string;
    frequency: string;
    duration: string;
    summary: string;
    instructions: string;
    warning: string;
    sideEffects: string[];
    healthIndicators: string[];
  };
}

export interface ConsultationRecord {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  diagnosis: string;
  prescription: string;
  visitReason: string;
}

export interface ChatMessage {
  id: string;
  sender: "patient" | "doctor" | "assistant";
  text: string;
  timestamp: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age: number;
  bloodGroup: string;
  chronicConditions: string[];
}

export interface HospitalOperations {
  activePatients: number;
  waitingPatients: number;
  availableBeds: number;
  occupiedBeds: number;
  icuUtilization: number;
  emergencyCases: number;
  doctorAvailability: number;
  ventilatorUtilization: number;
}

export interface AI_Agent_Log {
  agent: string;
  status: "COMPLETED" | "ACTIVE" | "PENDING" | "FAILED";
  timestamp: string;
  action: string;
}

export interface ClinicalRiskFactor {
  score: number;
  confidence: string;
  explanation: string;
  trend: "rising" | "stable" | "declining";
}

export interface LiveWearableLogs {
  heartRate: number;
  sleep: number; // in hours
  steps: number;
  oxygenSaturation: number; // SpO2 %
  bloodPressure: string; // e.g., 120/80
  weight: number; // in kg
}

export interface InsurancePolicy {
  policyId: string;
  provider: string;
  planName: string;
  coverageLimit: number;
  remainingCoverage: number;
  deductible: number;
  claimStatus: "Approved" | "Processing" | "Declined" | "Flagged";
}

export interface FraudInspection {
  duplicateClaims: boolean;
  missingDocumentation: boolean;
  inconsistentRecords: boolean;
  fraudRiskScore: number; // percentage
  status: "Clean" | "Warning" | "Audit Required";
  flaggedReasons: string[];
}
