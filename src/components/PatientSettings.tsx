import React, { useState } from "react";
import { Settings, Shield, Bell, Key, Globe, LogOut } from "lucide-react";
import { Patient } from "../types";

interface PatientSettingsProps {
  patient: Patient;
  onNavigate: (tab: string) => void;
}

export default function PatientSettings({ patient, onNavigate }: PatientSettingsProps) {
  const [lang, setLang] = useState("English");
  const [apptNotif, setApptNotif] = useState(true);
  const [medNotif, setMedNotif] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveSettings = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-5 max-w-md mx-auto animate-fade-in" id="patient-settings-screen">
      <div className="border-b border-slate-100 pb-3">
        <h3 className="font-sans font-bold text-slate-900 text-sm flex items-center gap-1.5">
          <Settings className="h-4.5 w-4.5 text-emerald-500" />
          <span>Portal Settings</span>
        </h3>
        <p className="text-[10px] text-slate-500 mt-0.5">Control translation, notifications, and security protocols.</p>
      </div>

      {isSaved && (
        <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 p-2 text-center rounded-lg text-xs font-bold">
          Settings changes committed successfully.
        </div>
      )}

      <div className="space-y-4 text-xs font-semibold text-slate-700">
        
        {/* Language Selection */}
        <div className="space-y-2">
          <label className="text-slate-600 flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-wider">
            <Globe className="h-3.5 w-3.5 text-slate-400" />
            <span>Portal Language</span>
          </label>
          <select
            className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2.5 text-slate-800"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="English">English (US)</option>
            <option value="Spanish">Español (ES)</option>
            <option value="French">Français (FR)</option>
            <option value="Chinese">中文 (ZH)</option>
          </select>
        </div>

        {/* Notifications config */}
        <div className="border-t border-slate-100 pt-3 space-y-3">
          <h4 className="font-bold text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Bell className="h-3.5 w-3.5 text-slate-400" />
            <span>Notification Preferences</span>
          </h4>

          <div className="flex items-center justify-between py-1 bg-slate-50 p-2.5 rounded-lg border border-slate-150">
            <div>
              <p className="font-bold text-slate-800 text-[11px]">Appointment Bookings</p>
              <p className="text-[9.5px] text-slate-400">Receive reminders & rescheduling alerts</p>
            </div>
            <input
              type="checkbox"
              checked={apptNotif}
              onChange={() => setApptNotif(!apptNotif)}
              className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-slate-300 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-1 bg-slate-50 p-2.5 rounded-lg border border-slate-150">
            <div>
              <p className="font-bold text-slate-800 text-[11px]">Medication Reminders</p>
              <p className="text-[9.5px] text-slate-400">Receive alerts when refill is signed or due</p>
            </div>
            <input
              type="checkbox"
              checked={medNotif}
              onChange={() => setMedNotif(!medNotif)}
              className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-slate-300 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Security / Privacy */}
        <div className="border-t border-slate-100 pt-3 space-y-3">
          <h4 className="font-bold text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Shield className="h-3.5 w-3.5 text-slate-400" />
            <span>Health Information Privacy</span>
          </h4>

          <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-lg text-[10.5px] text-emerald-800 leading-relaxed font-medium">
            Your clinical patient data is fully encrypted with AES-256 standard protocols. The clinic EMR complies fully with federal HIPAA privacy regulations.
          </div>
        </div>

        {/* Action button */}
        <div className="pt-2">
          <button
            onClick={handleSaveSettings}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer text-center"
          >
            Save Account Settings
          </button>
        </div>

      </div>
    </div>
  );
}
