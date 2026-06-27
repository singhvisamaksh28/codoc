import React from "react";
import { Shield, User } from "lucide-react";

interface RoleSelectorProps {
  activeRole: "doctor" | "patient";
  onChangeRole: (role: "doctor" | "patient") => void;
}

export default function RoleSelector({ activeRole, onChangeRole }: RoleSelectorProps) {
  return (
    <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200">
      <button
        onClick={() => onChangeRole("doctor")}
        className={`flex items-center space-x-1.5 px-4.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
          activeRole === "doctor"
            ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/15"
            : "text-slate-500 hover:text-slate-800"
        }`}
        id="btn-select-doctor"
      >
        <Shield className="h-3.5 w-3.5" />
        <span>Doctor Portal</span>
      </button>
      <button
        onClick={() => onChangeRole("patient")}
        className={`flex items-center space-x-1.5 px-4.5 py-2 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
          activeRole === "patient"
            ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/15"
            : "text-slate-500 hover:text-slate-800"
        }`}
        id="btn-select-patient"
      >
        <User className="h-3.5 w-3.5" />
        <span>Patient Portal</span>
      </button>
    </div>
  );
}
