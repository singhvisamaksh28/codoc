import { Patient, QueueItem, Appointment, Consultation, Prescription, Report, ChatMessage, Notification, AIInsight } from "../types";

export interface DBState {
  patients: Patient[];
  queue: QueueItem[];
  appointments: Appointment[];
  consultations: Consultation[];
  prescriptions: Prescription[];
  reports: Report[];
  messages: ChatMessage[];
  notifications: Notification[];
  insights: AIInsight[];
}

export const getFallbackDbState = (): DBState => {
  const patients: Patient[] = [
    {
      id: "pat-1",
      name: "John Doe",
      age: 45,
      gender: "Male",
      contact: "+1 (555) 019-2834",
      email: "john.doe@email.com",
      dob: "1981-05-14",
      address: "128 Oak Avenue, Suite 4B, Metro City, NY 10001",
      insurance: "Blue Cross Gold PPO #BC992813",
      emergencyContact: {
        name: "Mary Doe",
        relationship: "Spouse",
        phone: "+1 (555) 019-2835"
      },
      medicalHistory: {
        conditions: ["Essential Hypertension", "Mild Hyperlipidemia"],
        allergies: ["Penicillin (Severe hives)", "Shellfish"],
        surgeries: ["Appendectomy (2015)"],
        familyHistory: ["Father: Hypertension & Coronary Artery Disease", "Mother: Type 2 Diabetes"]
      },
      activeMedications: [
        {
          name: "Lisinopril",
          dosage: "10mg",
          frequency: "Once daily",
          duration: "Ongoing",
          instructions: "Take in the morning with or without food. Monitor blood pressure."
        },
        {
          name: "Atorvastatin",
          dosage: "20mg",
          frequency: "Once daily",
          duration: "Ongoing",
          instructions: "Take at bedtime. Avoid excessive grapefruit juice consumption."
        }
      ],
      pastMedications: [
        {
          name: "Hydrochlorothiazide",
          dosage: "12.5mg",
          frequency: "Once daily",
          duration: "3 months (Discontinued)",
          instructions: "Stopped due to mild hypokalemia symptoms."
        }
      ]
    },
    {
      id: "pat-2",
      name: "Jane Smith",
      age: 32,
      gender: "Female",
      contact: "+1 (555) 014-9982",
      email: "jane.smith@email.com",
      dob: "1994-09-22",
      address: "412 Pine Boulevard, Apt 3A, Metro City, NY 10003",
      insurance: "United Healthcare Choice Plus #UH882103",
      emergencyContact: {
        name: "Richard Smith",
        relationship: "Father",
        phone: "+1 (555) 014-9980"
      },
      medicalHistory: {
        conditions: ["Moderate Persistent Asthma", "Seasonal Allergic Rhinitis"],
        allergies: ["Peanuts (Anaphylaxis)", "Sulfa Drugs", "Grass Pollen"],
        surgeries: ["None"],
        familyHistory: ["Mother: Asthma & Eczema", "Sister: Peanut Allergy"]
      },
      activeMedications: [
        {
          name: "Fluticasone/Salmeterol (Advair)",
          dosage: "100mcg/50mcg",
          frequency: "Twice daily (1 puff)",
          duration: "Ongoing",
          instructions: "Rinse mouth thoroughly with water after inhalation to prevent oral thrush."
        },
        {
          name: "Albuterol HFA Inhaler (ProAir)",
          dosage: "90mcg",
          frequency: "As needed",
          duration: "Ongoing",
          instructions: "Inhale 1-2 puffs every 4-6 hours as needed for wheezing or acute asthma cough."
        }
      ],
      pastMedications: []
    },
    {
      id: "pat-3",
      name: "Robert Chen",
      age: 68,
      gender: "Male",
      contact: "+1 (555) 017-4321",
      email: "robert.chen@email.com",
      dob: "1958-02-10",
      address: "732 Maple Parkway, Metro City, NY 10010",
      insurance: "Aetna Medicare Advantage #AE338104",
      emergencyContact: {
        name: "Kevin Chen",
        relationship: "Son",
        phone: "+1 (555) 017-4325"
      },
      medicalHistory: {
        conditions: ["Type 2 Diabetes Mellitus", "Peripheral Neuropathy", "Chronic Kidney Disease Stage 2"],
        allergies: ["Contrast Dye (Mild rash)", "Aspirin (Stomach upset)"],
        surgeries: ["Right Knee Arthroscopy (2018)"],
        familyHistory: ["Father: Type 2 Diabetes & Stroke", "Grandfather: Coronary Artery Bypass Graft"]
      },
      activeMedications: [
        {
          name: "Metformin ER",
          dosage: "1000mg",
          frequency: "Once daily with dinner",
          duration: "Ongoing",
          instructions: "Take with food to reduce GI upset. Report persistent diarrhea or muscle cramps."
        },
        {
          name: "Gabapentin",
          dosage: "300mg",
          frequency: "Three times daily",
          duration: "Ongoing",
          instructions: "Take at even intervals. May cause dizziness or mild somnolence."
        }
      ],
      pastMedications: [
        {
          name: "Glipizide",
          dosage: "5mg",
          frequency: "Once daily",
          duration: "6 months",
          instructions: "Discontinued due to frequent mild hypoglycemic episodes."
        }
      ]
    },
    {
      id: "pat-4",
      name: "Emily Watson",
      age: 28,
      gender: "Female",
      contact: "+1 (555) 012-7856",
      email: "emily.watson@email.com",
      dob: "1998-11-05",
      address: "55 Birch Lane, Metro City, NY 10005",
      insurance: "Cigna Open Access Plus #CI774219",
      emergencyContact: {
        name: "Sarah Watson",
        relationship: "Mother",
        phone: "+1 (555) 012-7850"
      },
      medicalHistory: {
        conditions: ["Generalized Anxiety Disorder", "Irritable Bowel Syndrome"],
        allergies: ["No Known Drug Allergies (NKDA)"],
        surgeries: ["Wisdom Teeth Extraction (2016)"],
        familyHistory: ["Mother: Anxiety", "Maternal Aunt: Depression"]
      },
      activeMedications: [
        {
          name: "Sertraline (Zoloft)",
          dosage: "50mg",
          frequency: "Once daily in the morning",
          duration: "Ongoing",
          instructions: "Take consistently with food. Do not abruptly discontinue."
        }
      ],
      pastMedications: []
    }
  ];

  const queue: QueueItem[] = [
    {
      id: "q-1",
      queueNumber: "Q-101",
      patientId: "pat-1",
      patientName: "John Doe",
      age: 45,
      gender: "Male",
      appointmentTime: "08:30 AM",
      visitReason: "Routine hypertension follow-up & blood pressure review.",
      waitingTime: "18 mins",
      status: "Waiting",
      priority: false
    },
    {
      id: "q-2",
      queueNumber: "Q-102",
      patientId: "pat-2",
      patientName: "Jane Smith",
      age: 32,
      gender: "Female",
      appointmentTime: "09:15 AM",
      visitReason: "Acute asthma flare-up; severe cough and persistent chest tightness.",
      waitingTime: "8 mins",
      status: "Waiting",
      priority: true
    },
    {
      id: "q-3",
      queueNumber: "Q-103",
      patientId: "pat-3",
      patientName: "Robert Chen",
      age: 68,
      gender: "Male",
      appointmentTime: "10:00 AM",
      visitReason: "Review diabetic peripheral neuropathy pain and Metformin dosage.",
      waitingTime: "-- mins",
      status: "Waiting",
      priority: false
    }
  ];

  const appointments: Appointment[] = [
    {
      id: "app-1",
      patientId: "pat-1",
      patientName: "John Doe",
      doctorName: "Dr. Alexander Ross, MD",
      clinicName: "Metro Primary Care Clinic",
      date: "2026-06-27",
      time: "08:30 AM",
      visitType: "In-Person",
      status: "Scheduled"
    },
    {
      id: "app-2",
      patientId: "pat-2",
      patientName: "Jane Smith",
      doctorName: "Dr. Alexander Ross, MD",
      clinicName: "Metro Primary Care Clinic",
      date: "2026-06-27",
      time: "09:15 AM",
      visitType: "In-Person",
      status: "Scheduled"
    },
    {
      id: "app-3",
      patientId: "pat-3",
      doctorName: "Dr. Alexander Ross, MD",
      clinicName: "Metro Primary Care Clinic",
      patientName: "Robert Chen",
      date: "2026-06-27",
      time: "10:00 AM",
      visitType: "In-Person",
      status: "Scheduled"
    },
    {
      id: "app-4",
      patientId: "pat-4",
      doctorName: "Dr. Alexander Ross, MD",
      clinicName: "Metro Primary Care Clinic",
      patientName: "Emily Watson",
      date: "2026-06-28",
      time: "02:30 PM",
      visitType: "Teleconsultation",
      status: "Scheduled"
    }
  ];

  const consultations: Consultation[] = [
    {
      id: "con-1",
      patientId: "pat-1",
      patientName: "John Doe",
      date: "2026-05-20",
      chiefComplaints: "Periodic morning headaches, mild fatigue, and request for blood pressure prescription refill.",
      diagnosis: "Essential Hypertension - Mildly uncontrolled",
      treatmentPlan: "Titrated Lisinopril from 5mg to 10mg daily. Instructed patient to maintain low-sodium diet and log morning BP readings.",
      soapNotes: {
        subjective: "Patient reports mild, dull throbbing frontal headaches on waking up 2-3 times a week. Complains of mild afternoon fatigue. Compliant with 5mg Lisinopril, but admits to eating higher sodium restaurant food frequently.",
        objective: "Vitals: BP: 146/92 mmHg, Pulse: 72 bpm, Resp: 14 bpm, Temp: 98.4 F, BMI: 28.2. Cardiovascular: RRR, S1/S2 normal, no murmurs. Lungs: Clear to auscultation bilaterally.",
        assessment: "Stage 2 Essential Hypertension, inadequately controlled on current 5mg Lisinopril dosage. Contributing factors likely include diet.",
        plan: "1. Increase Lisinopril to 10mg orally once daily.\n2. Advise on DASH diet (low sodium, high potassium).\n3. Patient to maintain log of home BP twice daily.\n4. Return in 4-6 weeks for blood pressure check and basic metabolic panel."
      },
      prescriptions: [
        {
          name: "Lisinopril",
          dosage: "10mg",
          frequency: "Once daily",
          duration: "90 days",
          instructions: "Take in the morning. Monitor home BP."
        }
      ],
      followUpRecommendation: "Schedule BP check-up and metabolic panel in 4-6 weeks."
    }
  ];

  const prescriptions: Prescription[] = [
    {
      id: "pres-1",
      patientId: "pat-1",
      patientName: "John Doe",
      doctorName: "Dr. Alexander Ross, MD",
      date: "2026-05-20",
      status: "Active",
      medications: [
        {
          name: "Lisinopril",
          dosage: "10mg",
          frequency: "Once daily",
          duration: "90 days",
          instructions: "Take in the morning with water. Monitor home blood pressure log."
        },
        {
          name: "Atorvastatin",
          dosage: "20mg",
          frequency: "Once daily",
          duration: "90 days",
          instructions: "Take at bedtime. Avoid grapefruit."
        }
      ]
    }
  ];

  const reports: Report[] = [
    {
      id: "rep-1",
      patientId: "pat-1",
      title: "Comprehensive Metabolic Panel (CMP-14)",
      category: "Lab Report",
      uploadDate: "2026-05-21",
      fileSize: "420 KB"
    },
    {
      id: "rep-2",
      patientId: "pat-1",
      title: "Lipid Panel & Coronary Risk Profile",
      category: "Lab Report",
      uploadDate: "2026-05-21",
      fileSize: "380 KB"
    }
  ];

  const messages: ChatMessage[] = [
    {
      id: "msg-1",
      senderId: "reception",
      senderRole: "reception",
      text: "Hello! Welcome to Metro Primary Care Portal. Dr. Ross has uploaded your recent CMP lab reports. Let us know if you have any questions.",
      timestamp: "2026-06-27 08:00 AM"
    }
  ];

  const notifications: Notification[] = [
    {
      id: "not-1",
      role: "patient",
      type: "report",
      title: "New Lab Results Released",
      message: "Your Lipids and Metabolic panel reports have been uploaded and signed by Dr. Ross.",
      timestamp: "10 mins ago",
      read: false
    }
  ];

  const insights: AIInsight[] = [
    {
      id: "ins-1",
      patientId: "pat-1",
      title: "Elevated Fasting Glucose Trend",
      description: "Based on historical blood draws, fasting glucose has risen from 98 mg/dL to 109 mg/dL over 6 months, suggesting potential prediabetic insulin resistance.",
      type: "trend"
    }
  ];

  return {
    patients,
    queue,
    appointments,
    consultations,
    prescriptions,
    reports,
    messages,
    notifications,
    insights
  };
};
