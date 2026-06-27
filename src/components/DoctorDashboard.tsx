import React from "react";
import { 
  Users, Calendar, ClipboardList, AlertCircle, 
  Play, ArrowRight, UserPlus, FileText, CheckCircle2, Clock, Sparkles, HeartPulse, ShieldCheck
} from "lucide-react";
import { QueueItem, Appointment, AIInsight, Prescription } from "../types";

interface DoctorDashboardProps {
  queue: QueueItem[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  insights: AIInsight[];
  onStartConsultation: (patientId: string) => void;
  onViewPatient: (patientId: string) => void;
  onApproveRefill: (prescriptionId: string) => void;
}

export default function DoctorDashboard({
  queue,
  appointments,
  prescriptions,
  insights,
  onStartConsultation,
  onViewPatient,
  onApproveRefill
}: DoctorDashboardProps) {
  // Compute metrics
  const waitingCount = queue.filter(q => q.status === 'Waiting').length;
  const completedCount = queue.filter(q => q.status === 'Completed').length;
  const priorityPatient = queue.find(q => q.status === 'Waiting' && q.priority);
  const pendingNotesCount = queue.filter(q => q.status === 'Completed').length; 
  
  // Refills pending approval
  const pendingRefills = prescriptions.filter(p => p.status === 'Refill Requested');

  // Next patient in waiting queue
  const nextPatient = queue.find(q => q.status === 'Waiting');

  // Find next upcoming appointment specifically
  const nextUpcoming = appointments.find(a => a.status === 'Scheduled');

  return (
    <div className="space-y-6 animate-fade-in" id="doctor-dashboard">
      {/* Welcome Banner / Bento-style Header */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(circle_at_right,rgba(99,102,241,0.15),transparent_70%)] pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Dr. Alexander Ross, MD</h2>
            <p className="text-xs text-slate-400 mt-1.5 max-w-xl">
              Clinic operations are active. You have <span className="text-emerald-400 font-bold">{waitingCount} patients waiting</span> in today's clinical queue.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {nextPatient && (
              <button
                onClick={() => onStartConsultation(nextPatient.patientId)}
                className="bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white px-5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Call Next Patient: {nextPatient.patientName}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Widgets Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Today's Queue Widget */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:border-indigo-500/30 transition-all flex flex-col justify-between h-40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Queue</span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <Users className="h-4.5 w-4.5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{waitingCount}</span>
              <span className="text-xs text-slate-400 font-bold">waiting ({completedCount} seen)</span>
            </div>
            <div className="mt-2 text-[11px] flex items-center space-x-1 font-semibold">
              {priorityPatient ? (
                <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-100 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3 text-red-500 animate-pulse" /> Urgent: {priorityPatient.patientName}
                </span>
              ) : (
                <span className="text-slate-500 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-emerald-500" /> Clinic queue orderly
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Upcoming Appointments Widget */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:border-indigo-500/30 transition-all flex flex-col justify-between h-40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Schedule</span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <Calendar className="h-4.5 w-4.5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {appointments.filter(a => a.status === 'Scheduled').length}
              </span>
              <span className="text-xs text-slate-400 font-bold">scheduled</span>
            </div>
            <div className="mt-2 text-[11px] text-slate-500 flex items-center gap-1 font-semibold truncate">
              <Clock className="h-3 w-3 text-slate-400" /> Next: {nextUpcoming?.patientName || "None"} at {nextUpcoming?.time || "--"}
            </div>
          </div>
        </div>

        {/* Refill Tasks Widget */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:border-indigo-500/30 transition-all col-span-1 md:col-span-2 flex flex-col justify-between h-40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Refill Requests</span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <ClipboardList className="h-4.5 w-4.5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {pendingRefills.length}
              </span>
              <span className="text-xs text-slate-400 font-bold">pending sign-off</span>
            </div>
            <div className="mt-2 text-[10px] flex flex-wrap gap-1 max-h-12 overflow-y-auto">
              {pendingRefills.slice(0, 3).map((ref, idx) => (
                <span key={idx} className="bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-lg font-bold border border-indigo-100">
                  {ref.patientName} &bull; {ref.medications.map(m => m.name).join(", ")}
                </span>
              ))}
              {pendingRefills.length === 0 && (
                <span className="text-slate-500 font-semibold text-[11px]">No refills pending review.</span>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Secondary Row: Upcoming wide bottom banner & AI insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: List of Appointments & Large Wide Upcoming Section */}
        <div className="lg:col-span-8 space-y-6 flex flex-col">
          
          {/* Upcoming wide bottom (as a large Bento panel) */}
          {nextUpcoming ? (
            <section className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <p className="text-emerald-800 text-[11px] font-extrabold uppercase tracking-widest mb-1.5">Upcoming Teleconsultation</p>
                <h3 className="text-2xl font-black text-emerald-950 tracking-tight">
                  {nextUpcoming.time} &bull; {nextUpcoming.patientName}
                </h3>
                <p className="text-emerald-700/75 text-xs font-medium mt-1">
                  {nextUpcoming.visitType} &bull; Clinical Review &bull; Primary EMR
                </p>
              </div>
              <div className="flex items-center gap-4.5 self-end sm:self-auto">
                <div className="w-12 h-12 rounded-full border-4 border-emerald-200 bg-white flex items-center justify-center font-black text-emerald-800 text-xs font-mono">
                  15m
                </div>
                <button 
                  onClick={() => onStartConsultation(nextUpcoming.patientId)}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-2xl shadow-lg shadow-emerald-200 transition-all cursor-pointer active:scale-98"
                >
                  Join Meeting
                </button>
              </div>
            </section>
          ) : (
            <section className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 flex items-center justify-between">
              <div className="flex-1">
                <p className="text-emerald-800 text-[11px] font-extrabold uppercase tracking-widest mb-1">Clinic Status</p>
                <h3 className="text-xl font-bold text-emerald-950">All Consultations Completed</h3>
                <p className="text-emerald-700/70 text-xs mt-0.5">Ready to review records or admit from queue.</p>
              </div>
            </section>
          )}

          {/* List of upcoming consultations inside bento block */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex-1">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-sans font-bold text-slate-800 text-sm flex items-center space-x-2">
                <Calendar className="h-4.5 w-4.5 text-indigo-600" />
                <span>Today's Appointment Log</span>
              </h3>
              <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-lg font-bold font-mono">
                {appointments.length} Total
              </span>
            </div>
            
            <div className="mt-4 divide-y divide-slate-100">
              {appointments.slice(0, 4).map((appt) => (
                <div key={appt.id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-indigo-50 h-10 w-10 rounded-xl flex items-center justify-center text-indigo-700 font-bold text-xs uppercase border border-indigo-100">
                      {appt.patientName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{appt.patientName}</h4>
                      <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                        {appt.visitType} &bull; Dr. Ross &bull; {appt.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
                      {appt.time}
                    </span>
                    <button
                      onClick={() => onStartConsultation(appt.patientId)}
                      className="p-2 bg-white hover:bg-indigo-50 text-indigo-600 hover:text-indigo-700 rounded-xl border border-slate-200 hover:border-indigo-200 transition-all cursor-pointer"
                      title="Start Consultation Now"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </button>
                    <button
                      onClick={() => onViewPatient(appt.patientId)}
                      className="p-2 bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-700 rounded-xl border border-slate-200 transition-all cursor-pointer"
                      title="View Patient Dossier"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              {appointments.length === 0 && (
                <p className="text-xs text-slate-400 py-6 text-center">No appointments scheduled.</p>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: AI insights styled as Tall Accent Bento Card */}
        <div className="lg:col-span-4">
          <section className="bg-indigo-950 text-white rounded-3xl p-6 flex flex-col justify-between h-full min-h-[440px] relative overflow-hidden shadow-xl border border-indigo-900">
            {/* Abstract ambient backdrop pattern */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-700/30 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/30 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-indigo-300" />
                </div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-indigo-300">Clinician AI Insights</span>
              </div>

              <div>
                <h3 className="text-xl font-bold leading-tight text-white tracking-tight">
                  Adaptive health trends detected in elder profiles.
                </h3>
                <p className="text-xs text-indigo-200 mt-2 leading-relaxed">
                  System reviewed latest diagnostic records and patient messages. Active guidelines apply.
                </p>
              </div>

              <div className="space-y-3.5 pt-2">
                {insights.slice(0, 2).map((insight) => (
                  <div key={insight.id} className="p-3.5 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                    <p className="text-[10px] text-emerald-400 uppercase font-bold tracking-wider mb-1 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>{insight.title}</span>
                    </p>
                    <p className="text-[11px] text-slate-200 leading-relaxed font-semibold">{insight.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-indigo-900/50">
              <button 
                onClick={() => alert("Loading full analytic trends overlay...")}
                className="w-full py-3 bg-white hover:bg-slate-100 text-indigo-950 font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer active:scale-98"
              >
                Review Trends
              </button>
              <div className="mt-3 flex items-center justify-between text-[10px] text-indigo-350 font-mono font-bold">
                <span>Predictive Risk Engine</span>
                <span className="text-emerald-400">-15% Mobility Lag</span>
              </div>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}

