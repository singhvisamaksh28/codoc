import React from "react";
import { 
  Calendar, ClipboardList, FileSpreadsheet, Bell, MessageSquare, 
  BookOpen, Plus, Sparkles, ChevronRight, AlertCircle, RefreshCw 
} from "lucide-react";
import { Patient, Appointment, Prescription, Report, Notification } from "../types";

interface PatientDashboardProps {
  patient: Patient;
  appointments: Appointment[];
  prescriptions: Prescription[];
  reports: Report[];
  notifications: Notification[];
  onNavigate: (tab: string) => void;
  onRequestRefill: (prescriptionId: string) => void;
}

export default function PatientDashboard({
  patient,
  appointments,
  prescriptions,
  reports,
  notifications,
  onNavigate,
  onRequestRefill
}: PatientDashboardProps) {
  // Filters relative to this patient
  const myAppts = appointments.filter(a => a.patientId === patient.id && a.status === 'Scheduled');
  const myPrescriptions = prescriptions.filter(p => p.patientId === patient.id);
  const myReports = reports.filter(r => r.patientId === patient.id);
  const myNotifications = notifications.filter(n => n.role === 'patient' && !n.read);

  return (
    <div className="space-y-6 animate-fade-in pb-16" id="patient-mobile-dashboard">
      
      {/* Patient Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 border border-slate-800 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 bottom-0 top-0 w-1/2 bg-[radial-gradient(circle_at_bottom_right,rgba(99,102,241,0.12),transparent_75%)] pointer-events-none"></div>
        <div className="relative z-10 space-y-1.5">
          <p className="text-[10px] text-indigo-300 font-extrabold uppercase tracking-widest">My Patient Portal</p>
          <h2 className="text-xl font-bold tracking-tight">Welcome, {patient.name}</h2>
          <p className="text-xs text-slate-300 mt-1 max-w-md leading-relaxed font-semibold">
            Welcome to your digital clinic companion. You can manage visits, refill prescriptions, or request secure medical dossier reviews instantly.
          </p>
        </div>
      </div>

      {/* Quick Access Grid Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <button
          onClick={() => onNavigate('book-appointment')}
          className="bg-white border border-slate-200 hover:border-indigo-500/20 rounded-2xl p-5 shadow-sm hover:shadow-md text-left flex flex-col justify-between h-28 cursor-pointer transition-all"
        >
          <div className="bg-indigo-50 text-indigo-650 p-2 rounded-xl w-fit">
            <Calendar className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 leading-none">Book Slot</h4>
            <p className="text-[10px] text-slate-400 mt-1 font-semibold">Book a physician</p>
          </div>
        </button>

        <button
          onClick={() => onNavigate('chat')}
          className="bg-white border border-slate-200 hover:border-indigo-500/20 rounded-2xl p-5 shadow-sm hover:shadow-md text-left flex flex-col justify-between h-28 cursor-pointer transition-all"
        >
          <div className="bg-indigo-50 text-indigo-650 p-2 rounded-xl w-fit">
            <MessageSquare className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 leading-none">Secure Chat</h4>
            <p className="text-[10px] text-slate-400 mt-1 font-semibold">Ask doctor / reception</p>
          </div>
        </button>

        <button
          onClick={() => onNavigate('medical-history')}
          className="bg-white border border-slate-200 hover:border-indigo-500/20 rounded-2xl p-5 shadow-sm hover:shadow-md text-left flex flex-col justify-between h-28 cursor-pointer transition-all"
        >
          <div className="bg-indigo-50 text-indigo-650 p-2 rounded-xl w-fit">
            <ClipboardList className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 leading-none">My EMR Records</h4>
            <p className="text-[10px] text-slate-400 mt-1 font-semibold">View diagnoses & notes</p>
          </div>
        </button>

        <button
          onClick={() => onNavigate('reports')}
          className="bg-white border border-slate-200 hover:border-indigo-500/20 rounded-2xl p-5 shadow-sm hover:shadow-md text-left flex flex-col justify-between h-28 cursor-pointer transition-all"
        >
          <div className="bg-indigo-50 text-indigo-650 p-2 rounded-xl w-fit">
            <FileSpreadsheet className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 leading-none">Lab Reports</h4>
            <p className="text-[10px] text-slate-400 mt-1 font-semibold">Files ({myReports.length})</p>
          </div>
        </button>
      </div>

      {/* Upcoming Visits Widget */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <Calendar className="h-4.5 w-4.5 text-indigo-600" />
            <span>Upcoming Appointment</span>
          </h3>
          <button onClick={() => onNavigate('appointments')} className="text-[10.5px] font-bold text-indigo-650 hover:text-indigo-850">
            View All
          </button>
        </div>

        {myAppts.length > 0 ? (
          myAppts.slice(0, 1).map((appt) => (
            <div key={appt.id} className="bg-indigo-50/40 border border-indigo-100 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <p className="font-bold text-xs text-slate-900">{appt.doctorName}</p>
                <p className="text-[10px] text-slate-500 mt-0.5 font-semibold">{appt.visitType} &bull; {appt.clinicName}</p>
                <p className="text-[10px] text-indigo-700 font-extrabold mt-1.5 uppercase tracking-wide bg-white border border-indigo-100 px-2.5 py-0.5 rounded-lg w-fit">
                  {appt.date} at {appt.time}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>
          ))
        ) : (
          <div className="text-center py-6 text-slate-400 text-xs font-semibold">
            No scheduled visits. Click above to book slots.
          </div>
        )}
      </div>

      {/* Recent Medications / Refills widget */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <ClipboardList className="h-4.5 w-4.5 text-indigo-600" />
            <span>Active Prescriptions ({myPrescriptions.length})</span>
          </h3>
          <button onClick={() => onNavigate('prescriptions')} className="text-[10.5px] font-bold text-indigo-650 hover:text-indigo-850">
            View List
          </button>
        </div>

        <div className="space-y-4">
          {myPrescriptions.map((pres) => (
            <div key={pres.id} className="bg-slate-50 border border-slate-150 p-4 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-slate-900">Issued by {pres.doctorName}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold">Date: {pres.date}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wide ${
                  pres.status === 'Active' 
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-150' 
                    : 'bg-amber-50 text-amber-700 border border-amber-150'
                }`}>
                  {pres.status}
                </span>
              </div>
              
              <div className="space-y-1.5">
                {pres.medications.map((m, idx) => (
                  <div key={idx} className="flex justify-between items-center text-[10.5px] border-t border-slate-150/50 pt-2 first:border-0 first:pt-0">
                    <span className="font-bold text-slate-700">{m.name} ({m.dosage})</span>
                    <span className="text-slate-500 text-[10px] font-bold">{m.frequency}</span>
                  </div>
                ))}
              </div>

              {pres.status === 'Active' && (
                <button
                  onClick={() => onRequestRefill(pres.id)}
                  className="w-full mt-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 py-2.5 rounded-xl text-[10.5px] font-extrabold flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5 animate-spin-slow" />
                  <span>Request Pharmacy Refill</span>
                </button>
              )}
            </div>
          ))}
          {myPrescriptions.length === 0 && (
            <p className="text-xs text-slate-400 py-4 text-center font-semibold">No active prescriptions issued yet.</p>
          )}
        </div>
      </div>

    </div>
  );
}
