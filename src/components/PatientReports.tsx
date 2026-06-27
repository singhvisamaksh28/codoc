import React, { useState } from "react";
import { FileUp, FileText, Download, Plus, CheckCircle2 } from "lucide-react";
import { Report } from "../types";

interface PatientReportsProps {
  reports: Report[];
  onUploadReport: (title: string, category: 'Lab Report' | 'Scan' | 'Prescription' | 'Note') => void;
}

export default function PatientReports({ reports, onUploadReport }: PatientReportsProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<'Lab Report' | 'Scan' | 'Prescription' | 'Note'>("Lab Report");
  const [showUpload, setShowUpload] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onUploadReport(title, category);
    setTitle("");
    setShowUpload(false);
  };

  return (
    <div className="space-y-4 max-w-md mx-auto" id="patient-reports-portal">
      <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
        <div>
          <h3 className="font-sans font-bold text-slate-900 text-sm">My Medical Files</h3>
          <p className="text-[10px] text-slate-500 mt-0.5">Secure clinical document archive & lab reports.</p>
        </div>
        <button
          onClick={() => setShowUpload(!showUpload)}
          className="text-[10px] bg-emerald-550 text-white bg-emerald-500 hover:bg-emerald-600 px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1 cursor-pointer shadow-sm shadow-emerald-500/10"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Report</span>
        </button>
      </div>

      {showUpload && (
        <form onSubmit={handleSubmit} className="bg-white border border-emerald-100 rounded-xl p-4 shadow-sm space-y-3.5 text-xs font-semibold text-slate-700 animate-fade-in">
          <h4 className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">Upload New Medical Record</h4>
          <div>
            <label className="block text-slate-500 mb-1">Document/File Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Blood Sugar Log, Lipids Lab Report"
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:outline-none rounded-lg p-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-slate-500 mb-1">Document Category</label>
            <select
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2 cursor-pointer text-slate-800"
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
            >
              <option value="Lab Report">Lab Report</option>
              <option value="Scan">Imaging Scan / X-Ray</option>
              <option value="Prescription">Prescription Slip</option>
              <option value="Note">Physician Reference Note</option>
            </select>
          </div>
          <div className="border-2 border-dashed border-slate-200 hover:border-emerald-500/30 rounded-xl p-4 text-center transition-all cursor-pointer bg-slate-50">
            <FileUp className="h-6 w-6 text-slate-400 mx-auto" />
            <p className="text-[10px] text-slate-400 mt-1 font-medium">Drag PDF here, or click to browse</p>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowUpload(false)}
              className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg"
            >
              Sign & Upload
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2.5">
        {reports.map((rep) => (
          <div key={rep.id} className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-2xs flex items-center justify-between hover:border-emerald-500/10 transition-colors">
            <div>
              <h4 className="font-bold text-xs text-slate-800 line-clamp-1">{rep.title}</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">
                {rep.category} &bull; Uploaded {rep.uploadDate}
              </p>
            </div>
            <button
              onClick={() => alert(`Downloading document: ${rep.title}`)}
              className="p-2 text-slate-400 hover:text-emerald-500 hover:bg-slate-50 border border-slate-200 rounded-lg cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
        {reports.length === 0 && (
          <p className="text-xs text-slate-400 py-12 text-center">No scans or medical reports uploaded yet.</p>
        )}
      </div>
    </div>
  );
}
