export interface MedicalHistory {
  conditions: string[];
  allergies: string[];
  surgeries: string[];
  familyHistory: string[];
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  email: string;
  dob: string;
  address: string;
  insurance?: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  medicalHistory: MedicalHistory;
  activeMedications: MedicationItem[];
  pastMedications: MedicationItem[];
}

export interface QueueItem {
  id: string;
  queueNumber: string;
  patientId: string;
  patientName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  appointmentTime: string;
  visitReason: string;
  waitingTime: string; // e.g., "15 mins"
  status: 'Waiting' | 'In Consultation' | 'Completed' | 'Skipped';
  priority?: boolean;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  clinicName: string;
  date: string;
  time: string;
  visitType: 'In-Person' | 'Teleconsultation' | 'Follow-up';
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface MedicationItem {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

export interface SOAPNotes {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

export interface Consultation {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  chiefComplaints: string;
  diagnosis: string;
  treatmentPlan: string;
  soapNotes?: SOAPNotes;
  transcription?: string;
  prescriptions?: MedicationItem[];
  followUpRecommendation?: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  doctorName: string;
  medications: MedicationItem[];
  status: 'Active' | 'Refill Requested' | 'Completed' | 'Cancelled';
  instructions?: string;
}

export interface Report {
  id: string;
  patientId: string;
  title: string;
  category: 'Lab Report' | 'Scan' | 'Prescription' | 'Note';
  uploadDate: string;
  fileUrl?: string;
  fileSize?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderRole: 'doctor' | 'patient' | 'reception' | 'system';
  text: string;
  timestamp: string;
  fileUrl?: string;
  fileName?: string;
}

export interface Notification {
  id: string;
  role: 'doctor' | 'patient';
  type: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  type: 'risk' | 'trend' | 'followup' | 'info';
  patientId?: string;
}
