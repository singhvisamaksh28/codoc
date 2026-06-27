import React, { useState, useEffect } from "react";
import { 
  Users, Calendar, FileText, Bell, Sparkles, MessageSquare, 
  Settings, LayoutDashboard, ShieldAlert, ClipboardCheck, ClipboardList,
  Smartphone, Maximize2, Minimize2, ShieldCheck, HeartPulse, RefreshCw, RefreshCw as ResetIcon
} from "lucide-react";
import { 
  Patient, QueueItem, Appointment, Consultation, 
  Prescription, Report, ChatMessage, Notification, AIInsight, MedicationItem 
} from "./types";

// Import components
import RoleSelector from "./components/RoleSelector";
import DoctorDashboard from "./components/DoctorDashboard";
import QueueManager from "./components/QueueManager";
import PatientProfileView from "./components/PatientProfileView";
import ConsultationWorkspace from "./components/ConsultationWorkspace";
import MedicalRecords from "./components/MedicalRecords";
import PrescriptionManager from "./components/PrescriptionManager";
import AIPortCommand from "./components/AIPortCommand";

// Import patient portal components
import PatientDashboard from "./components/PatientDashboard";
import AppointmentBooking from "./components/AppointmentBooking";
import PatientMessages from "./components/PatientMessages";
import PatientHistory from "./components/PatientHistory";
import PatientReports from "./components/PatientReports";
import PatientPrescriptions from "./components/PatientPrescriptions";
import PatientProfile from "./components/PatientProfile";
import PatientRegistration from "./components/PatientRegistration";
import PatientSettings from "./components/PatientSettings";
import LandingPage from "./components/LandingPage";
import { playPatientCallAnnouncement } from "./utils/tts";
import { getFallbackDbState } from "./utils/mockDb";

export default function App() {
  const [view, setView] = useState<"landing" | "portal">("landing");
  const [role, setRole] = useState<"doctor" | "patient">("doctor");
  const [dbState, setDbState] = useState<{
    patients: Patient[];
    queue: QueueItem[];
    appointments: Appointment[];
    consultations: Consultation[];
    prescriptions: Prescription[];
    reports: Report[];
    messages: ChatMessage[];
    notifications: Notification[];
    insights: AIInsight[];
  } | null>(null);

  // Doctor Navigation
  const [doctorTab, setDoctorTab] = useState<string>("dashboard");
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

  // Patient Navigation
  const [patientTab, setPatientTab] = useState<string>("dashboard");
  const [selectedPatientSessionId, setSelectedPatientSessionId] = useState<string>("pat-1"); // Defaults to John Doe for instant playability
  const [expandMobileFrame, setExpandMobileFrame] = useState<boolean>(false);

  // Fetch full EMR state from server with automatic client-side clinical mock fallback
  const fetchState = async () => {
    try {
      const response = await fetch("/api/db/state");
      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }
      const data = await response.json();
      setDbState(data);
    } catch (e) {
      console.warn("Backend server not fully reached. Activating zero-latency client-side EMR backup.", e);
      // Fallback to pre-compiled clinical schema
      const fallbackState = getFallbackDbState();
      setDbState(fallbackState);
    }
  };

  useEffect(() => {
    fetchState();
  }, []);

  const handleResetDatabase = async () => {
    if (confirm("Are you sure you want to reset the database to clinical seed configurations?")) {
      try {
        const response = await fetch("/api/db/reset", { method: "POST" });
        if (!response.ok) {
          throw new Error("Reset endpoint failed");
        }
        const data = await response.json();
        setDbState(data.db);
        alert("Database seeded successfully.");
      } catch (e) {
        console.warn("Could not reset on server. Resetting client-side clinical backup.", e);
        const fallbackState = getFallbackDbState();
        setDbState(fallbackState);
        alert("Client-side database reset successfully.");
      }
    }
  };

  // API wrappers to sync changes back to express and local state immediately

  const handleUpdateQueueStatus = async (queueId: string, status: 'Waiting' | 'In Consultation' | 'Completed') => {
    try {
      const response = await fetch(`/api/queue/${queueId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
    } catch (e) {
      console.warn("API failed, modifying queue status locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        return {
          ...prev,
          queue: prev.queue.map(item => item.id === queueId ? { ...item, status } : item)
        };
      });
    }
  };

  const handleAddToQueue = async (patientId: string, visitReason: string, priority: boolean) => {
    try {
      const response = await fetch("/api/queue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patientId, visitReason, priority })
      });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
    } catch (e) {
      console.warn("API failed, adding to queue locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        const patient = prev.patients.find(p => p.id === patientId);
        const newQueueItem: QueueItem = {
          id: `q-${Date.now()}`,
          queueNumber: `Q-${100 + prev.queue.length + 1}`,
          patientId,
          patientName: patient ? patient.name : "Unknown",
          age: patient ? patient.age : 30,
          gender: patient ? (patient.gender as 'Male' | 'Female' | 'Other') : "Other",
          appointmentTime: "08:30 AM",
          visitReason,
          waitingTime: "0 mins",
          status: "Waiting",
          priority
        };
        return {
          ...prev,
          queue: [...prev.queue, newQueueItem]
        };
      });
    }
  };

  const handleSaveConsultation = async (consultationData: Partial<Consultation>) => {
    try {
      const response = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(consultationData)
      });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
      alert("Consultation signed and saved to EMR successfully.");
      setDoctorTab("queue");
    } catch (e) {
      console.warn("API failed, saving consultation locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        const newConsultation: Consultation = {
          id: `con-${Date.now()}`,
          patientId: consultationData.patientId || "",
          patientName: consultationData.patientName || "",
          date: consultationData.date || new Date().toISOString().split("T")[0],
          chiefComplaints: consultationData.chiefComplaints || "",
          diagnosis: consultationData.diagnosis || "",
          treatmentPlan: consultationData.treatmentPlan || "",
          soapNotes: consultationData.soapNotes,
          transcription: consultationData.transcription,
          prescriptions: consultationData.prescriptions,
          followUpRecommendation: consultationData.followUpRecommendation
        };
        return {
          ...prev,
          consultations: [...prev.consultations, newConsultation]
        };
      });
      alert("Consultation signed and saved to client-side storage successfully.");
      setDoctorTab("queue");
    }
  };

  const handleStartConsultation = async (patId: string) => {
    setSelectedPatientId(patId);
    setDoctorTab("consultation");

    // Retrieve active patient name to play the clinical TTS broadcast
    const patient = dbState?.patients.find(p => p.id === patId);
    if (patient) {
      playPatientCallAnnouncement(patient.name);
    } else {
      const queueItem = dbState?.queue.find(q => q.patientId === patId);
      if (queueItem) {
        playPatientCallAnnouncement(queueItem.patientName);
      }
    }

    // Auto-advance active waiting queue item to "In Consultation" status
    const waitingQueueItem = dbState?.queue.find(q => q.patientId === patId && q.status === "Waiting");
    if (waitingQueueItem) {
      await handleUpdateQueueStatus(waitingQueueItem.id, "In Consultation");
    }
  };

  const handleAddPatient = async (patientData: Partial<Patient>) => {
    try {
      const response = await fetch("/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patientData)
      });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
    } catch (e) {
      console.warn("API failed, creating patient locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        const newPatient: Patient = {
          id: `pat-${Date.now()}`,
          name: patientData.name || "Unnamed Patient",
          age: patientData.age || 30,
          gender: (patientData.gender as 'Male' | 'Female' | 'Other') || "Other",
          contact: patientData.contact || "",
          email: patientData.email || "",
          dob: patientData.dob || "",
          address: patientData.address || "",
          insurance: patientData.insurance || "",
          emergencyContact: patientData.emergencyContact || { name: "", relationship: "", phone: "" },
          medicalHistory: patientData.medicalHistory || { conditions: [], allergies: [], surgeries: [], familyHistory: [] },
          activeMedications: patientData.activeMedications || [],
          pastMedications: patientData.pastMedications || []
        };
        return {
          ...prev,
          patients: [...prev.patients, newPatient]
        };
      });
    }
  };

  const handleUpdatePatient = async (patientId: string, updatedData: Partial<Patient>) => {
    try {
      const response = await fetch(`/api/patients/${patientId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData)
      });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
    } catch (e) {
      console.warn("API failed, updating patient locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        return {
          ...prev,
          patients: prev.patients.map(p => p.id === patientId ? { ...p, ...updatedData } : p)
        };
      });
    }
  };

  const handleBookAppointment = async (apptData: Partial<Appointment>) => {
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(apptData)
      });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
    } catch (e) {
      console.warn("API failed, booking appointment locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        const newAppt: Appointment = {
          id: `app-${Date.now()}`,
          patientId: apptData.patientId || "",
          patientName: apptData.patientName || "",
          doctorName: apptData.doctorName || "Dr. Alexander Ross, MD",
          clinicName: apptData.clinicName || "Metro Primary Care Clinic",
          date: apptData.date || "",
          time: apptData.time || "",
          visitType: (apptData.visitType as 'In-Person' | 'Teleconsultation' | 'Follow-up') || "In-Person",
          status: "Scheduled"
        };
        return {
          ...prev,
          appointments: [...prev.appointments, newAppt]
        };
      });
    }
  };

  const handleUploadReport = async (patientId: string, title: string, category: any) => {
    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patientId, title, category })
      });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
    } catch (e) {
      console.warn("API failed, uploading report locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        const newReport: Report = {
          id: `rep-${Date.now()}`,
          patientId,
          title,
          category,
          uploadDate: new Date().toISOString().split("T")[0],
          fileSize: "150 KB"
        };
        return {
          ...prev,
          reports: [...prev.reports, newReport]
        };
      });
    }
  };

  const handleSendMessage = async (senderId: string, senderRole: 'doctor' | 'patient', text: string) => {
    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ senderId, senderRole, text })
      });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
    } catch (e) {
      console.warn("API failed, sending message locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        const newMsg: ChatMessage = {
          id: `msg-${Date.now()}`,
          senderId,
          senderRole,
          text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        return {
          ...prev,
          messages: [...prev.messages, newMsg]
        };
      });
    }
  };

  const handleAddPrescription = async (patientId: string, meds: MedicationItem[]) => {
    const patientName = dbState?.patients.find(p => p.id === patientId)?.name || "A Patient";
    try {
      const response = await fetch("/api/prescriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patientId, patientName, medications: meds })
      });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
      alert("New clinical prescription formulated and transmitted successfully.");
    } catch (e) {
      console.warn("API failed, adding prescription locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        const newPres: Prescription = {
          id: `pres-${Date.now()}`,
          patientId,
          patientName,
          date: new Date().toISOString().split("T")[0],
          doctorName: "Dr. Alexander Ross, MD",
          status: "Active",
          medications: meds
        };
        return {
          ...prev,
          prescriptions: [...prev.prescriptions, newPres]
        };
      });
      alert("New clinical prescription formulated and saved locally.");
    }
  };

  const handleRequestRefill = async (prescriptionId: string) => {
    try {
      const response = await fetch(`/api/prescriptions/${prescriptionId}/refill`, { method: "POST" });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
      alert("Medication refill request successfully transmitted to Dr. Ross.");
    } catch (e) {
      console.warn("API failed, requesting refill locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        return {
          ...prev,
          prescriptions: prev.prescriptions.map(p => p.id === prescriptionId ? { ...p, status: "Refill Requested" as const } : p)
        };
      });
      alert("Medication refill request successfully placed.");
    }
  };

  const handleApproveRefill = async (prescriptionId: string) => {
    try {
      const response = await fetch(`/api/prescriptions/${prescriptionId}/approve-refill`, { method: "POST" });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
      alert("Refill signed off. Notification dispatched to patient dashboard.");
    } catch (e) {
      console.warn("API failed, approving refill locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        return {
          ...prev,
          prescriptions: prev.prescriptions.map(p => p.id === prescriptionId ? { ...p, status: "Active" as const } : p)
        };
      });
      alert("Refill signed off locally.");
    }
  };

  const handleMarkNotifRead = async (id: string) => {
    try {
      const response = await fetch(`/api/notifications/${id}/read`, { method: "PUT" });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
    } catch (e) {
      console.warn("API failed, marking notification read locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        return {
          ...prev,
          notifications: prev.notifications.map(n => n.id === id ? { ...n, read: true } : n)
        };
      });
    }
  };

  const handleMarkAllNotifRead = async (role: 'doctor' | 'patient') => {
    try {
      const response = await fetch("/api/notifications/read-all", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role })
      });
      if (!response.ok) throw new Error("API call failed");
      await fetchState();
    } catch (e) {
      console.warn("API failed, marking all notifications read locally.", e);
      setDbState(prev => {
        if (!prev) return null;
        return {
          ...prev,
          notifications: prev.notifications.map(n => n.role === role ? { ...n, read: true } : n)
        };
      });
    }
  };

  // AI Commands actions router
  const handleExecuteCommandAction = (action: { type: string; patientId?: string; query?: string; text: string }) => {
    switch (action.type) {
      case "NAVIGATE_QUEUE":
        setDoctorTab("queue");
        break;
      case "NAVIGATE_APPOINTMENTS":
        setDoctorTab("prescriptions");
        break;
      case "NAVIGATE_NOTIFICATIONS":
        // just alert or open
        alert(`Console Action: ${action.text}`);
        break;
      case "SHOW_PATIENT":
        if (action.patientId) {
          setSelectedPatientId(action.patientId);
          setDoctorTab("patient-profile");
        }
        break;
      case "START_CONSULTATION":
        if (action.patientId) {
          setSelectedPatientId(action.patientId);
          setDoctorTab("consultation");
        }
        break;
      default:
        break;
    }
  };

  if (!dbState) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 space-y-3 font-medium">
        <RefreshCw className="h-8 w-8 text-indigo-600 animate-spin" />
        <p className="text-sm text-slate-500 font-bold">Connecting to clinical server EMR registry...</p>
      </div>
    );
  }

  // Active patient for consultation or profile
  const activePatient = dbState.patients.find(p => p.id === selectedPatientId) || dbState.patients[0];
  const activeSessionPatient = dbState.patients.find(p => p.id === selectedPatientSessionId) || dbState.patients[0];

  if (view === "landing") {
    return (
      <LandingPage 
        onEnterPortal={(selectedRole) => {
          setRole(selectedRole);
          setView("portal");
          fetchState();
        }}
        waitingCount={dbState.queue.filter(q => q.status === "Waiting").length}
        scheduledCount={dbState.appointments.filter(a => a.status === "Scheduled").length}
        pendingRefillsCount={dbState.prescriptions.filter(p => p.status === "Refill Requested").length}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800" id="portal-root">
      
      {/* Top Banner: Role Selection */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50 px-4 md:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 text-white p-2 rounded-xl flex items-center justify-center shadow-md shadow-indigo-600/10">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-sans font-extrabold text-base text-slate-900 tracking-tight flex items-center gap-1.5">
              <span>Apex Clinical Suite</span>
              <span className="bg-indigo-50 text-indigo-700 font-bold border border-indigo-100 text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Active EMR
              </span>
            </h1>
            <p className="text-[10.5px] text-slate-400 font-bold mt-0.5">Dual-portal healthcare management companion.</p>
          </div>
        </div>

        {/* Role toggle and DB reset */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setView("landing")}
            className="p-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl transition-all cursor-pointer flex items-center space-x-1 border border-indigo-100"
            title="Exit to Landing Page"
          >
            <span className="text-[10.5px] font-extrabold">Exit to Home</span>
          </button>

          <button
            onClick={handleResetDatabase}
            className="p-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-850 rounded-xl transition-all cursor-pointer flex items-center space-x-1"
            title="Reset Database Seed Data"
          >
            <ResetIcon className="h-3.5 w-3.5" />
            <span className="text-[10.5px] font-bold">Reset Seed</span>
          </button>

          <RoleSelector 
            activeRole={role} 
            onChangeRole={(newRole) => {
              setRole(newRole);
              fetchState();
            }} 
          />
        </div>
      </div>

      {/* Main Body */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        
        {role === "doctor" ? (
          
          /* ==============================================================
             DOCTOR PORTAL LAYOUT
             ============================================================== */
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6" id="doctor-portal-layout">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-span-1 space-y-4">
              <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-extrabold block">Doctor Operations</span>
                
                <nav className="space-y-1.5 text-xs font-bold text-slate-600">
                  <button
                    onClick={() => setDoctorTab("dashboard")}
                    className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
                      doctorTab === "dashboard" 
                        ? 'bg-indigo-50 text-indigo-750' 
                        : 'hover:bg-slate-50 hover:text-slate-850'
                    }`}
                  >
                    <LayoutDashboard className="h-4.5 w-4.5 text-slate-400" />
                    <span>Dashboard</span>
                  </button>

                  <button
                    onClick={() => setDoctorTab("queue")}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all cursor-pointer ${
                      doctorTab === "queue" 
                        ? 'bg-indigo-50 text-indigo-750' 
                        : 'hover:bg-slate-50 hover:text-slate-850'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Users className="h-4.5 w-4.5 text-slate-400" />
                      <span>Today's Queue</span>
                    </div>
                    {dbState.queue.filter(q => q.status === 'Waiting').length > 0 && (
                      <span className="bg-red-500 text-white font-bold text-[10px] h-5 w-5 rounded-full flex items-center justify-center animate-pulse">
                        {dbState.queue.filter(q => q.status === 'Waiting').length}
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      if (!selectedPatientId) setSelectedPatientId(dbState.patients[0]?.id || "");
                      setDoctorTab("patient-profile");
                    }}
                    className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
                      doctorTab === "patient-profile" 
                        ? 'bg-indigo-50 text-indigo-750' 
                        : 'hover:bg-slate-50 hover:text-slate-850'
                    }`}
                  >
                    <ClipboardList className="h-4.5 w-4.5 text-slate-400" />
                    <span>360 Patient Dossier</span>
                  </button>

                  <button
                    onClick={() => {
                      if (!selectedPatientId) setSelectedPatientId(dbState.patients[0]?.id || "");
                      setDoctorTab("consultation");
                    }}
                    className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
                      doctorTab === "consultation" 
                        ? 'bg-indigo-50 text-indigo-750' 
                        : 'hover:bg-slate-50 hover:text-slate-850'
                    }`}
                  >
                    <Sparkles className="h-4.5 w-4.5 text-slate-400" />
                    <span>AI Consultation</span>
                  </button>

                  <button
                    onClick={() => setDoctorTab("records")}
                    className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
                      doctorTab === "records" 
                        ? 'bg-indigo-50 text-indigo-750' 
                        : 'hover:bg-slate-50 hover:text-slate-850'
                    }`}
                  >
                    <FileText className="h-4.5 w-4.5 text-slate-400" />
                    <span>EMR Records</span>
                  </button>

                  <button
                    onClick={() => setDoctorTab("prescriptions")}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all cursor-pointer ${
                      doctorTab === "prescriptions" 
                        ? 'bg-indigo-50 text-indigo-750' 
                        : 'hover:bg-slate-50 hover:text-slate-850'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <ClipboardCheck className="h-4.5 w-4.5 text-slate-400" />
                      <span>Prescriptions & Refills</span>
                    </div>
                    {dbState.prescriptions.filter(p => p.status === 'Refill Requested').length > 0 && (
                      <span className="bg-amber-500 text-white font-bold text-[10px] px-1.5 py-0.5 rounded-full animate-bounce">
                        {dbState.prescriptions.filter(p => p.status === 'Refill Requested').length}
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => setDoctorTab("commands")}
                    className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
                      doctorTab === "commands" 
                        ? 'bg-indigo-950 text-white shadow-md shadow-indigo-950/20' 
                        : 'hover:bg-slate-50 hover:text-slate-850'
                    }`}
                  >
                    <Sparkles className="h-4.5 w-4.5 text-indigo-400 animate-pulse" />
                    <span>AI Command Center</span>
                  </button>
                </nav>
              </div>

              {/* Status Alert Banner */}
              <div className="bg-indigo-50/50 border border-indigo-100 rounded-3xl p-5 shadow-sm space-y-2">
                <div className="flex items-center gap-1.5 text-indigo-950 text-[11px] font-bold">
                  <ShieldCheck className="h-4 w-4 text-indigo-600" />
                  <span>Clinic Status: Active</span>
                </div>
                <p className="text-[10px] text-indigo-700/80 font-bold leading-relaxed">
                  Metro Primary Care is operating at normal queue speeds. Doctor: Dr. Alexander Ross, MD
                </p>
              </div>
            </div>

            {/* Main Area View */}
            <div className="lg:col-span-4 space-y-6">
              {doctorTab === "dashboard" && (
                <DoctorDashboard 
                  queue={dbState.queue}
                  appointments={dbState.appointments}
                  prescriptions={dbState.prescriptions}
                  insights={dbState.insights}
                  onStartConsultation={handleStartConsultation}
                  onViewPatient={(patId) => {
                    setSelectedPatientId(patId);
                    setDoctorTab("patient-profile");
                  }}
                  onApproveRefill={handleApproveRefill}
                />
              )}

              {doctorTab === "queue" && (
                <QueueManager 
                  queue={dbState.queue}
                  patients={dbState.patients}
                  onUpdateStatus={handleUpdateQueueStatus}
                  onAddToQueue={handleAddToQueue}
                  onStartConsultation={handleStartConsultation}
                  onViewPatient={(patId) => {
                    setSelectedPatientId(patId);
                    setDoctorTab("patient-profile");
                  }}
                  onReorderQueue={async (newQueue) => {
                    try {
                      await fetch("/api/queue/reorder", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ queue: newQueue })
                      });
                      await fetchState();
                    } catch (e) {
                      console.error(e);
                    }
                  }}
                />
              )}

              {doctorTab === "patient-profile" && (
                <PatientProfileView 
                  patient={activePatient}
                  consultations={dbState.consultations}
                  prescriptions={dbState.prescriptions}
                  reports={dbState.reports}
                  messages={dbState.messages}
                  onStartConsultation={handleStartConsultation}
                  onUploadReport={handleUploadReport}
                  onSendMessage={(patId, text) => handleSendMessage(patId, 'doctor', text)}
                  onAddPrescription={handleAddPrescription}
                />
              )}

              {doctorTab === "consultation" && (
                <ConsultationWorkspace 
                  patient={activePatient}
                  onSaveConsultation={handleSaveConsultation}
                  onNavigate={setDoctorTab}
                />
              )}

              {doctorTab === "records" && (
                <MedicalRecords 
                  consultations={dbState.consultations}
                  onNavigateToProfile={(patId) => {
                    setSelectedPatientId(patId);
                    setDoctorTab("patient-profile");
                  }}
                />
              )}

              {doctorTab === "prescriptions" && (
                <PrescriptionManager 
                  prescriptions={dbState.prescriptions}
                  patients={dbState.patients}
                  onApproveRefill={handleApproveRefill}
                  onAddPrescription={handleAddPrescription}
                />
              )}

              {doctorTab === "commands" && (
                <AIPortCommand onExecuteAction={handleExecuteCommandAction} />
              )}
            </div>

          </div>
        ) : (
          
          /* ==============================================================
             PATIENT PORTAL LAYOUT (SMARTPHONE WRAPPER MOCKUP!)
             ============================================================== */
          <div className="flex flex-col items-center justify-center space-y-6" id="patient-portal-layout">
            
            {/* Quick selectors for desktop reviewers */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm w-full max-w-md space-y-3.5 text-xs font-semibold text-slate-700">
              <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Desktop Review Settings</span>
              
              <div className="flex items-center justify-between gap-3">
                <label className="text-slate-600 font-bold text-[11px]">Select Active Patient:</label>
                <select
                  className="bg-slate-50 border border-slate-200 focus:outline-none rounded-lg p-2 font-bold text-slate-800"
                  value={selectedPatientSessionId}
                  onChange={(e) => {
                    setSelectedPatientSessionId(e.target.value);
                    setPatientTab("dashboard");
                  }}
                >
                  {dbState.patients.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} (ID: {p.id})</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-slate-500">Toggle Full Width:</span>
                <button
                  onClick={() => setExpandMobileFrame(!expandMobileFrame)}
                  className="bg-slate-50 hover:bg-slate-100 border border-slate-250 px-3 py-1.5 rounded-lg flex items-center space-x-1 font-bold cursor-pointer transition-all"
                >
                  {expandMobileFrame ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" />
                      <span>Phone Mode</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Responsive Mode</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Simulated iPhone Frame OR Responsive grid */}
            <div className={`transition-all duration-300 w-full ${
              expandMobileFrame ? 'max-w-xl' : 'max-w-sm'
            }`}>
              
              {/* Smartphone layout wrapper */}
              <div className="bg-slate-950 rounded-[40px] p-3.5 border-4 border-slate-850 shadow-2xl relative overflow-hidden ring-12 ring-slate-900/50">
                {/* Speaker mesh & Camera cutout notch */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 h-5 w-24 bg-slate-950 rounded-full z-40 flex items-center justify-center">
                  <div className="h-1 w-8 bg-slate-800 rounded-full mb-1"></div>
                </div>

                {/* Simulated Phone Screen Canvas */}
                <div className="bg-slate-50 rounded-[28px] overflow-hidden min-h-[640px] flex flex-col justify-between relative shadow-inner">
                  
                  {/* Status Bar */}
                  <div className="bg-white border-b border-slate-100 px-5 pt-4 pb-2 flex items-center justify-between text-[10px] font-bold text-slate-800 z-30 select-none">
                    <span>09:41 AM</span>
                    <div className="flex items-center space-x-1">
                      <span>5G</span>
                      <div className="h-3 w-5 bg-slate-800 rounded-sm border border-slate-800 p-0.5 flex items-center">
                        <div className="h-full w-4/5 bg-emerald-500 rounded-xs"></div>
                      </div>
                    </div>
                  </div>

                  {/* Portal Screen Contents */}
                  <div className="flex-1 p-4 overflow-y-auto max-h-[550px]">
                    {patientTab === "dashboard" && (
                      <PatientDashboard 
                        patient={activeSessionPatient}
                        appointments={dbState.appointments}
                        prescriptions={dbState.prescriptions}
                        reports={dbState.reports}
                        notifications={dbState.notifications}
                        onNavigate={setPatientTab}
                        onRequestRefill={handleRequestRefill}
                      />
                    )}

                    {patientTab === "book-appointment" && (
                      <AppointmentBooking 
                        onBookAppointment={handleBookAppointment}
                        onNavigate={setPatientTab}
                        patientId={activeSessionPatient.id}
                        patientName={activeSessionPatient.name}
                      />
                    )}

                    {patientTab === "chat" && (
                      <PatientMessages 
                        messages={dbState.messages}
                        patient={activeSessionPatient}
                        onSendMessage={(text) => handleSendMessage(activeSessionPatient.id, 'patient', text)}
                      />
                    )}

                    {patientTab === "medical-history" && (
                      <PatientHistory 
                        consultations={dbState.consultations.filter(c => c.patientId === activeSessionPatient.id)}
                        patientName={activeSessionPatient.name}
                      />
                    )}

                    {patientTab === "reports" && (
                      <PatientReports 
                        reports={dbState.reports.filter(r => r.patientId === activeSessionPatient.id)}
                        onUploadReport={(title, cat) => handleUploadReport(activeSessionPatient.id, title, cat)}
                      />
                    )}

                    {patientTab === "prescriptions" && (
                      <PatientPrescriptions 
                        prescriptions={dbState.prescriptions.filter(p => p.patientId === activeSessionPatient.id)}
                        onRequestRefill={handleRequestRefill}
                        onAskQuestion={(text) => handleSendMessage(activeSessionPatient.id, 'patient', `Question regarding medications: "${text}"`)}
                      />
                    )}

                    {patientTab === "settings" && (
                      <PatientSettings 
                        patient={activeSessionPatient}
                        onNavigate={setPatientTab}
                      />
                    )}
                  </div>

                  {/* Virtual Mobile Home Indicator / Swipe bar */}
                  <div className="bg-white border-t border-slate-100 py-3.5 flex items-center justify-around text-slate-400 text-xs font-bold select-none z-30 shadow-md">
                    <button
                      onClick={() => setPatientTab('dashboard')}
                      className={`flex flex-col items-center space-y-0.5 cursor-pointer ${patientTab === 'dashboard' ? 'text-emerald-600' : 'hover:text-slate-700'}`}
                    >
                      <LayoutDashboard className="h-4.5 w-4.5" />
                      <span className="text-[9px]">Home</span>
                    </button>

                    <button
                      onClick={() => setPatientTab('book-appointment')}
                      className={`flex flex-col items-center space-y-0.5 cursor-pointer ${patientTab === 'book-appointment' ? 'text-emerald-600' : 'hover:text-slate-700'}`}
                    >
                      <Calendar className="h-4.5 w-4.5" />
                      <span className="text-[9px]">Book</span>
                    </button>

                    <button
                      onClick={() => setPatientTab('chat')}
                      className={`flex flex-col items-center space-y-0.5 cursor-pointer ${patientTab === 'chat' ? 'text-emerald-600' : 'hover:text-slate-700'}`}
                    >
                      <MessageSquare className="h-4.5 w-4.5" />
                      <span className="text-[9px]">Chat</span>
                    </button>

                    <button
                      onClick={() => setPatientTab('settings')}
                      className={`flex flex-col items-center space-y-0.5 cursor-pointer ${patientTab === 'settings' ? 'text-emerald-600' : 'hover:text-slate-700'}`}
                    >
                      <Settings className="h-4.5 w-4.5" />
                      <span className="text-[9px]">Settings</span>
                    </button>
                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  );
}
