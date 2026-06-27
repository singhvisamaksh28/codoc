import React, { useState } from "react";
import { Plus, Check, Search, Calendar, FileText, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { Prescription, MedicationItem, Patient } from "../types";

interface PrescriptionManagerProps {
  prescriptions: Prescription[];
  patients: Patient[];
  onApproveRefill: (prescriptionId: string) => void;
  onAddPrescription: (patientId: string, meds: MedicationItem[]) => void;
}

const MEDICATION_DB = [
  { name: "Lisinopril", dosage: "10mg", frequency: "Once daily", duration: "90 days", instructions: "Take in morning with water." },
  { name: "Albuterol HFA Inhaler", dosage: "90mcg", frequency: "As needed for wheezing", duration: "180 days", instructions: "Inhale 1-2 puffs." },
  { name: "Metformin ER", dosage: "1000mg", frequency: "Once daily with dinner", duration: "90 days", instructions: "Take with food to minimize stomach upset." },
  { name: "Gabapentin", dosage: "300mg", frequency: "Three times daily", dosageList: ["100mg", "300mg", "600mg"], duration: "60 days", instructions: "Take with or without food. May cause mild sleepiness." },
  { name: "Atorvastatin", dosage: "20mg", frequency: "Once daily at bedtime", duration: "90 days", instructions: "Avoid excessive grapefruit consumption." },
  { name: "Amoxicillin", dosage: "500mg", frequency: "Three times daily", duration: "10 days", instructions: "Finish entire bottle. Take with water." }
];

export default function PrescriptionManager({
  prescriptions,
  patients,
  onApproveRefill,
  onAddPrescription
}: PrescriptionManagerProps) {
  const [search, setSearch] = useState("");
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [selectedMeds, setSelectedMeds] = useState<MedicationItem[]>([]);

  // Filtering list
  const filtered = prescriptions.filter(p => p.patientName.toLowerCase().includes(search.toLowerCase()));

  // Active Refill requests pending Approval
  const refillRequests = prescriptions.filter(p => p.status === 'Refill Requested');

  const handleAddMedToForm = (med: typeof MEDICATION_DB[0]) => {
    const newItem: MedicationItem = {
      name: med.name,
      dosage: med.dosage,
      frequency: med.frequency,
      duration: med.duration,
      instructions: med.instructions
    };
    setSelectedMeds(prev => [...prev, newItem]);
  };

  const handleIssueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId || selectedMeds.length === 0) return;
    onAddPrescription(selectedPatientId, selectedMeds);
    setSelectedPatientId("");
    setSelectedMeds([]);
    setShowIssueModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in" id="prescription-management-portal">
      
      {/* Pending Refill Requests Banner */}
      {refillRequests.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 shadow-2xs space-y-3">
          <h3 className="text-sm font-bold text-amber-800 flex items-center gap-1.5">
            <AlertCircle className="h-4 w-4" />
            <span>Refill Requests Pending Sign-Off ({refillRequests.length})</span>
          </h3>
          <div className="divide-y divide-amber-200/50">
            {refillRequests.map((req) => (
              <div key={req.id} className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <p className="font-bold text-slate-900">{req.patientName}</p>
                  <p className="text-slate-600 mt-0.5">
                    Request Refill: {req.medications.map(m => `${m.name} ${m.dosage}`).join(", ")}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium">Original Date: {req.date} &bull; Issued by {req.doctorName}</p>
                </div>
                <button
                  onClick={() => onApproveRefill(req.id)}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 rounded-lg font-semibold flex items-center space-x-1 shadow-sm cursor-pointer self-start sm:self-center text-[11px]"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Sign & Transmit Refill</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Prescriptions grid */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
              <FileText className="h-5 w-5 text-emerald-500" />
              <span>Prescriptions Log & Formulary</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Issue secure prescriptions, manage patient refill catalogs, and search pharmacological archives.
            </p>
          </div>
          <button
            onClick={() => {
              setSelectedPatientId(patients[0]?.id || "");
              setShowIssueModal(true);
            }}
            className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-md shadow-emerald-500/10 cursor-pointer ml-auto md:ml-0"
          >
            <Plus className="h-4 w-4" />
            <span>Create New Prescription</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search prescriptions by patient name..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:outline-none rounded-lg text-xs font-semibold placeholder-slate-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Prescription List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((pres) => (
            <div key={pres.id} className="border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between border-b border-slate-100 pb-2.5">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{pres.patientName}</h4>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">Date: {pres.date} &bull; Doctor: {pres.doctorName}</p>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider border font-bold ${
                    pres.status === 'Active' 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                      : pres.status === 'Refill Requested'
                      ? 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse'
                      : 'bg-slate-100 text-slate-500 border-slate-200'
                  }`}>
                    {pres.status}
                  </span>
                </div>

                <div className="space-y-2.5 pt-2">
                  {pres.medications.map((med, idx) => (
                    <div key={idx} className="bg-slate-50 p-2.5 rounded-lg border border-slate-150 text-[11px] leading-relaxed">
                      <div className="flex items-center justify-between font-bold text-slate-800">
                        <span>{med.name}</span>
                        <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px]">{med.dosage}</span>
                      </div>
                      <p className="text-slate-500 text-[10px] mt-0.5">{med.frequency} &bull; {med.duration}</p>
                      <p className="text-slate-600 mt-1 italic font-medium">{med.instructions}</p>
                    </div>
                  ))}
                </div>
              </div>

              {pres.instructions && (
                <div className="text-[10px] text-slate-500 border-t border-slate-100 pt-2.5 italic">
                  Note: {pres.instructions}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Prescription Issuing Modal */}
      {showIssueModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl border border-slate-100 max-w-2xl w-full p-6 shadow-2xl animate-scale-up grid grid-cols-1 md:grid-cols-5 gap-6">
            
            <div className="col-span-full md:col-span-3 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-sm">Draft Clinical Prescription</h3>
                <button onClick={() => setShowIssueModal(false)} className="text-slate-400 hover:text-slate-600 text-sm font-bold md:hidden">✕</button>
              </div>

              <form onSubmit={handleIssueSubmit} className="space-y-4 text-xs font-semibold text-slate-700">
                <div>
                  <label className="block text-slate-600 mb-1">Select Patient Registry</label>
                  <select
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2.5 cursor-pointer text-slate-800 font-semibold"
                    value={selectedPatientId}
                    onChange={(e) => setSelectedPatientId(e.target.value)}
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>{p.name} (Age: {p.age}, Gender: {p.gender})</option>
                    ))}
                  </select>
                </div>

                {/* Selected meds listing */}
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Selected Medications ({selectedMeds.length})</span>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {selectedMeds.map((med, i) => (
                      <div key={i} className="bg-emerald-50/50 border border-emerald-200 rounded-lg p-2.5 flex items-start justify-between">
                        <div>
                          <p className="font-bold text-emerald-800">{med.name} {med.dosage}</p>
                          <p className="text-[10px] text-emerald-600 mt-0.5">{med.frequency} &bull; {med.duration}</p>
                          <p className="text-[10px] text-slate-500 italic mt-0.5">{med.instructions}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedMeds(prev => prev.filter((_, idx) => idx !== i))}
                          className="text-red-500 text-xs font-bold hover:text-red-700 bg-white border border-red-100 p-1.5 rounded-md shadow-2xs cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    {selectedMeds.length === 0 && (
                      <p className="text-slate-400 italic py-4 text-center">No medications selected yet. Click from the database on the right.</p>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowIssueModal(false)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={selectedMeds.length === 0}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white rounded-lg flex items-center space-x-1 cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Authorize & Transmit</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right Form column: Meds DB browser */}
            <div className="col-span-full md:col-span-2 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-4 space-y-3">
              <h4 className="font-bold text-slate-800 text-xs flex items-center justify-between pb-1 border-b border-slate-100">
                <span>Formulary Database</span>
                <span className="text-[9px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500">Formulary Approved</span>
              </h4>
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {MEDICATION_DB.map((med, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 p-2.5 rounded-lg flex flex-col justify-between hover:bg-slate-100 transition-all text-[11px] font-medium text-slate-700">
                    <div>
                      <div className="flex items-center justify-between font-bold text-slate-900">
                        <span>{med.name}</span>
                        <span className="bg-slate-200 text-slate-700 text-[9px] px-1.5 rounded">{med.dosage}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-0.5">{med.frequency}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddMedToForm(med)}
                      className="mt-2 text-[10px] text-emerald-600 hover:text-emerald-700 font-bold flex items-center space-x-1 border border-emerald-100 bg-emerald-50/50 hover:bg-emerald-50 px-2 py-1 rounded-md self-end cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Select</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
