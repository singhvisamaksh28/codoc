import React, { useState } from "react";
import { 
  User, ShieldAlert, HeartPulse, History, FileSpreadsheet, 
  Plus, Calendar, Mail, Phone, MapPin, Sparkles, Send, Play, FileUp 
} from "lucide-react";
import { Patient, Consultation, Prescription, Report, ChatMessage, MedicationItem } from "../types";

interface PatientProfileViewProps {
  patient: Patient;
  consultations: Consultation[];
  prescriptions: Prescription[];
  reports: Report[];
  messages: ChatMessage[];
  onStartConsultation: (patientId: string) => void;
  onUploadReport: (patientId: string, title: string, category: 'Lab Report' | 'Scan' | 'Prescription' | 'Note') => void;
  onSendMessage: (patientId: string, text: string) => void;
  onAddPrescription: (patientId: string, meds: MedicationItem[]) => void;
}

export default function PatientProfileView({
  patient,
  consultations,
  prescriptions,
  reports,
  messages,
  onStartConsultation,
  onUploadReport,
  onSendMessage,
  onAddPrescription
}: PatientProfileViewProps) {
  const [msgInput, setMsgInput] = useState("");
  const [reportTitle, setReportTitle] = useState("");
  const [reportCategory, setReportCategory] = useState<'Lab Report' | 'Scan' | 'Prescription' | 'Note'>('Lab Report');
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Filter clinical historical records linked to this patient
  const patientConsultations = consultations.filter(c => c.patientId === patient.id);
  const patientPrescriptions = prescriptions.filter(p => p.patientId === patient.id);
  const patientReports = reports.filter(r => r.patientId === patient.id);
  
  // Chat timeline
  const patientChat = messages.filter(m => m.senderId === patient.id || (m.senderRole === 'doctor' && m.text.includes(patient.name.split(' ')[0])));

  const handleSendMessage = () => {
    if (!msgInput.trim()) return;
    onSendMessage(patient.id, msgInput);
    setMsgInput("");
  };

  const handleUploadReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle.trim()) return;
    onUploadReport(patient.id, reportTitle, reportCategory);
    setReportTitle("");
    setShowUploadModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in" id="patient-profile-doctor-view">
      {/* Patient Header Summary Panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start space-x-4">
          <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 text-2xl font-bold border border-slate-200 uppercase">
            {patient.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-slate-900">{patient.name}</h2>
              <span className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                ID: {patient.id}
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {patient.gender} &bull; {patient.age} Years Old &bull; DOB: {patient.dob}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {patient.medicalHistory.allergies.map((all, i) => (
                <span key={i} className="bg-red-50 text-red-700 border border-red-100 text-[10px] px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
                  <ShieldAlert className="h-2.5 w-2.5" /> Allergy: {all}
                </span>
              ))}
              {patient.medicalHistory.allergies.length === 0 && (
                <span className="bg-slate-100 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-medium">
                  No Known Allergies
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Quick Consultation CTA */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onStartConsultation(patient.id)}
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center space-x-2 shadow-md shadow-emerald-500/15 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Start Active Consultation</span>
          </button>
        </div>
      </div>

      {/* Grid splits into left details, right historical timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column: Dossier detail sheets */}
        <div className="space-y-6 lg:col-span-1">
          {/* Demographic & Insurance */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
              <User className="h-3.5 w-3.5 text-slate-400" />
              <span>Contact & Insurance</span>
            </h3>
            
            <div className="space-y-3 text-xs text-slate-700 font-medium">
              <div className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-slate-400" />
                <span className="text-slate-800">{patient.email}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-slate-400" />
                <span className="text-slate-800">{patient.contact}</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <MapPin className="h-4 w-4 text-slate-400 mt-0.5" />
                <span className="text-slate-600 leading-relaxed">{patient.address}</span>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Insurance Provider</p>
                <p className="text-slate-800 font-bold mt-1 text-[11px]">{patient.insurance || "Not Provided"}</p>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Emergency Contact</p>
                <p className="text-slate-800 font-bold mt-1 text-[11px]">{patient.emergencyContact.name} ({patient.emergencyContact.relationship})</p>
                <p className="text-slate-500 font-mono text-[10px]">{patient.emergencyContact.phone}</p>
              </div>
            </div>
          </div>

          {/* Clinical Medical History summary */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
              <HeartPulse className="h-3.5 w-3.5 text-emerald-500" />
              <span>Medical History</span>
            </h3>

            <div className="space-y-3.5 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Active Conditions</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {patient.medicalHistory.conditions.map((cond, i) => (
                    <span key={i} className="bg-emerald-50 text-emerald-700 border border-emerald-100 font-semibold px-2 py-0.5 rounded-full text-[10px]">
                      {cond}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Surgeries History</span>
                <ul className="list-disc pl-4 mt-1.5 space-y-1 text-slate-600 font-medium">
                  {patient.medicalHistory.surgeries.map((surg, i) => <li key={i}>{surg}</li>)}
                  {patient.medicalHistory.surgeries.length === 0 && <span className="text-slate-400 text-[11px]">No surgical history.</span>}
                </ul>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Family Hereditary Log</span>
                <ul className="list-disc pl-4 mt-1.5 space-y-1 text-slate-600 font-medium">
                  {patient.medicalHistory.familyHistory.map((fam, i) => <li key={i}>{fam}</li>)}
                </ul>
              </div>
            </div>
          </div>

          {/* Current Active Medications list */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-500" />
                <span>Active Prescriptions</span>
              </h3>
            </div>
            
            <div className="space-y-3">
              {patient.activeMedications.map((med, i) => (
                <div key={i} className="bg-slate-50 border border-slate-150 p-3 rounded-lg space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{med.name}</span>
                    <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold px-1.5 py-0.5 rounded border border-emerald-100 uppercase tracking-wider">
                      {med.dosage}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium">{med.frequency} &bull; {med.duration}</p>
                  <p className="text-[10px] text-slate-600 italic leading-relaxed">{med.instructions}</p>
                </div>
              ))}
              {patient.activeMedications.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-4">No active medications registered.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Chronological records, Upload logs, Secure Chat */}
        <div className="space-y-6 lg:col-span-2">
          
          {/* Consultation History */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-1.5 border-b border-slate-100 pb-3">
              <History className="h-4 w-4 text-emerald-500" />
              <span>Visits & Consultation Log</span>
            </h3>

            <div className="space-y-5">
              {patientConsultations.map((con) => (
                <div key={con.id} className="border-l-2 border-emerald-500 pl-4 py-1 relative">
                  <div className="absolute -left-1.5 top-1.5 h-3 w-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{con.diagnosis}</span>
                    <span className="text-[11px] text-slate-500 font-mono font-medium flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {con.date}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 font-medium italic">"Complaints: {con.chiefComplaints}"</p>
                  
                  {con.soapNotes && (
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 bg-slate-50 p-2.5 rounded-lg border border-slate-150 text-[10.5px]">
                      <div>
                        <span className="font-bold text-slate-700">Subjective:</span>
                        <p className="text-slate-600 mt-0.5 leading-relaxed truncate max-w-full" title={con.soapNotes.subjective}>
                          {con.soapNotes.subjective}
                        </p>
                      </div>
                      <div>
                        <span className="font-bold text-slate-700">Objective:</span>
                        <p className="text-slate-600 mt-0.5 leading-relaxed truncate max-w-full" title={con.soapNotes.objective}>
                          {con.soapNotes.objective}
                        </p>
                      </div>
                      <div className="col-span-2 border-t border-slate-200 pt-1.5">
                        <span className="font-bold text-slate-700">Plan:</span>
                        <p className="text-slate-600 mt-0.5 leading-relaxed font-mono text-[10px]">
                          {con.soapNotes.plan}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {patientConsultations.length === 0 && (
                <p className="text-xs text-slate-400 py-6 text-center">No previous consultation records found.</p>
              )}
            </div>
          </div>

          {/* Medical Reports File manager */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-1.5">
                <FileSpreadsheet className="h-4 w-4 text-purple-500" />
                <span>Uploaded Scans & Lab Results</span>
              </h3>
              <button
                onClick={() => setShowUploadModal(true)}
                className="text-xs bg-purple-50 text-purple-600 hover:bg-purple-100 border border-purple-200 px-3 py-1.5 rounded-lg font-semibold flex items-center space-x-1 cursor-pointer"
              >
                <FileUp className="h-3.5 w-3.5" />
                <span>Upload Lab File</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {patientReports.map((rep) => (
                <div key={rep.id} className="bg-slate-50 border border-slate-150 rounded-lg p-3 flex items-center justify-between hover:bg-slate-100/50 transition-colors">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 line-clamp-1">{rep.title}</h4>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                      {rep.category} &bull; Uploaded {rep.uploadDate}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 bg-slate-200 px-2 py-1 rounded">
                    {rep.fileSize || "120 KB"}
                  </span>
                </div>
              ))}
              {patientReports.length === 0 && (
                <p className="text-xs text-slate-400 py-6 col-span-2 text-center">No scans or medical reports uploaded yet.</p>
              )}
            </div>
          </div>

          {/* Secure Messaging Interface */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-1.5 border-b border-slate-100 pb-3">
              <Mail className="h-4 w-4 text-emerald-500" />
              <span>Communication History</span>
            </h3>

            {/* Chats log */}
            <div className="space-y-3 max-h-56 overflow-y-auto p-2 bg-slate-50 rounded-xl border border-slate-150">
              {patientChat.map((msg) => {
                const isDoc = msg.senderRole === "doctor";
                return (
                  <div key={msg.id} className={`flex flex-col ${isDoc ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-md rounded-xl p-3 text-xs leading-relaxed ${
                      isDoc 
                        ? 'bg-emerald-600 text-white font-medium rounded-tr-none' 
                        : 'bg-white border border-slate-200 text-slate-800 font-medium rounded-tl-none'
                    }`}>
                      <p>{msg.text}</p>
                    </div>
                    <span className="text-[9px] text-slate-400 font-mono mt-1 px-1.5">
                      {new Date(msg.timestamp).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                );
              })}
              {patientChat.length === 0 && (
                <p className="text-xs text-slate-400 py-8 text-center">No chat logs found for this patient.</p>
              )}
            </div>

            {/* Quick response bar */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your secure doctor reply message here..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold py-2 px-3 focus:outline-none focus:bg-white focus:border-emerald-500"
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button
                onClick={handleSendMessage}
                className="bg-emerald-500 hover:bg-emerald-600 text-white p-2.5 rounded-lg flex items-center justify-center cursor-pointer shadow-sm shadow-emerald-500/10 active:scale-98"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Upload File Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl border border-slate-100 max-w-md w-full p-6 shadow-2xl animate-scale-up space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm">Upload Clinical Record for {patient.name}</h3>
              <button onClick={() => setShowUploadModal(false)} className="text-slate-400 hover:text-slate-600 text-sm font-bold">✕</button>
            </div>
            <form onSubmit={handleUploadReportSubmit} className="space-y-4 text-xs font-semibold text-slate-700">
              <div>
                <label className="block text-slate-600 mb-1">Document/File Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Coronary Angiogram Scan, Blood Sugar Log"
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-purple-500 focus:outline-none rounded-lg p-2.5"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-slate-600 mb-1">Category Type</label>
                <select
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2.5 cursor-pointer"
                  value={reportCategory}
                  onChange={(e) => setReportCategory(e.target.value as any)}
                >
                  <option value="Lab Report">Lab Report</option>
                  <option value="Scan">Imaging Scan / X-Ray</option>
                  <option value="Prescription">Prescription</option>
                  <option value="Note">Physician Reference Note</option>
                </select>
              </div>
              <div className="border-2 border-dashed border-slate-200 hover:border-purple-500 rounded-xl p-6 text-center transition-all cursor-pointer">
                <FileSpreadsheet className="h-8 w-8 text-purple-400 mx-auto" />
                <p className="text-[11px] text-slate-400 mt-2 font-medium">Drag file here, or click to browse local disk</p>
                <p className="text-[9px] text-slate-300 mt-1 uppercase font-bold">PDF, JPEG up to 5MB</p>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
                >
                  Upload & Sign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
