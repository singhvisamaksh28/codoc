import React from "react";
import { FileText, Calendar, Download, Eye, Clock, ShieldCheck } from "lucide-react";
import { Consultation } from "../types";

interface PatientHistoryProps {
  consultations: Consultation[];
  patientName: string;
}

export default function PatientHistory({ consultations, patientName }: PatientHistoryProps) {
  const handleDownloadPDF = (con: Consultation) => {
    alert(`Downloading Certified Physician EMR Statement for ${patientName} on ${con.date}`);
  };

  return (
    <div className="space-y-4 max-w-md mx-auto" id="patient-emr-history">
      <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
        <div>
          <h3 className="font-sans font-bold text-slate-900 text-sm">My Medical Records</h3>
          <p className="text-[10px] text-slate-500 mt-0.5">Historical visit summaries and official physician diagnostics.</p>
        </div>
        <span className="text-[9px] bg-slate-100 font-bold border border-slate-200 px-2.5 py-1 rounded-full text-slate-600 uppercase flex items-center gap-1">
          <ShieldCheck className="h-3 w-3 text-emerald-500" /> EMR Verified
        </span>
      </div>

      <div className="space-y-3.5">
        {consultations.map((con) => (
          <div key={con.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3 hover:border-emerald-500/10 transition-colors">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs">
              <div>
                <p className="font-bold text-slate-800 flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" /> {con.date}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">Metro Primary Care &bull; Dr. Alexander Ross, MD</p>
              </div>
              <button
                onClick={() => handleDownloadPDF(con)}
                className="p-1.5 hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-800 rounded-lg transition-colors cursor-pointer"
                title="Download Physician Statement"
              >
                <Download className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Diagnosed Condition</p>
                <p className="text-slate-900 font-bold mt-0.5">{con.diagnosis}</p>
              </div>

              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Chief Complaints</p>
                <p className="text-slate-600 italic mt-0.5 font-semibold">"{con.chiefComplaints}"</p>
              </div>

              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Plan & Treatment Guidance</p>
                <p className="text-slate-600 mt-0.5 leading-relaxed bg-slate-50 border border-slate-150 p-2.5 rounded-lg text-[11px] font-medium font-mono">
                  {con.treatmentPlan}
                </p>
              </div>

              {con.prescriptions && con.prescriptions.length > 0 && (
                <div className="pt-2 border-t border-slate-100/50">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1">Prescribed Medications</p>
                  <div className="flex flex-wrap gap-1">
                    {con.prescriptions.map((m, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-bold">
                        {m.name} {m.dosage}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {consultations.length === 0 && (
          <p className="text-xs text-slate-400 py-10 text-center">No EMR records found.</p>
        )}
      </div>
    </div>
  );
}
