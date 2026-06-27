import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, Mic, MicOff, AlertCircle, Play, Save, CheckCircle2, 
  FileText, Plus, Check, ChevronRight, Volume2, Globe, FileSignature 
} from "lucide-react";
import { Patient, Consultation, MedicationItem, SOAPNotes } from "../types";

interface ConsultationWorkspaceProps {
  patient: Patient;
  onSaveConsultation: (consultation: Partial<Consultation>) => void;
  onNavigate: (tab: string) => void;
}

// Simulated transcripts for excellent out-of-the-box clinical playability
const SCENARIOS = [
  {
    title: "Scenario 1: Asthma Exacerbation (Jane)",
    complaint: "Severe asthma cough, chest tightness, waking up at 3 AM coughing",
    transcript: "I've been feeling really short of breath for the last two days, doctor. Especially last night around 3:00 AM, I woke up with this tight chest and a dry cough that wouldn't stop. I've used my rescue Albuterol inhaler about five times since yesterday, but it only helps for like an hour and then the wheezing comes right back. It is pollen season and I've been spending a lot of time outside in the garden."
  },
  {
    title: "Scenario 2: Uncontrolled Hypertension (John)",
    complaint: "Pounding morning headaches, salt in diet",
    transcript: "Lately, I've been waking up with these dull, throbbing headaches right in the front of my head. They usually go away by lunchtime, but I've noticed I feel more tired in the afternoons too. I take my Lisinopril 10mg every single morning, but I'll admit I've been eating out a lot for business trips, which means way more salt than I should be having."
  },
  {
    title: "Scenario 3: Diabetic Neuropathy (Robert)",
    complaint: "Burning foot pain at night, Metformin stomach issues",
    transcript: "Doctor, the tingling and burning in my feet has gotten almost unbearable at night. It feels like pins and needles, or even mild electric shocks, and it's keeping me awake. I'm taking my Metformin ER daily, but it still makes my stomach feel a bit bloated and nauseous if I don't eat it exactly during dinner. My fasting blood sugar has been hovering around 140 or 145."
  }
];

export default function ConsultationWorkspace({
  patient,
  onSaveConsultation,
  onNavigate
}: ConsultationWorkspaceProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English (US)");
  const [chiefComplaints, setChiefComplaints] = useState("");
  const [transcript, setTranscript] = useState("");
  const [isAILoading, setIsAILoading] = useState(false);

  // AI suggestions state
  const [aiDiagnosis, setAiDiagnosis] = useState("");
  const [aiSoapNotes, setAiSoapNotes] = useState<SOAPNotes | null>(null);
  const [aiPrescriptions, setAiPrescriptions] = useState<MedicationItem[]>([]);
  const [aiFollowUp, setAiFollowUp] = useState("");

  // Live simulation variables
  const [simulatedTextIndex, setSimulatedTextIndex] = useState(-1);
  const [activeScenarioIndex, setActiveScenarioIndex] = useState(0);
  const [visualizerBars, setVisualizerBars] = useState<number[]>(Array(15).fill(10));
  const simulationInterval = useRef<any>(null);
  const barInterval = useRef<any>(null);

  // Sync initial chief complaints based on patient name or default
  useEffect(() => {
    if (patient.name.includes("Jane")) {
      setChiefComplaints("Persistent nocturnal cough and chest tightness");
      setActiveScenarioIndex(0);
    } else if (patient.name.includes("John")) {
      setChiefComplaints("Waking up with throbbing frontal headaches");
      setActiveScenarioIndex(1);
    } else if (patient.name.includes("Robert")) {
      setChiefComplaints("Foot numbness, burning sensations, and Metformin upset");
      setActiveScenarioIndex(2);
    } else {
      setChiefComplaints("Routine review checkup");
    }
  }, [patient]);

  // Voice recording animation simulation
  useEffect(() => {
    if (isRecording) {
      barInterval.current = setInterval(() => {
        setVisualizerBars(Array(15).fill(0).map(() => Math.floor(Math.random() * 40) + 10));
      }, 100);
    } else {
      clearInterval(barInterval.current);
      setVisualizerBars(Array(15).fill(10));
    }
    return () => clearInterval(barInterval.current);
  }, [isRecording]);

  // Text simulation effect (word-by-word clinical voice representation)
  const handleStartSimulation = (scenarioIdx: number) => {
    setIsRecording(true);
    setTranscript("");
    const scenario = SCENARIOS[scenarioIdx];
    setChiefComplaints(scenario.complaint);
    
    const words = scenario.transcript.split(" ");
    let currentIdx = 0;
    
    simulationInterval.current = setInterval(() => {
      if (currentIdx < words.length) {
        setTranscript(prev => prev + (prev ? " " : "") + words[currentIdx]);
        currentIdx++;
      } else {
        setIsRecording(false);
        clearInterval(simulationInterval.current);
      }
    }, 150); // Simulates fast human speech dictation
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    clearInterval(simulationInterval.current);
  };

  // Call Gemini AI Copilot API
  const handleGenerateAINotes = async () => {
    setIsAILoading(true);
    try {
      const response = await fetch("/api/ai/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transcript: transcript || "Routine checkup and clinical wellness guidance",
          chiefComplaints,
          patientId: patient.id
        })
      });
      const data = await response.json();
      
      setAiDiagnosis(data.diagnosis);
      setAiSoapNotes(data.soapNotes);
      setAiPrescriptions(data.prescriptions || []);
      setAiFollowUp(data.followUpRecommendation || "");
    } catch (error) {
      console.error("Error fetching Copilot:", error);
    } finally {
      setIsAILoading(false);
    }
  };

  // Apply drafts to local input and save
  const handleCompleteVisit = () => {
    onSaveConsultation({
      patientId: patient.id,
      patientName: patient.name,
      chiefComplaints,
      diagnosis: aiDiagnosis || "Routine Checkup / Follow-up completed",
      treatmentPlan: aiSoapNotes?.plan || "Standard clinical guidance maintained.",
      soapNotes: aiSoapNotes || {
        subjective: transcript || "Patient presented for review.",
        objective: "Vitals stable, general physical exam unremarkable.",
        assessment: aiDiagnosis || "Routine review checkup completed.",
        plan: "Patient instructed to follow up as scheduled."
      },
      prescriptions: aiPrescriptions,
      followUpRecommendation: aiFollowUp || "Review as needed"
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-fade-in" id="consultation-workspace">
      
      {/* Left Panel: Patient 360 Summary */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4 lg:col-span-1">
        <div className="border-b border-slate-100 pb-3">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Patient</span>
          <h3 className="font-sans font-bold text-slate-900 text-sm mt-0.5">{patient.name}</h3>
          <p className="text-[11px] text-slate-500 font-medium mt-0.5">{patient.gender}, {patient.age} years old</p>
        </div>

        {/* Clinical alerts */}
        <div className="space-y-3 text-xs">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Chief Complaints</span>
            <textarea
              className="w-full bg-slate-50 border border-slate-200 focus:outline-none focus:bg-white focus:border-emerald-500 rounded-lg p-2.5 font-medium text-slate-700 min-h-16"
              value={chiefComplaints}
              onChange={(e) => setChiefComplaints(e.target.value)}
              placeholder="Enter active complaints..."
            />
          </div>

          <div>
            <span className="text-[10px] text-red-500 font-bold uppercase tracking-wider block mb-1 flex items-center gap-1">
              <AlertCircle className="h-3 w-3" /> Allergies
            </span>
            <div className="bg-red-50 border border-red-100 text-red-700 p-2.5 rounded-lg font-bold">
              {patient.medicalHistory.allergies.join(", ") || "No Known Drug Allergies (NKDA)"}
            </div>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Active Conditions</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {patient.medicalHistory.conditions.map((c, i) => (
                <span key={i} className="bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded-full font-medium text-[10px]">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Current Medications</span>
            <div className="space-y-1.5 max-h-40 overflow-y-auto">
              {patient.activeMedications.map((m, i) => (
                <div key={i} className="bg-slate-50 border border-slate-150 p-2 rounded text-[10.5px]">
                  <p className="font-bold text-slate-800">{m.name} ({m.dosage})</p>
                  <p className="text-[9.5px] text-slate-500">{m.frequency} &bull; {m.duration}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Center Panel: Live Consultation Speech Dictation */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4 lg:col-span-2 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-sans font-bold text-slate-900 text-sm flex items-center space-x-2">
              <Volume2 className="h-4.5 w-4.5 text-emerald-500" />
              <span>Live Speech Consultation Scribe</span>
            </h3>
            
            {/* Lang switcher */}
            <div className="flex items-center space-x-1.5 bg-slate-100 border border-slate-250 px-2 py-1 rounded-lg text-[10px] font-bold text-slate-600">
              <Globe className="h-3.5 w-3.5 text-slate-400" />
              <select
                className="bg-transparent focus:outline-none cursor-pointer"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
              >
                <option value="English (US)">English (US)</option>
                <option value="Spanish (ES)">Spanish (ES)</option>
                <option value="Mandarin (ZH)">Mandarin (ZH)</option>
              </select>
            </div>
          </div>

          {/* Quick simulation buttons */}
          <div className="bg-slate-50 border border-slate-150 rounded-xl p-3 space-y-2">
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Simulate Patient Speech Scenario</span>
            <div className="flex flex-wrap gap-1.5">
              {SCENARIOS.map((sc, idx) => (
                <button
                  key={idx}
                  onClick={() => handleStartSimulation(idx)}
                  disabled={isRecording}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all flex items-center space-x-1 cursor-pointer ${
                    activeScenarioIndex === idx 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300' 
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 disabled:opacity-50'
                  }`}
                >
                  <Play className="h-2 w-2 fill-current" />
                  <span>{sc.title.split(":")[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Scribe Canvas & Visualization */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 relative min-h-64 flex flex-col justify-between">
            {/* Decibel visualizer bars */}
            <div className="flex items-center justify-center space-x-1 h-12">
              {visualizerBars.map((bar, idx) => (
                <div
                  key={idx}
                  className={`w-1 rounded-full transition-all duration-100 ${
                    isRecording ? 'bg-emerald-400' : 'bg-slate-700'
                  }`}
                  style={{ height: `${bar}px` }}
                ></div>
              ))}
            </div>

            {/* Dictated text stream */}
            <div className="flex-1 mt-4 text-xs font-semibold font-sans leading-relaxed text-slate-300">
              {transcript ? (
                <p className="animate-fade-in">{transcript}</p>
              ) : (
                <p className="text-slate-500 italic text-center pt-8">
                  Click a patient scenario button above, or start talking to generate real-time transcription logs...
                </p>
              )}
            </div>

            {/* Recording controller CTAs */}
            <div className="pt-4 flex items-center justify-between border-t border-slate-800 mt-4">
              <span className="text-[10px] font-mono text-slate-500">
                {isRecording ? "🔴 RECORDING dictation..." : "● SCRIBE IDLE"}
              </span>

              {isRecording ? (
                <button
                  onClick={handleStopRecording}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-[11px] font-bold flex items-center space-x-1.5 transition-all cursor-pointer shadow-lg shadow-red-500/10 active:scale-98"
                >
                  <MicOff className="h-3.5 w-3.5" />
                  <span>Stop Recording</span>
                </button>
              ) : (
                <button
                  onClick={() => setIsRecording(true)}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl text-[11px] font-bold flex items-center space-x-1.5 transition-all cursor-pointer shadow-lg shadow-emerald-500/10 active:scale-98"
                >
                  <Mic className="h-3.5 w-3.5 animate-pulse" />
                  <span>Start Microphone</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Generate copilot trigger */}
        <div className="pt-4 border-t border-slate-100 mt-4 flex justify-between gap-3">
          <button
            onClick={() => onNavigate('queue')}
            className="px-4 py-2 text-slate-600 hover:bg-slate-100 text-xs font-semibold rounded-lg"
          >
            Cancel Visit
          </button>
          <button
            onClick={handleGenerateAINotes}
            disabled={!transcript || isAILoading}
            className="flex-1 bg-emerald-500 hover:bg-emerald-600 active:scale-98 disabled:opacity-50 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <Sparkles className={`h-4 w-4 ${isAILoading ? 'animate-spin' : ''}`} />
            <span>{isAILoading ? 'Generating AI Summaries...' : 'Analyze Consultation with AI'}</span>
          </button>
        </div>
      </div>

      {/* Right Panel: AI Clinical Assistant (SOAP generator) */}
      <div className="bg-slate-900 border border-slate-800 text-white rounded-xl p-5 shadow-xl lg:col-span-1 space-y-4 flex flex-col justify-between">
        <div className="space-y-4 flex-1 overflow-y-auto max-h-[550px] pr-1">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Sparkles className="h-4.5 w-4.5 text-emerald-400" />
            <h3 className="font-sans font-bold text-sm text-emerald-300">AI Clinical Assistant</h3>
          </div>

          {isAILoading ? (
            <div className="py-20 text-center space-y-3">
              <Sparkles className="h-8 w-8 text-emerald-400 animate-spin mx-auto" />
              <p className="text-xs text-slate-400 font-medium">Gemini is drafting SOAP notes, compiling prescriptions, and running clinical checks...</p>
            </div>
          ) : aiSoapNotes ? (
            <div className="space-y-4 animate-fade-in text-xs font-medium">
              {/* Diagnosis assistance summary */}
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">Assisted Diagnosis</span>
                <p className="text-slate-300 mt-1 leading-relaxed font-sans">{aiDiagnosis}</p>
              </div>

              {/* SOAP notes blocks */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Drafted SOAP Notes</span>
                
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-1">
                  <h4 className="font-bold text-slate-400 text-[10px]">SUBJECTIVE (S)</h4>
                  <p className="text-slate-300 leading-relaxed">{aiSoapNotes.subjective}</p>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-1">
                  <h4 className="font-bold text-slate-400 text-[10px]">OBJECTIVE (O)</h4>
                  <p className="text-slate-300 leading-relaxed">{aiSoapNotes.objective}</p>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-1">
                  <h4 className="font-bold text-slate-400 text-[10px]">ASSESSMENT (A)</h4>
                  <p className="text-slate-300 leading-relaxed">{aiSoapNotes.assessment}</p>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 space-y-1">
                  <h4 className="font-bold text-slate-400 text-[10px]">PLAN (P)</h4>
                  <p className="text-slate-300 leading-relaxed font-mono text-[10.5px]">{aiSoapNotes.plan}</p>
                </div>
              </div>

              {/* Suggested Prescriptions block */}
              {aiPrescriptions.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Suggested Medications</span>
                  {aiPrescriptions.map((med, i) => (
                    <div key={i} className="bg-slate-950 p-3 rounded-lg border border-emerald-950 flex items-start justify-between">
                      <div className="space-y-0.5">
                        <p className="font-bold text-white text-[11px]">{med.name} {med.dosage}</p>
                        <p className="text-[10px] text-slate-400">{med.frequency} &bull; {med.duration}</p>
                        <p className="text-[10px] text-slate-300 italic">{med.instructions}</p>
                      </div>
                      <Check className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0 bg-emerald-950/50 p-0.5 rounded" />
                    </div>
                  ))}
                </div>
              )}

              {/* Follow-up recommendation */}
              {aiFollowUp && (
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Recommended Follow-up</span>
                  <p className="text-slate-200 mt-1">{aiFollowUp}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="py-20 text-center space-y-2 text-slate-500">
              <FileText className="h-8 w-8 mx-auto text-slate-600" />
              <p className="text-xs">No active notes drafted.</p>
              <p className="text-[10px] text-slate-600">Analyze a dictation session to generate structured clinical outcomes.</p>
            </div>
          )}
        </div>

        {/* Complete and Save CTAs */}
        {aiSoapNotes && !isAILoading && (
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <button
              onClick={handleCompleteVisit}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer shadow-lg shadow-emerald-500/10 active:scale-98"
            >
              <FileSignature className="h-4 w-4" />
              <span>Sign, Prescribe & Complete Visit</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
