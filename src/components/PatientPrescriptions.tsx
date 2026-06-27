import React, { useState } from "react";
import { Download, HelpCircle, RefreshCw, ClipboardCheck, Sparkles } from "lucide-react";
import { Prescription } from "../types";

interface PatientPrescriptionsProps {
  prescriptions: Prescription[];
  onRequestRefill: (prescriptionId: string) => void;
  onAskQuestion: (question: string) => void;
}

export default function PatientPrescriptions({
  prescriptions,
  onRequestRefill,
  onAskQuestion
}: PatientPrescriptionsProps) {
  const [question, setQuestion] = useState("");
  const [askSuccess, setAskSuccess] = useState(false);

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    onAskQuestion(question);
    setQuestion("");
    setAskSuccess(true);
    setTimeout(() => setAskSuccess(false), 3000);
  };

  const handleDownload = (pres: Prescription) => {
    alert(`Downloading Official Pharmacological Prescription Slip #PRES-${pres.id.substring(0, 5)} approved by ${pres.doctorName}`);
  };

  return (
    <div className="space-y-4 max-w-md mx-auto" id="patient-prescriptions-portal">
      <div className="border-b border-slate-100 pb-3">
        <h3 className="font-sans font-bold text-slate-900 text-sm">My Active Medications</h3>
        <p className="text-[10px] text-slate-500 mt-0.5">Manage active prescription refills, dosages, and clinician guidelines.</p>
      </div>

      {/* Main medications log */}
      <div className="space-y-3">
        {prescriptions.map((pres) => (
          <div key={pres.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3 hover:border-emerald-500/10 transition-colors">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <div>
                <h4 className="font-bold text-xs text-slate-900">Signed by {pres.doctorName}</h4>
                <p className="text-[9.5px] text-slate-400">Approved: {pres.date}</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                pres.status === 'Active' 
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                  : 'bg-amber-50 text-amber-700 border border-amber-100 animate-pulse'
              }`}>
                {pres.status}
              </span>
            </div>

            <div className="space-y-2.5">
              {pres.medications.map((med, idx) => (
                <div key={idx} className="bg-slate-50 p-3 rounded-lg border border-slate-150 text-[11px] leading-relaxed">
                  <div className="flex items-center justify-between font-bold text-slate-800">
                    <span>{med.name}</span>
                    <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px]">{med.dosage}</span>
                  </div>
                  <p className="text-slate-500 text-[10px] mt-0.5">{med.frequency} &bull; {med.duration}</p>
                  <p className="text-slate-600 mt-1 italic font-medium">{med.instructions}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => handleDownload(pres)}
                className="text-[10.5px] text-slate-600 hover:text-slate-800 font-bold flex items-center gap-1 cursor-pointer bg-slate-100 hover:bg-slate-200 border border-slate-200 px-3 py-1.5 rounded-lg"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF Slip</span>
              </button>

              {pres.status === 'Active' && (
                <button
                  onClick={() => onRequestRefill(pres.id)}
                  className="bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white px-3 py-1.5 rounded-lg text-[10.5px] font-bold flex items-center gap-1 cursor-pointer transition-colors shadow-sm shadow-emerald-500/10"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Request Pharmacy Refill</span>
                </button>
              )}
            </div>
          </div>
        ))}
        {prescriptions.length === 0 && (
          <p className="text-xs text-slate-400 py-10 text-center">No prescriptions issued yet.</p>
        )}
      </div>

      {/* Ask Question block */}
      <div className="bg-slate-900 text-white rounded-xl p-4 shadow-sm border border-slate-850 space-y-3">
        <h4 className="font-bold text-emerald-400 text-xs flex items-center gap-1">
          <Sparkles className="h-4 w-4 animate-pulse" />
          <span>Ask Clinic About Medications</span>
        </h4>
        <p className="text-[10px] text-slate-300 leading-relaxed">
          Have a question about a dosage, side-effect, or scheduling? Ask reception or Dr. Ross securely.
        </p>

        {askSuccess ? (
          <div className="bg-emerald-950/40 border border-emerald-900 text-emerald-400 p-2.5 rounded-lg text-[10.5px] font-bold text-center">
            Question dispatched securely to clinic clinicians.
          </div>
        ) : (
          <form onSubmit={handleAskSubmit} className="space-y-2 text-xs font-semibold">
            <input
              type="text"
              required
              placeholder="e.g. Can I take Metformin on an empty stomach?"
              className="w-full bg-slate-950 border border-slate-800 focus:outline-none focus:border-emerald-500 rounded-lg p-2.5 text-white"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg text-[11px] font-bold cursor-pointer"
            >
              Dispatch Question
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
