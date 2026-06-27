import React, { useState } from "react";
import { Search, Filter, FileText, Download, Share2, Eye, Calendar, User } from "lucide-react";
import { Consultation } from "../types";

interface MedicalRecordsProps {
  consultations: Consultation[];
  onNavigateToProfile: (patientId: string) => void;
}

export default function MedicalRecords({ consultations, onNavigateToProfile }: MedicalRecordsProps) {
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const filtered = consultations.filter((item) => {
    const matchesSearch = item.patientName.toLowerCase().includes(search.toLowerCase()) || 
                          item.diagnosis.toLowerCase().includes(search.toLowerCase()) ||
                          item.chiefComplaints.toLowerCase().includes(search.toLowerCase());
    const matchesDate = !dateFilter || item.date === dateFilter;
    return matchesSearch && matchesDate;
  });

  const handleExportPDF = (item: Consultation) => {
    alert(`Generating certified PDF report for ${item.patientName}'s visit dated ${item.date}. Downloading report...`);
  };

  const handleShareSecurely = (item: Consultation) => {
    alert(`Generating secure clinical token link for sharing record with verified providers.`);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6" id="medical-records-manager">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
            <FileText className="h-5 w-5 text-emerald-500" />
            <span>Clinic Medical Records (EMR)</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Browse and query historical consultations, diagnoses, and treatments across the clinic registry.
          </p>
        </div>
      </div>

      {/* Query Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by patient name, diagnosis, or complaints..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:outline-none rounded-lg text-xs font-semibold placeholder-slate-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2 min-w-40">
          <Calendar className="h-4 w-4 text-slate-400" />
          <input
            type="date"
            className="flex-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold py-2 px-3 focus:outline-none cursor-pointer"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </div>
      </div>

      {/* Grid of EMR records */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div key={item.id} className="border border-slate-200 hover:border-emerald-500/20 rounded-xl p-5 shadow-2xs hover:shadow-md transition-all space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 font-mono font-bold flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {item.date}
                </span>
                <h3 className="font-sans font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-slate-400" />
                  <span>{item.patientName}</span>
                </h3>
              </div>
              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                Consulted
              </span>
            </div>

            <div className="space-y-1 bg-slate-50 p-3 rounded-lg border border-slate-150 text-xs">
              <p className="font-bold text-slate-800">{item.diagnosis}</p>
              <p className="text-slate-500 text-[11px] italic mt-0.5">"Chief Complaint: {item.chiefComplaints}"</p>
              <p className="text-slate-600 mt-2 text-[11px] leading-relaxed line-clamp-2">
                {item.treatmentPlan}
              </p>
            </div>

            {/* Prescriptions suggested */}
            {item.prescriptions && item.prescriptions.length > 0 && (
              <div className="text-[11px] text-slate-600">
                <span className="font-bold text-slate-700">Issued medications:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {item.prescriptions.map((m, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-mono">
                      {m.name} {m.dosage}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => onNavigateToProfile(item.patientId)}
                className="text-xs text-emerald-600 hover:text-emerald-700 font-bold flex items-center gap-1 cursor-pointer"
              >
                <span>360 Patient File</span>
                <Eye className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => handleExportPDF(item)}
                  className="p-1.5 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg cursor-pointer"
                  title="Export Certified PDF"
                >
                  <Download className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => handleShareSecurely(item)}
                  className="p-1.5 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg cursor-pointer"
                  title="Share Securely"
                >
                  <Share2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-xs text-slate-400 py-12 text-center col-span-2">No clinical EMR records matched your query filters.</p>
        )}
      </div>
    </div>
  );
}
