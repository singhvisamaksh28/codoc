import React, { useState } from "react";
import { Calendar, User, Building, Clock, CheckCircle2, ChevronRight } from "lucide-react";
import { Appointment } from "../types";

interface AppointmentBookingProps {
  onBookAppointment: (appt: Partial<Appointment>) => void;
  onNavigate: (tab: string) => void;
  patientId: string;
  patientName: string;
}

const DOCTORS = [
  { id: "doc-1", name: "Dr. Alexander Ross, MD", specialty: "Family Practice & Internal Medicine" },
  { id: "doc-2", name: "Dr. Clara Mendoza, MD", specialty: "Pulmonology & Asthma Specialist" },
  { id: "doc-3", name: "Dr. Jonathan Vance, MD", specialty: "Endocrinology & Diabetic Care" }
];

const CLINICS = [
  { id: "clin-1", name: "Metro Primary Care Clinic" },
  { id: "clin-2", name: "Asthma & Allergy Regional Center" },
  { id: "clin-3", name: "Diabetic Management & Wellness Hub" }
];

const VISIT_TYPES: ('In-Person' | 'Teleconsultation' | 'Follow-up')[] = [
  "In-Person",
  "Teleconsultation",
  "Follow-up"
];

const SLOTS = [
  "08:30 AM", "09:15 AM", "10:00 AM", "11:30 AM", 
  "01:15 PM", "02:30 PM", "03:45 PM", "04:30 PM"
];

export default function AppointmentBooking({
  onBookAppointment,
  onNavigate,
  patientId,
  patientName
}: AppointmentBookingProps) {
  const [selectedDoc, setSelectedDoc] = useState(DOCTORS[0].name);
  const [selectedClinic, setSelectedClinic] = useState(CLINICS[0].name);
  const [selectedType, setSelectedType] = useState<any>("In-Person");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      alert("Please choose a date and slot.");
      return;
    }

    onBookAppointment({
      patientId,
      patientName,
      doctorName: selectedDoc,
      clinicName: selectedClinic,
      visitType: selectedType,
      date: selectedDate,
      time: selectedTime
    });

    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs text-center space-y-4 animate-scale-up py-10" id="appt-success">
        <div className="h-12 w-12 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-md shadow-emerald-500/10">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-sans font-bold text-slate-900 text-sm">Appointment Booking Requested</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed">
            Your appointment request with {selectedDoc} on {selectedDate} at {selectedTime} has been successfully dispatched and confirmed.
          </p>
        </div>
        <button
          onClick={() => {
            setIsSuccess(false);
            onNavigate('dashboard');
          }}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4 max-w-md mx-auto" id="appointment-booking-portal">
      <div className="border-b border-slate-100 pb-3">
        <h3 className="font-sans font-bold text-slate-900 text-sm">Schedule a Clinical Visit</h3>
        <p className="text-[10.5px] text-slate-500 mt-0.5">Select doctor and available slot securely in real-time.</p>
      </div>

      <form onSubmit={handleBookSubmit} className="space-y-4 text-xs font-semibold text-slate-700">
        
        {/* Select Doctor */}
        <div>
          <label className="text-slate-600 mb-1 flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-wider">
            <User className="h-3.5 w-3.5 text-slate-400" />
            <span>Select Doctor</span>
          </label>
          <select
            className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2.5 text-slate-800 font-semibold cursor-pointer"
            value={selectedDoc}
            onChange={(e) => setSelectedDoc(e.target.value)}
          >
            {DOCTORS.map((d) => (
              <option key={d.id} value={d.name}>{d.name} ({d.specialty})</option>
            ))}
          </select>
        </div>

        {/* Select Clinic */}
        <div>
          <label className="text-slate-600 mb-1 flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-wider">
            <Building className="h-3.5 w-3.5 text-slate-400" />
            <span>Select Clinic</span>
          </label>
          <select
            className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2.5 text-slate-800 font-semibold cursor-pointer"
            value={selectedClinic}
            onChange={(e) => setSelectedClinic(e.target.value)}
          >
            {CLINICS.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Visit type */}
        <div>
          <label className="text-slate-600 mb-1.5 flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-wider">
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span>Visit Type</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            {VISIT_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`p-2.5 rounded-lg border font-bold text-[11px] transition-all cursor-pointer ${
                  selectedType === type
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Date picking */}
        <div>
          <label className="text-slate-600 mb-1 flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-wider">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            <span>Appointment Date</span>
          </label>
          <input
            type="date"
            required
            className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2.5 text-slate-800 font-semibold cursor-pointer"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        {/* Slots selection */}
        <div>
          <label className="text-slate-600 mb-2 flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-wider">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            <span>Available Time Slots</span>
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedTime(slot)}
                className={`py-2 rounded-md border text-[10.5px] font-mono font-bold transition-all cursor-pointer ${
                  selectedTime === slot
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-700 font-extrabold shadow-2xs'
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-600'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="pt-2 flex justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer text-center"
          >
            Confirm Booking
          </button>
        </div>
      </form>
    </div>
  );
}
