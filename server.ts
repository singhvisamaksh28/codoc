import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { 
  Patient, QueueItem, Appointment, Consultation, 
  Prescription, Report, ChatMessage, Notification, AIInsight 
} from "./src/types";

// Initialize Gemini SDK with safety checks
const getGeminiClient = (): GoogleGenAI | null => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY environment variable is not configured or holds a placeholder.");
    return null;
  }
  try {
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  } catch (error) {
    console.error("Failed to initialize Gemini SDK:", error);
    return null;
  }
};

const ai = getGeminiClient();
const DB_PATH = path.join(process.cwd(), "db.json");

// Helper to write database
const writeDb = (data: any) => {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing database:", err);
  }
};

// Helper to load database and seed if empty
const loadDb = () => {
  if (fs.existsSync(DB_PATH)) {
    try {
      return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
    } catch (e) {
      console.error("Error parsing db.json, re-initializing database...", e);
    }
  }

  // Create initial seed data
  const initialPatients: Patient[] = [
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

  const initialQueue: QueueItem[] = [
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

  const initialAppointments: Appointment[] = [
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

  const initialConsultations: Consultation[] = [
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
    },
    {
      id: "con-2",
      patientId: "pat-3",
      patientName: "Robert Chen",
      date: "2026-04-15",
      chiefComplaints: "Burning and tingling sensations in bilateral feet, worse at night. Reports fasting blood sugar around 140 mg/dL.",
      diagnosis: "Diabetic Peripheral Neuropathy, Type 2 Diabetes Mellitus",
      treatmentPlan: "Initiated Gabapentin 300mg three times daily for neuropathy pain. Counseled on blood glucose control and daily foot checks.",
      soapNotes: {
        subjective: "Patient describes a bilateral, symmetrical burning pain and tingling in both feet, rating it 6/10 in severity, significantly disrupting sleep. Complaining of thirst and fasting glucose levels ranging 130-155 mg/dL.",
        objective: "Vitals: BP: 132/78 mmHg, Pulse: 68 bpm. Physical: Bilateral feet with decreased sensation to 10g monofilament in a stocking distribution. Normal pedal pulses. Skin intact with no ulcers, sores, or cracks.",
        assessment: "1. Diabetic Peripheral Neuropathy, symptomatic, sleep-disruptive.\n2. Type 2 Diabetes Mellitus, suboptimally controlled.",
        plan: "1. Start Gabapentin 300mg orally three times daily for neuropathic pain.\n2. Reinforce strict daily diabetic foot inspections.\n3. Patient to continue Metformin ER 1000mg with dinner.\n4. Review HbA1c at next visit in 2 months."
      }
    }
  ];

  const initialPrescriptions: Prescription[] = [
    {
      id: "pres-1",
      patientId: "pat-1",
      patientName: "John Doe",
      date: "2026-05-20",
      doctorName: "Dr. Alexander Ross, MD",
      medications: [
        {
          name: "Lisinopril",
          dosage: "10mg",
          frequency: "Once daily",
          duration: "90 days",
          instructions: "Take in the morning. Monitor home BP."
        },
        {
          name: "Atorvastatin",
          dosage: "20mg",
          frequency: "Once daily",
          duration: "90 days",
          instructions: "Take at bedtime. Avoid grapefruit."
        }
      ],
      status: "Active",
      instructions: "Refills approved for 1 year. Regular blood pressure and lipid monitoring required."
    },
    {
      id: "pres-2",
      patientId: "pat-2",
      patientName: "Jane Smith",
      date: "2026-03-12",
      doctorName: "Dr. Alexander Ross, MD",
      medications: [
        {
          name: "Fluticasone/Salmeterol (Advair)",
          dosage: "100mcg/50mcg",
          frequency: "Twice daily (1 puff)",
          duration: "180 days",
          instructions: "Rinse mouth thoroughly with water after use."
        },
        {
          name: "Albuterol HFA Inhaler",
          dosage: "90mcg",
          frequency: "As needed",
          duration: "180 days",
          instructions: "Inhale 1-2 puffs for shortness of breath or cough. Limit to 3 times daily max without consulting MD."
        }
      ],
      status: "Active",
      instructions: "Keep Albuterol rescue inhaler on person at all times."
    }
  ];

  const initialReports: Report[] = [
    {
      id: "rep-1",
      patientId: "pat-1",
      title: "Comprehensive Metabolic & Lipid Panel",
      category: "Lab Report",
      uploadDate: "2026-05-18",
      fileUrl: "#",
      fileSize: "245 KB"
    },
    {
      id: "rep-2",
      patientId: "pat-3",
      title: "Hemoglobin A1c and Kidney Function Log",
      category: "Lab Report",
      uploadDate: "2026-04-10",
      fileUrl: "#",
      fileSize: "182 KB"
    },
    {
      id: "rep-3",
      patientId: "pat-2",
      title: "Pulmonary Function Test (PFT) Result",
      category: "Scan",
      uploadDate: "2026-02-28",
      fileUrl: "#",
      fileSize: "1.2 MB"
    }
  ];

  const initialMessages: ChatMessage[] = [
    {
      id: "msg-1",
      senderId: "pat-3",
      senderRole: "patient",
      text: "Hello Doctor Ross, I wanted to ask if I should take my Metformin ER before or after food? It has been making my stomach a bit upset.",
      timestamp: "2026-06-26T14:30:00Z"
    },
    {
      id: "msg-2",
      senderId: "doc-1",
      senderRole: "doctor",
      text: "Hi Robert, you should always take Metformin Extended Release (ER) with your evening meal (dinner). This significantly helps reduce the stomach upset and nausea. Also, ensure you swallow the tablet whole and do not crush or chew it. Please let me know if the upset continues for more than a week.",
      timestamp: "2026-06-26T16:15:00Z"
    },
    {
      id: "msg-3",
      senderId: "pat-3",
      senderRole: "patient",
      text: "Thank you Dr. Ross, taking it right in the middle of dinner helped a lot last night. I will see you tomorrow at my 10:00 AM appointment.",
      timestamp: "2026-06-26T18:45:00Z"
    },
    {
      id: "msg-4",
      senderId: "pat-1",
      senderRole: "patient",
      text: "Doctor, I logged my blood pressure this morning and it was 138/85. This is lower than last week! The Lisinopril 10mg seems to be helping.",
      timestamp: "2026-06-27T08:10:00Z"
    }
  ];

  const initialNotifications: Notification[] = [
    {
      id: "not-1",
      role: "doctor",
      type: "appointment",
      title: "Urgent Queue Addition",
      message: "Jane Smith (Asthma Flare-up) has been added to today's queue as a Priority Patient.",
      timestamp: "2026-06-27T07:15:00Z",
      read: false
    },
    {
      id: "not-2",
      role: "doctor",
      type: "message",
      title: "New Patient Message",
      message: "John Doe sent an update regarding morning blood pressure log readings.",
      timestamp: "2026-06-27T08:12:00Z",
      read: false
    },
    {
      id: "not-3",
      role: "patient",
      type: "appointment",
      title: "Appointment Reminder",
      message: "Reminder: Your appointment with Dr. Alexander Ross is today at 10:00 AM.",
      timestamp: "2026-06-27T06:00:00Z",
      read: false
    },
    {
      id: "not-4",
      role: "patient",
      type: "medication",
      title: "Refill Approved",
      message: "Your refill request for Lisinopril 10mg has been signed and transmitted to Metro Pharmacy.",
      timestamp: "2026-06-26T17:00:00Z",
      read: true
    }
  ];

  const initialInsights: AIInsight[] = [
    {
      id: "ins-1",
      title: "High-Risk Patient Warning",
      description: "Jane Smith is flagged due to seasonal grass pollen spike matching her medical history. High asthma flare-up risk this week.",
      type: "risk",
      patientId: "pat-2"
    },
    {
      id: "ins-2",
      title: "Missed Appointment Trend",
      description: "Patients with chronic peripheral neuropathy exhibit a 15% increase in skipped appointments during rainy conditions due to mobility hurdles.",
      type: "trend"
    },
    {
      id: "ins-3",
      title: "Prescription Review Recommended",
      description: "Robert Chen is nearing 60 days on Gabapentin 300mg. Review pain scores and consider if dose adjustment or tapering is appropriate.",
      type: "followup",
      patientId: "pat-3"
    }
  ];

  const db = {
    patients: initialPatients,
    queue: initialQueue,
    appointments: initialAppointments,
    consultations: initialConsultations,
    prescriptions: initialPrescriptions,
    reports: initialReports,
    messages: initialMessages,
    notifications: initialNotifications,
    insights: initialInsights
  };

  writeDb(db);
  return db;
};

// Start Server Wrapper
async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for body parsing
  app.use(express.json());

  // Database Instance
  let db = loadDb();

  // Custom DB API endpoints

  // Get full clinical state
  app.get("/api/db/state", (req, res) => {
    res.json(db);
  });

  // Reset database to initial state
  app.post("/api/db/reset", (req, res) => {
    fs.unlinkSync(DB_PATH);
    db = loadDb();
    res.json({ success: true, db });
  });

  // Patients Endpoint
  app.get("/api/patients", (req, res) => {
    res.json(db.patients);
  });

  app.post("/api/patients", (req, res) => {
    const newPatient: Patient = {
      id: `pat-${Date.now()}`,
      ...req.body,
      medicalHistory: req.body.medicalHistory || { conditions: [], allergies: [], surgeries: [], familyHistory: [] },
      activeMedications: req.body.activeMedications || [],
      pastMedications: req.body.pastMedications || []
    };
    db.patients.push(newPatient);
    writeDb(db);
    res.json(newPatient);
  });

  app.put("/api/patients/:id", (req, res) => {
    const index = db.patients.findIndex((p: Patient) => p.id === req.params.id);
    if (index !== -1) {
      db.patients[index] = { ...db.patients[index], ...req.body };
      // Also sync patientName in other collections if changed
      const updatedName = req.body.name;
      if (updatedName) {
        db.queue.forEach((q: QueueItem) => { if (q.patientId === req.params.id) q.patientName = updatedName; });
        db.appointments.forEach((a: Appointment) => { if (a.patientId === req.params.id) a.patientName = updatedName; });
        db.consultations.forEach((c: Consultation) => { if (c.patientId === req.params.id) c.patientName = updatedName; });
        db.prescriptions.forEach((p: Prescription) => { if (p.patientId === req.params.id) p.patientName = updatedName; });
      }
      writeDb(db);
      res.json(db.patients[index]);
    } else {
      res.status(404).json({ error: "Patient not found" });
    }
  });

  // Patient Queue Endpoints
  app.get("/api/queue", (req, res) => {
    res.json(db.queue);
  });

  app.post("/api/queue/reorder", (req, res) => {
    db.queue = req.body.queue;
    writeDb(db);
    res.json({ success: true, queue: db.queue });
  });

  app.post("/api/queue", (req, res) => {
    const { patientId, visitReason, priority } = req.body;
    const patient = db.patients.find((p: Patient) => p.id === patientId);
    if (!patient) return res.status(404).json({ error: "Patient not found" });

    // Calculate queue number
    const lastNum = db.queue.length > 0 
      ? parseInt(db.queue[db.queue.length - 1].queueNumber.split("-")[1]) 
      : 100;
    
    const newQueueItem: QueueItem = {
      id: `q-${Date.now()}`,
      queueNumber: `Q-${lastNum + 1}`,
      patientId,
      patientName: patient.name,
      age: patient.age,
      gender: patient.gender,
      appointmentTime: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      visitReason,
      waitingTime: "0 mins",
      status: "Waiting",
      priority: !!priority
    };

    db.queue.push(newQueueItem);
    writeDb(db);
    res.json(newQueueItem);
  });

  app.put("/api/queue/:id", (req, res) => {
    const index = db.queue.findIndex((q: QueueItem) => q.id === req.params.id);
    if (index !== -1) {
      db.queue[index] = { ...db.queue[index], ...req.body };
      writeDb(db);
      res.json(db.queue[index]);
    } else {
      res.status(404).json({ error: "Queue item not found" });
    }
  });

  // Appointments Endpoints
  app.get("/api/appointments", (req, res) => {
    res.json(db.appointments);
  });

  app.post("/api/appointments", (req, res) => {
    const newApp: Appointment = {
      id: `app-${Date.now()}`,
      doctorName: "Dr. Alexander Ross, MD",
      clinicName: "Metro Primary Care Clinic",
      ...req.body,
      status: "Scheduled"
    };
    db.appointments.push(newApp);

    // Auto-create a patient notification
    db.notifications.push({
      id: `not-${Date.now()}`,
      role: "patient",
      type: "appointment",
      title: "Appointment Booked",
      message: `Your appointment with ${newApp.doctorName} on ${newApp.date} at ${newApp.time} is successfully booked.`,
      timestamp: new Date().toISOString(),
      read: false
    });

    writeDb(db);
    res.json(newApp);
  });

  app.put("/api/appointments/:id", (req, res) => {
    const index = db.appointments.findIndex((a: Appointment) => a.id === req.params.id);
    if (index !== -1) {
      db.appointments[index] = { ...db.appointments[index], ...req.body };
      writeDb(db);
      res.json(db.appointments[index]);
    } else {
      res.status(404).json({ error: "Appointment not found" });
    }
  });

  // Consultations / Medical Records
  app.get("/api/consultations", (req, res) => {
    res.json(db.consultations);
  });

  app.post("/api/consultations", (req, res) => {
    const newCon: Consultation = {
      id: `con-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      ...req.body
    };
    db.consultations.push(newCon);

    // If prescription medications are added, create a corresponding Prescription record
    if (newCon.prescriptions && newCon.prescriptions.length > 0) {
      const newPres: Prescription = {
        id: `pres-${Date.now()}`,
        patientId: newCon.patientId,
        patientName: newCon.patientName,
        date: newCon.date,
        doctorName: "Dr. Alexander Ross, MD",
        medications: newCon.prescriptions,
        status: "Active",
        instructions: "Approved from today's visit."
      };
      db.prescriptions.push(newPres);

      // Add to patient active medications
      const patIndex = db.patients.findIndex((p: Patient) => p.id === newCon.patientId);
      if (patIndex !== -1) {
        db.patients[patIndex].activeMedications = [
          ...db.patients[patIndex].activeMedications,
          ...newCon.prescriptions
        ];
      }
    }

    // Auto update status in patient queue to completed
    const queueIndex = db.queue.findIndex((q: QueueItem) => q.patientId === newCon.patientId && q.status !== "Completed");
    if (queueIndex !== -1) {
      db.queue[queueIndex].status = "Completed";
    }

    writeDb(db);
    res.json(newCon);
  });

  // Prescriptions Endpoint
  app.get("/api/prescriptions", (req, res) => {
    res.json(db.prescriptions);
  });

  app.post("/api/prescriptions", (req, res) => {
    const newPres: Prescription = {
      id: `pres-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      doctorName: "Dr. Alexander Ross, MD",
      status: "Active",
      ...req.body
    };
    db.prescriptions.push(newPres);

    // Sync back to patient activeMedications
    const patIndex = db.patients.findIndex((p: Patient) => p.id === newPres.patientId);
    if (patIndex !== -1) {
      db.patients[patIndex].activeMedications = [
        ...db.patients[patIndex].activeMedications,
        ...newPres.medications
      ];
    }

    // Patient notification
    db.notifications.push({
      id: `not-${Date.now()}`,
      role: "patient",
      type: "medication",
      title: "New Prescription",
      message: `Dr. Alexander Ross has issued a new prescription for: ${newPres.medications.map(m => m.name).join(", ")}.`,
      timestamp: new Date().toISOString(),
      read: false
    });

    writeDb(db);
    res.json(newPres);
  });

  // Request refill
  app.post("/api/prescriptions/:id/refill", (req, res) => {
    const index = db.prescriptions.findIndex((p: Prescription) => p.id === req.params.id);
    if (index !== -1) {
      db.prescriptions[index].status = "Refill Requested";
      
      // Notify doctor
      db.notifications.push({
        id: `not-${Date.now()}`,
        role: "doctor",
        type: "followup",
        title: "Refill Request",
        message: `${db.prescriptions[index].patientName} is requesting a medication refill for ${db.prescriptions[index].medications.map(m => m.name).join(", ")}.`,
        timestamp: new Date().toISOString(),
        read: false
      });

      writeDb(db);
      res.json(db.prescriptions[index]);
    } else {
      res.status(404).json({ error: "Prescription not found" });
    }
  });

  // Approve refill
  app.post("/api/prescriptions/:id/approve-refill", (req, res) => {
    const index = db.prescriptions.findIndex((p: Prescription) => p.id === req.params.id);
    if (index !== -1) {
      db.prescriptions[index].status = "Active";
      db.prescriptions[index].date = new Date().toISOString().split("T")[0];
      
      // Notify patient
      db.notifications.push({
        id: `not-${Date.now()}`,
        role: "patient",
        type: "medication",
        title: "Refill Approved",
        message: `Your refill request for ${db.prescriptions[index].medications.map(m => m.name).join(", ")} has been approved.`,
        timestamp: new Date().toISOString(),
        read: false
      });

      writeDb(db);
      res.json(db.prescriptions[index]);
    } else {
      res.status(404).json({ error: "Prescription not found" });
    }
  });

  // Reports / Documents Endpoints
  app.get("/api/reports", (req, res) => {
    res.json(db.reports);
  });

  app.post("/api/reports", (req, res) => {
    const newReport: Report = {
      id: `rep-${Date.now()}`,
      uploadDate: new Date().toISOString().split("T")[0],
      ...req.body
    };
    db.reports.push(newReport);

    // Notify doctor
    const patientName = db.patients.find((p: Patient) => p.id === newReport.patientId)?.name || "A Patient";
    db.notifications.push({
      id: `not-${Date.now()}`,
      role: "doctor",
      type: "alert",
      title: "New Report Uploaded",
      message: `${patientName} has uploaded a new ${newReport.category}: "${newReport.title}".`,
      timestamp: new Date().toISOString(),
      read: false
    });

    writeDb(db);
    res.json(newReport);
  });

  // Messaging Endpoints
  app.get("/api/messages", (req, res) => {
    res.json(db.messages);
  });

  app.post("/api/messages", (req, res) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      timestamp: new Date().toISOString(),
      ...req.body
    };
    db.messages.push(newMsg);

    // Trigger Doctor or Patient notifications based on sender
    if (newMsg.senderRole === "patient") {
      const patientName = db.patients.find((p: Patient) => p.id === newMsg.senderId)?.name || "A Patient";
      db.notifications.push({
        id: `not-${Date.now()}`,
        role: "doctor",
        type: "message",
        title: "New Message",
        message: `${patientName}: "${newMsg.text.substring(0, 45)}${newMsg.text.length > 45 ? '...' : ''}"`,
        timestamp: new Date().toISOString(),
        read: false
      });
    } else {
      db.notifications.push({
        id: `not-${Date.now()}`,
        role: "patient",
        type: "followup",
        title: "New Message from Clinic",
        message: `Dr. Alexander Ross: "${newMsg.text.substring(0, 45)}${newMsg.text.length > 45 ? '...' : ''}"`,
        timestamp: new Date().toISOString(),
        read: false
      });
    }

    writeDb(db);
    res.json(newMsg);
  });

  // Notifications API
  app.get("/api/notifications", (req, res) => {
    res.json(db.notifications);
  });

  app.put("/api/notifications/:id/read", (req, res) => {
    const index = db.notifications.findIndex((n: Notification) => n.id === req.params.id);
    if (index !== -1) {
      db.notifications[index].read = true;
      writeDb(db);
      res.json(db.notifications[index]);
    } else {
      res.status(404).json({ error: "Notification not found" });
    }
  });

  // Mark all read for a role
  app.post("/api/notifications/read-all", (req, res) => {
    const { role } = req.body;
    db.notifications.forEach((n: Notification) => {
      if (n.role === role) n.read = true;
    });
    writeDb(db);
    res.json({ success: true });
  });

  // ============================================
  // GEMINI AI ENDPOINTS (using server-side SDK)
  // ============================================

  // Endpoint 1: Real-time Consultation Copilot (Draft SOAP Notes, Diagnosis, Prescriptions, Follow-ups)
  app.post("/api/ai/copilot", async (req, res) => {
    const { transcript, chiefComplaints, patientId } = req.body;
    const patient = db.patients.find((p: Patient) => p.id === patientId);
    const clinicalContext = patient ? `
Patient Context:
- Name: ${patient.name}
- Age: ${patient.age}
- Gender: ${patient.gender}
- Active Conditions: ${patient.medicalHistory.conditions.join(", ") || "None"}
- Known Allergies: ${patient.medicalHistory.allergies.join(", ") || "NKDA"}
- Active Medications: ${patient.activeMedications.map(m => `${m.name} ${m.dosage}`).join(", ") || "None"}
` : "";

    const prompt = `
You are a highly capable AI Clinical Assistant. A doctor is conducting a consultation, and the live conversation transcript is captured below.

${clinicalContext}
Chief Complaints: ${chiefComplaints || "Unknown"}
Live Transcription: "${transcript}"

Generate a structured clinical summary response containing:
1. Diagnosis Assistance: Differential diagnoses or clinical notes based on the transcript.
2. Suggested SOAP Notes (Strictly formatted):
   - Subjective: Chief complaints, history of present illness, patient's described symptoms.
   - Objective: Vital signs or physical observations mentioned (or general clinic expectations if not explicitly mentioned).
   - Assessment: Primary clinical assessment/diagnosis.
   - Plan: Diagnostic tests, patient education, treatment, and follow-up.
3. Suggested Prescriptions: List of medications to prescribe with specific name, dosage, frequency, duration, and instructions. Ensure they do NOT clash with any allergies!
4. Follow-up Recommendations: Date or interval for follow-up.

You MUST return this strictly as a JSON object matching this TypeScript structure:
{
  "diagnosis": "string (the diagnosis assist paragraph)",
  "soapNotes": {
    "subjective": "string",
    "objective": "string",
    "assessment": "string",
    "plan": "string"
  },
  "prescriptions": [
    { "name": "string", "dosage": "string", "frequency": "string", "duration": "string", "instructions": "string" }
  ],
  "followUpRecommendation": "string (e.g. '2 weeks' or '4 weeks for BP review')"
}
`;

    if (!ai) {
      // Graceful fallback if Gemini API key is missing
      console.log("No Gemini SDK initialized, using fallback clinical response.");
      return res.json(getMockAIPilotResponse(transcript, patient));
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              diagnosis: { type: Type.STRING },
              soapNotes: {
                type: Type.OBJECT,
                properties: {
                  subjective: { type: Type.STRING },
                  objective: { type: Type.STRING },
                  assessment: { type: Type.STRING },
                  plan: { type: Type.STRING }
                },
                required: ["subjective", "objective", "assessment", "plan"]
              },
              prescriptions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    dosage: { type: Type.STRING },
                    frequency: { type: Type.STRING },
                    duration: { type: Type.STRING },
                    instructions: { type: Type.STRING }
                  },
                  required: ["name", "dosage", "frequency", "duration", "instructions"]
                }
              },
              followUpRecommendation: { type: Type.STRING }
            },
            required: ["diagnosis", "soapNotes", "prescriptions", "followUpRecommendation"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from Gemini.");
      }
      res.json(JSON.parse(responseText.trim()));
    } catch (error) {
      console.error("Gemini API Error in copilot:", error);
      res.json(getMockAIPilotResponse(transcript, patient));
    }
  });

  // Endpoint 2: Doctor Portal Command Center (Natural Language Actions)
  app.post("/api/ai/command", async (req, res) => {
    const { command } = req.body;
    const patientContext = db.patients.map((p: Patient) => ({ id: p.id, name: p.name, age: p.age, conditions: p.medicalHistory.conditions }));

    const prompt = `
You are the Voice/Command assistant of a Doctor Portal. The doctor gave this command: "${command}"

Available Patients in database:
${JSON.stringify(patientContext, null, 2)}

Interpret the user's command and decide on a clinical system action.
Supported System Actions:
- "NAVIGATE_QUEUE" (to view the queue tab)
- "NAVIGATE_APPOINTMENTS" (to view appointments or schedule them)
- "NAVIGATE_NOTIFICATIONS" (to open notifications center)
- "SEARCH_PATIENTS" (to filter patients list, requires a query string)
- "SHOW_PATIENT" (to open a specific patient's profile view, requires patientId)
- "START_CONSULTATION" (to initiate a consultation, requires patientId if known)
- "MOCK_EXPLAIN" (if it is a general medical question, just answer naturally)

Generate a JSON response representing the interpreted intent:
{
  "text": "The natural language friendly response describing what you are doing or answering their question.",
  "action": {
    "type": "NAVIGATE_QUEUE" | "NAVIGATE_APPOINTMENTS" | "NAVIGATE_NOTIFICATIONS" | "SEARCH_PATIENTS" | "SHOW_PATIENT" | "START_CONSULTATION" | "MOCK_EXPLAIN",
    "patientId": "string (optional)",
    "query": "string (optional, for search query)"
  }
}

Respond ONLY with this valid JSON schema.
`;

    if (!ai) {
      return res.json(getMockAICommandResponse(command, db.patients));
    }

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              action: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  patientId: { type: Type.STRING },
                  query: { type: Type.STRING }
                },
                required: ["type"]
              }
            },
            required: ["text", "action"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) throw new Error("Empty text");
      res.json(JSON.parse(responseText.trim()));
    } catch (e) {
      console.error("Gemini API Error in command:", e);
      res.json(getMockAICommandResponse(command, db.patients));
    }
  });

  // Vite development integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // SPA routing - Express v4 route mapping
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Clinical server started successfully on http://0.0.0.0:${PORT}`);
  });
}

// Fallback Mock Clinical Generator
function getMockAIPilotResponse(transcript: string, patient?: Patient) {
  const isAsthma = transcript.toLowerCase().includes("asthma") || transcript.toLowerCase().includes("cough") || (patient && patient.name === "Jane Smith");
  const isDiabetes = transcript.toLowerCase().includes("diabet") || transcript.toLowerCase().includes("sugar") || (patient && patient.name === "Robert Chen");
  const isBPCorrect = transcript.toLowerCase().includes("pressure") || transcript.toLowerCase().includes("headache") || (patient && patient.name === "John Doe");

  if (isAsthma) {
    return {
      diagnosis: "Mild acute exacerbation of known Moderate Persistent Asthma. Spasm triggered likely by dust, grass, or viral rhinopharyngitis.",
      soapNotes: {
        subjective: "Patient presented with a 2-day history of increasing shortness of breath, wheezing, and a dry nocturnal cough. Uses rescue Albuterol inhaler 4-5 times a day currently with minimal relief.",
        objective: "Vitals: BP: 122/76 mmHg, Resp: 20 bpm, SpO2: 96% on room air. Lungs: Bilateral expiratory wheezing noted in lower lung fields. No accessory muscle use or retractions.",
        assessment: "Acute asthma flare-up, suboptimally controlled.",
        plan: "1. Administer Albuterol nebulizer 2.5mg in clinic. \n2. Short course of oral Prednisone 40mg daily for 5 days.\n3. Instruct on daily Peak Flow monitoring.\n4. Avoid pollen and peanut triggers. Return if distress worsens."
      },
      prescriptions: [
        {
          name: "Prednisone",
          dosage: "40mg",
          frequency: "Once daily with breakfast",
          duration: "5 days",
          instructions: "Complete full 5-day course. Take with food to avoid gastric irritation."
        },
        {
          name: "Albuterol HFA Inhaler",
          dosage: "90mcg/puff",
          frequency: "Every 4 hours as needed",
          duration: "30 days",
          instructions: "2 puffs for coughing or wheezing. Rinse mouth with water."
        }
      ],
      followUpRecommendation: "7 days for asthma control check."
    };
  }

  if (isDiabetes) {
    return {
      diagnosis: "Type 2 Diabetes suboptimally controlled, complicated by painful peripheral sensory neuropathy.",
      soapNotes: {
        subjective: "Patient reports aching, burning, and 'electric shock' pains in bilateral feet, worse in late evenings. Complains of fasting blood glucose reading average of 142 mg/dL. Reports taking Metformin ER regularly but with mild indigestion.",
        objective: "Symmetrical sensory loss to 10g monofilament in lower extremities, stocking pattern. Symmetrical 2+ Achilles reflexes. Normal pulses, feet are warm, dry, without active ulcerations.",
        assessment: "Diabetic Peripheral Neuropathy, burning type, inadequately managed; HbA1c control needs optimization.",
        plan: "1. Initiate Gabapentin for neuropathic pain control.\n2. Advise taking Metformin ER specifically with evening meal.\n3. Refer to Podiatry for preventive care.\n4. Schedule HbA1c redraw."
      },
      prescriptions: [
        {
          name: "Gabapentin",
          dosage: "300mg",
          frequency: "Three times daily",
          duration: "60 days",
          instructions: "Take consistently. May cause drowsiness; avoid driving until reaction is known."
        }
      ],
      followUpRecommendation: "2 months for HbA1c review and neuropathy evaluation."
    };
  }

  if (isBPCorrect) {
    return {
      diagnosis: "Stage 2 Essential Hypertension - improved but suboptimally managed. Mild hypertensive headaches.",
      soapNotes: {
        subjective: "Patient reports waking up with mild frontal throbbing headaches. Compliant with morning Lisinopril 10mg. Admits to high sodium diet when traveling for work.",
        objective: "Vitals: BP: 142/90 mmHg, Pulse: 74 bpm. Heart: Normal S1/S2, regular rhythm, no rubs or gallops. Normal peripheral perfusion.",
        assessment: "Essential Hypertension, Stage 2, not fully at goal (<130/80 mmHg).",
        plan: "1. Titrate Lisinopril or add low-dose Calcium Channel Blocker if target not met in 4 weeks.\n2. Reinforce sodium restriction (<2000mg/day) and regular aerobic exercise.\n3. Patient to email weekly blood pressure log."
      },
      prescriptions: [
        {
          name: "Lisinopril",
          dosage: "20mg",
          frequency: "Once daily",
          duration: "90 days",
          instructions: "Increase dosage from 10mg to 20mg. Monitor home morning BP."
        }
      ],
      followUpRecommendation: "4 weeks for BP re-assessment."
    };
  }

  // General default fallback
  return {
    diagnosis: "General wellness consultation. Symptoms suggest mild seasonal fatigue and stress-related tension.",
    soapNotes: {
      subjective: "Patient complains of general fatigue, poor sleep quality, and mild muscle soreness in neck and shoulders. Under high work pressure recently.",
      objective: "Vitals: BP: 120/80 mmHg, HR: 70 bpm, Temp: 98.6 F. General: Well-groomed, alert, cooperative. Neck: Mild paraspinal muscular tenderness. No lymphadenopathy.",
      assessment: "Stress-induced fatigue and muscle tension.",
      plan: "1. Discuss sleep hygiene (screen-free wind-down, consistent hours).\n2. Recommend light stretching and regular hydration.\n3. Suggest over-the-counter Magnesium or Acetaminophen as needed for muscle soreness.\n4. Return if symptoms persist."
    },
    prescriptions: [],
    followUpRecommendation: "As needed."
  };
}

// Fallback Mock Assistant Command Parser
function getMockAICommandResponse(command: string, patients: Patient[]) {
  const norm = command.toLowerCase();

  if (norm.includes("queue") || norm.includes("waiting")) {
    return {
      text: "Opening the today's queue for you. You have 3 patients waiting.",
      action: { type: "NAVIGATE_QUEUE" }
    };
  }
  if (norm.includes("appointment") || norm.includes("schedule")) {
    return {
      text: "Navigating you to the appointments schedule and calendar portal.",
      action: { type: "NAVIGATE_APPOINTMENTS" }
    };
  }
  if (norm.includes("notif") || norm.includes("alert")) {
    return {
      text: "Opening the doctor's notifications center.",
      action: { type: "NAVIGATE_NOTIFICATIONS" }
    };
  }
  if (norm.includes("diabet") || norm.includes("sugar")) {
    const diabetic = patients.find(p => p.medicalHistory.conditions.some(c => c.toLowerCase().includes("diabet")));
    if (diabetic) {
      return {
        text: `Found patients with Diabetes. Displaying ${diabetic.name}'s comprehensive profile history.`,
        action: { type: "SHOW_PATIENT", patientId: diabetic.id }
      };
    }
    return {
      text: "Searching the clinical registry for patients with diabetes...",
      action: { type: "SEARCH_PATIENTS", query: "diabetes" }
    };
  }
  if (norm.includes("john") || norm.includes("doe") || norm.includes("hypertension")) {
    const p = patients.find(pat => pat.name.toLowerCase().includes("john"));
    if (p) {
      return {
        text: `Opening 360° patient record for John Doe (Essential Hypertension).`,
        action: { type: "SHOW_PATIENT", patientId: p.id }
      };
    }
  }
  if (norm.includes("jane") || norm.includes("smith") || norm.includes("asthma")) {
    const p = patients.find(pat => pat.name.toLowerCase().includes("jane"));
    if (p) {
      return {
        text: `Opening clinical record and consultation workspace for Jane Smith.`,
        action: { type: "SHOW_PATIENT", patientId: p.id }
      };
    }
  }
  if (norm.includes("robert") || norm.includes("chen") || norm.includes("neuropathy")) {
    const p = patients.find(pat => pat.name.toLowerCase().includes("robert"));
    if (p) {
      return {
        text: `Opening clinical profile for Robert Chen.`,
        action: { type: "SHOW_PATIENT", patientId: p.id }
      };
    }
  }

  return {
    text: `I've analyzed your instruction: "${command}". I'll help you navigate the system.`,
    action: { type: "MOCK_EXPLAIN" }
  };
}

startServer();
