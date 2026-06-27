import React, { useState } from "react";
import { UserPlus, User, Mail, Calendar, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { Patient } from "../types";

interface PatientRegistrationProps {
  onRegister: (patientData: Partial<Patient>) => void;
  onNavigate: (tab: string) => void;
}

export default function PatientRegistration({ onRegister, onNavigate }: PatientRegistrationProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [address, setAddress] = useState("");
  const [insurance, setInsurance] = useState("");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [emergencyRelation, setEmergencyRelation] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !dob) {
      alert("Please enter all required fields.");
      return;
    }

    onRegister({
      name,
      email,
      contact: phone,
      dob,
      gender,
      address,
      insurance,
      emergencyContact: {
        name: emergencyName,
        phone: emergencyPhone,
        relationship: emergencyRelation
      },
      medicalHistory: {
        conditions: [],
        allergies: [],
        surgeries: [],
        familyHistory: []
      },
      activeMedications: [],
      pastMedications: []
    });

    setIsRegistered(true);
  };

  if (isRegistered) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs text-center space-y-4 animate-scale-up py-10 max-w-md mx-auto" id="registration-success">
        <div className="h-12 w-12 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-sans font-bold text-slate-900 text-sm">Account Registered Successfully</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed">
            Your patient profile and credentials have been initialized in our clinic registry. You can now schedule appointments or upload clinical reports immediately.
          </p>
        </div>
        <button
          onClick={() => {
            setIsRegistered(false);
            onNavigate('dashboard');
          }}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer"
        >
          Go to Patient Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4 max-w-md mx-auto" id="patient-registration-screen">
      <div className="border-b border-slate-100 pb-3">
        <h3 className="font-sans font-bold text-slate-900 text-sm flex items-center gap-1.5">
          <UserPlus className="h-4.5 w-4.5 text-emerald-500" />
          <span>Patient Registration</span>
        </h3>
        <p className="text-[10.5px] text-slate-500 mt-0.5">Register a secure clinical folder to connect directly with Dr. Alexander Ross.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-slate-700">
        
        {/* Core fields */}
        <div className="space-y-3">
          <h4 className="font-bold text-[10px] uppercase tracking-wider text-slate-400">Demographic Profile</h4>
          
          <div>
            <label className="block text-slate-600 mb-1">Full Legal Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Samuel Green"
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-emerald-500 rounded-lg p-2.5"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-slate-600 mb-1">Birth Date *</label>
              <input
                type="date"
                required
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-emerald-500 rounded-lg p-2.5 cursor-pointer"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-slate-600 mb-1">Biological Gender *</label>
              <select
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-emerald-500 rounded-lg p-2.5 cursor-pointer text-slate-800"
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-600 mb-1">Secure Email *</label>
            <input
              type="email"
              required
              placeholder="samuel.green@email.com"
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-emerald-500 rounded-lg p-2.5"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-slate-600 mb-1">Mobile Phone *</label>
            <input
              type="text"
              required
              placeholder="+1 (555) 012-3456"
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-emerald-500 rounded-lg p-2.5"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-slate-600 mb-1">Residential Address</label>
            <textarea
              placeholder="Street name, Apt #, State, ZIP"
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-emerald-500 rounded-lg p-2.5 min-h-16"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-slate-600 mb-1">Insurance ID Card (Optional)</label>
            <input
              type="text"
              placeholder="e.g. BCBS Gold #BC991002"
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-emerald-500 rounded-lg p-2.5"
              value={insurance}
              onChange={(e) => setInsurance(e.target.value)}
            />
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="border-t border-slate-100 pt-3 space-y-3">
          <h4 className="font-bold text-[10px] uppercase tracking-wider text-slate-400">Emergency Contact Detail</h4>
          
          <div>
            <label className="block text-slate-600 mb-1">Contact Full Name</label>
            <input
              type="text"
              placeholder="Jane Green"
              className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-emerald-500 rounded-lg p-2.5"
              value={emergencyName}
              onChange={(e) => setEmergencyName(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-slate-600 mb-1">Relationship</label>
              <input
                type="text"
                placeholder="Spouse, Mother, etc."
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-emerald-500 rounded-lg p-2.5"
                value={emergencyRelation}
                onChange={(e) => setEmergencyRelation(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-slate-600 mb-1">Contact Phone</label>
              <input
                type="text"
                placeholder="+1 (555) 012-3457"
                className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-emerald-500 rounded-lg p-2.5"
                value={emergencyPhone}
                onChange={(e) => setEmergencyPhone(e.target.value)}
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer text-center"
        >
          Confirm Registry Account
        </button>
      </form>
    </div>
  );
}
