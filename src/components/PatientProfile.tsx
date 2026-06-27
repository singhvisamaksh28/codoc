import React, { useState } from "react";
import { User, ShieldAlert, HeartPulse, ShieldCheck, Mail, Phone, MapPin } from "lucide-react";
import { Patient } from "../types";

interface PatientProfileProps {
  patient: Patient;
  onUpdateProfile: (updatedData: Partial<Patient>) => void;
}

export default function PatientProfile({ patient, onUpdateProfile }: PatientProfileProps) {
  const [email, setEmail] = useState(patient.email);
  const [phone, setPhone] = useState(patient.contact);
  const [address, setAddress] = useState(patient.address);
  const [emergencyPhone, setEmergencyPhone] = useState(patient.emergencyContact.phone);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      email,
      contact: phone,
      address,
      emergencyContact: {
        ...patient.emergencyContact,
        phone: emergencyPhone
      }
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3500);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4 max-w-md mx-auto" id="patient-profile-screen">
      <div className="border-b border-slate-100 pb-3">
        <h3 className="font-sans font-bold text-slate-900 text-sm">My Health Profile</h3>
        <p className="text-[10px] text-slate-500 mt-0.5">Manage credentials, contact details, and self-reported medical background.</p>
      </div>

      <div className="flex items-center space-x-3 bg-slate-50 border border-slate-150 p-3.5 rounded-xl">
        <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center font-bold uppercase text-lg border border-emerald-200">
          {patient.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <h4 className="font-bold text-xs text-slate-900">{patient.name}</h4>
          <p className="text-[10px] text-slate-500 mt-0.5">{patient.gender} &bull; DOB: {patient.dob}</p>
        </div>
      </div>

      {isSaved && (
        <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 p-2.5 rounded-lg text-xs font-bold text-center animate-fade-in">
          Profile demographic details updated successfully.
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4 text-xs font-semibold text-slate-700">
        <div className="space-y-3">
          <h4 className="font-bold text-slate-800 text-[10.5px] uppercase tracking-wider flex items-center gap-1">
            <Mail className="h-3.5 w-3.5 text-slate-400" />
            <span>Contact Information</span>
          </h4>

          <div>
            <label className="block text-slate-600 mb-1">Email Address</label>
            <input
              type="email"
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2.5"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-slate-600 mb-1">Mobile Phone Number</label>
            <input
              type="text"
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2.5"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-slate-600 mb-1">Residential Address</label>
            <textarea
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2.5 min-h-16"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
        </div>

        <div className="border-t border-slate-100 pt-3 space-y-3">
          <h4 className="font-bold text-slate-800 text-[10.5px] uppercase tracking-wider flex items-center gap-1">
            <User className="h-3.5 w-3.5 text-slate-400" />
            <span>Emergency Contact</span>
          </h4>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-[10px] text-slate-400">Full Name</p>
              <p className="text-slate-800 font-bold mt-0.5">{patient.emergencyContact.name}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400">Relationship</p>
              <p className="text-slate-800 font-bold mt-0.5">{patient.emergencyContact.relationship}</p>
            </div>
          </div>

          <div>
            <label className="block text-slate-600 mb-1">Emergency Phone Number</label>
            <input
              type="text"
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2.5"
              value={emergencyPhone}
              onChange={(e) => setEmergencyPhone(e.target.value)}
            />
          </div>
        </div>

        {/* Self-reported static clinical indicators */}
        <div className="border-t border-slate-100 pt-3 space-y-3">
          <h4 className="font-bold text-slate-800 text-[10.5px] uppercase tracking-wider flex items-center gap-1">
            <HeartPulse className="h-3.5 w-3.5 text-red-500" />
            <span>Clinical Background (EMR Verified)</span>
          </h4>

          <div className="space-y-2 text-xs">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Allergies Warning</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {patient.medicalHistory.allergies.map((all, i) => (
                  <span key={i} className="bg-red-50 text-red-700 border border-red-100 px-2 py-0.5 rounded font-bold text-[10px]">
                    {all}
                  </span>
                ))}
                {patient.medicalHistory.allergies.length === 0 && <span className="text-slate-500">None logged.</span>}
              </div>
            </div>

            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Diagnosed Chronic Conditions</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {patient.medicalHistory.conditions.map((cond, i) => (
                  <span key={i} className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded font-bold text-[10px]">
                    {cond}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer text-center"
        >
          Save Demographics Profile
        </button>
      </form>
    </div>
  );
}
