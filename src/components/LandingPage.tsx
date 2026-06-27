import React, { useState } from "react";
import { 
  HeartPulse, Sparkles, Users, MessageSquare, 
  ArrowRight, Activity, Shield, Zap, RefreshCw, Calendar, FileText,
  Check, Phone, HelpCircle, CheckCircle2
} from "lucide-react";

interface LandingPageProps {
  onEnterPortal: (role: "doctor" | "patient") => void;
  waitingCount: number;
  scheduledCount: number;
  pendingRefillsCount: number;
}

export default function LandingPage({ 
  onEnterPortal, 
  waitingCount, 
  scheduledCount, 
  pendingRefillsCount 
}: LandingPageProps) {
  // Jazzy interactive states
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("monthly");
  const [selectedPlanModal, setSelectedPlanModal] = useState<"basic" | "plus" | "sales" | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", clinic: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleOpenModal = (plan: "basic" | "plus" | "sales") => {
    setSelectedPlanModal(plan);
    setSubmitSuccess(false);
    setFormData({ name: "", email: "", clinic: "", phone: "", message: "" });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitSuccess(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col justify-between animate-fade-in" id="landing-container">
      
      {/* Top Navbar */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 text-white p-2 rounded-xl flex items-center justify-center shadow-md shadow-indigo-600/20">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-sans font-black text-base text-slate-900 tracking-tight flex items-center gap-1.5">
              <span>Apex Clinical Suite</span>
              <span className="bg-indigo-50 text-indigo-700 font-extrabold border border-indigo-100 text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                v2.4 Active EMR
              </span>
            </h1>
          </div>
        </div>
        <div className="hidden sm:flex items-center space-x-2 text-[11px] font-bold text-slate-400 font-mono">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>HIPAA-COMPLIANT NETWORK</span>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 md:py-20 space-y-20">
        
        {/* Jazzy Main Headline */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-indigo-50 border border-indigo-100 text-indigo-700 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider animate-pulse">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Dual-Portal Healthcare Management</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">
            Where clinical speed meets <span className="text-indigo-600">patient autonomy.</span>
          </h2>
          <p className="text-sm md:text-base text-slate-500 font-bold leading-relaxed max-w-2xl mx-auto">
            A unified clinical EMR ecosystem. Dr. Alexander Ross, MD conducts consultations powered by ambient AI, while patients manage care through an elegant mobile companion portal.
          </p>
        </div>

        {/* Portal Access Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Doctor Portal Entry Card */}
          <div 
            onClick={() => onEnterPortal("doctor")}
            className="group bg-gradient-to-br from-slate-950 to-indigo-950 border border-indigo-900/50 rounded-3xl p-8 text-white shadow-xl hover:shadow-indigo-950/20 hover:border-indigo-500/50 transition-all cursor-pointer flex flex-col justify-between min-h-[340px] relative overflow-hidden"
          >
            {/* Abstract ambient backdrop pattern */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-600/30 transition-all duration-300"></div>
            
            <div>
              <div className="flex items-center justify-between">
                <div className="p-3 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 text-indigo-300">
                  <Activity className="h-6 w-6" />
                </div>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-black px-2.5 py-1 rounded-lg uppercase tracking-wider font-mono">
                  Clinician Portal
                </span>
              </div>
              
              <h3 className="text-2xl font-black tracking-tight mt-6 group-hover:text-indigo-300 transition-colors">
                Doctor Portal & EMR Workspace
              </h3>
              <p className="text-xs text-slate-300 mt-2 font-semibold leading-relaxed">
                Call patients, initiate dynamic consultation checklists, synthesize prescriptions, and dictate EMR charts with high-performance ambient AI.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-indigo-900/50 flex items-center justify-between">
              <div className="flex items-center gap-4 text-[11px] font-mono font-bold text-indigo-300">
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" /> {waitingCount} Queue
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> {scheduledCount} Slots
                </span>
              </div>
              <span className="flex items-center gap-1.5 text-xs font-bold text-white bg-indigo-600 group-hover:bg-indigo-500 px-4 py-2 rounded-xl transition-all shadow-md">
                <span>Enter Workspace</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>

          {/* Patient Portal Entry Card */}
          <div 
            onClick={() => onEnterPortal("patient")}
            className="group bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-indigo-500/30 transition-all cursor-pointer flex flex-col justify-between min-h-[340px] relative overflow-hidden"
          >
            {/* Abstract ambient backdrop pattern */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-slate-50 rounded-full blur-3xl pointer-events-none"></div>

            <div>
              <div className="flex items-center justify-between">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-100">
                  <Users className="h-6 w-6" />
                </div>
                <span className="text-[10px] bg-slate-100 text-slate-500 font-black px-2.5 py-1 rounded-lg uppercase tracking-wider font-mono">
                  Patient Portal
                </span>
              </div>
              
              <h3 className="text-2xl font-black tracking-tight mt-6 text-slate-900 group-hover:text-indigo-600 transition-colors">
                Patient Companion Mobile
              </h3>
              <p className="text-xs text-slate-400 mt-2 font-semibold leading-relaxed">
                Book teleconsultation timeslots, chat securely with your healthcare coordinators, request prescription refills, and review signed diagnostics reports instantly.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4 text-[11px] font-mono font-bold text-slate-500">
                <span className="flex items-center gap-1 text-emerald-600">
                  <Shield className="h-3.5 w-3.5" /> Secure SSL
                </span>
                <span className="flex items-center gap-1 text-indigo-600">
                  <RefreshCw className="h-3.5 w-3.5" /> Refills {pendingRefillsCount > 0 ? `(${pendingRefillsCount} Pending)` : 'Ready'}
                </span>
              </div>
              <span className="flex items-center gap-1.5 text-xs font-bold text-white bg-indigo-600 group-hover:bg-indigo-500 px-4 py-2 rounded-xl transition-all shadow-md">
                <span>Enter Portal</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>

        </section>

        {/* Jazzy Bento Feature Grid */}
        <section className="space-y-6">
          <div className="text-center">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Platform Ecosystem Core</h3>
            <p className="text-lg font-bold text-slate-800 mt-1">Four elements built for clinical performance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Bento Block 1 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl w-fit">
                <Activity className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-950">Orchestrated Queue</h4>
              <p className="text-[11.5px] text-slate-400 font-semibold leading-relaxed">
                Live waiting logs with custom prioritizing controls. Reorder patient entries effortlessly with direct feedback loops to the patient portal.
              </p>
            </div>

            {/* Bento Block 2 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl w-fit">
                <Sparkles className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-950">Ambient AI Copilot</h4>
              <p className="text-[11.5px] text-slate-400 font-semibold leading-relaxed">
                Generates live consultation suggestions, summarizes diagnoses, compiles ICD-10 medical classifications, and streamlines prescriptions.
              </p>
            </div>

            {/* Bento Block 3 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl w-fit">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-950">Encrypted Messaging</h4>
              <p className="text-[11.5px] text-slate-400 font-semibold leading-relaxed">
                Encrypted clinical chats allow seamless, prompt correspondence between clinical staff, receptionist dispatchers, and active patients.
              </p>
            </div>

            {/* Bento Block 4 */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl w-fit">
                <Zap className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-950">Refill Dispatch</h4>
              <p className="text-[11.5px] text-slate-400 font-semibold leading-relaxed">
                Automated refills loop with smart signature workflows, enabling patients to request and clinicians to sign off on medications in real-time.
              </p>
            </div>

          </div>
        </section>

        {/* Dynamic & Jazzy Pricing Plans Section */}
        <section className="space-y-10 border-t border-slate-200 pt-16" id="pricing-plans-section">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              <span>Predictable Growth</span>
            </div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">Flexible plans for any practice scale</h3>
            <p className="text-xs text-slate-500 font-bold max-w-xl mx-auto">
              Choose the tier suited to your daily patient traffic. All tiers include full access to the HIPAA-compliant database registries.
            </p>

            {/* Billing toggle */}
            <div className="inline-flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200/60 mt-4">
              <button 
                onClick={() => setBillingCycle("monthly")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${billingCycle === "monthly" ? "bg-white text-indigo-600 shadow-xs" : "text-slate-500 hover:text-slate-800"}`}
              >
                Monthly Billing
              </button>
              <button 
                onClick={() => setBillingCycle("annually")}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${billingCycle === "annually" ? "bg-white text-indigo-600 shadow-xs" : "text-slate-500 hover:text-slate-800"}`}
              >
                <span>Annual Billing</span>
                <span className="bg-emerald-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black">SAVE 20%</span>
              </button>
            </div>
          </div>

          {/* Standalone Highlight Box for Free Trial */}
          <div className="max-w-5xl mx-auto bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50/70 border-2 border-emerald-500/20 rounded-3xl p-6 md:p-8 shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="space-y-4 max-w-2xl relative z-10 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 bg-emerald-600 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Zero Risk • Full Ecosystem Sandbox</span>
              </div>
              <div className="space-y-1.5">
                <h4 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                  Start your 7-Day Free Trial of Solo Practice
                </h4>
                <p className="text-xs text-slate-600 font-bold leading-relaxed">
                  Experience full EMR workspace capabilities, doctor dictation templates, live queue management, and the patient companion portal with up to <span className="text-emerald-700 font-extrabold">100 patient slots</span>.
                </p>
              </div>

              {/* Quick Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[11px] font-bold text-slate-700">
                <div className="flex items-center gap-2">
                  <span className="p-1 bg-emerald-100 text-emerald-700 rounded-md">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>Unlimited Sandbox Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="p-1 bg-emerald-100 text-emerald-700 rounded-md">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>No Credit Card Required</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="p-1 bg-emerald-100 text-emerald-700 rounded-md">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>Full Mobile Companion Sync</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="p-1 bg-emerald-100 text-emerald-700 rounded-md">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>Instant Setup in 30 Seconds</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex-shrink-0 w-full md:w-auto text-center">
              <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-emerald-500/10 shadow-sm space-y-3.5 min-w-[240px]">
                <div className="space-y-0.5">
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">PROMOTIONAL OFFER</p>
                  <p className="text-2xl font-black text-slate-900">₹0 <span className="text-xs text-slate-400 font-bold">first 7 days</span></p>
                </div>
                <button
                  onClick={() => handleOpenModal("basic")}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md shadow-emerald-600/20 flex items-center justify-center gap-1.5 active:scale-98"
                >
                  <span>Activate Free Trial</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <p className="text-[9.5px] text-slate-400 font-bold">Cancel anytime with 1 click</p>
              </div>
            </div>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            {/* Plan 1: Basic */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6.5 shadow-sm hover:border-slate-350 transition-all flex flex-col justify-between relative overflow-hidden h-[460px]">
              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-100 rounded-bl-full pointer-events-none opacity-50"></div>
              
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] bg-slate-100 text-slate-500 font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-widest">
                    Basic Tier
                  </span>
                  <h4 className="text-xl font-black text-slate-900 mt-2">Solo Practice</h4>
                  <p className="text-[11px] text-slate-400 font-semibold mt-1">Perfect for local single-doctor clinics.</p>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-slate-900 tracking-tight">
                      {billingCycle === "monthly" ? "₹3,000" : "₹2,400"}
                    </span>
                    <span className="text-[10.5px] text-slate-400 font-bold">/ month</span>
                  </div>
                  <p className="text-[10.5px] text-emerald-600 font-bold mt-1.5 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded w-fit">
                    FREE 7-DAY TRIAL
                  </p>
                </div>

                <ul className="space-y-2 pt-2 text-[11px] font-semibold text-slate-600">
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>Up to <strong className="text-slate-800">100 patients</strong> managed</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>Real-time clinical queue logs</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>Standard secure messaging portal</span>
                  </li>
                  <li className="flex items-center gap-1.5 text-slate-400 line-through">
                    <Check className="h-4 w-4 text-slate-300" />
                    <span>AI-powered EMR dictation module</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-100">
                <button 
                  onClick={() => handleOpenModal("basic")}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all cursor-pointer active:scale-98"
                >
                  Start 7-Day Free Trial
                </button>
              </div>
            </div>

            {/* Plan 2: Plus */}
            <div className="bg-gradient-to-b from-indigo-950 to-slate-950 border border-indigo-500/30 rounded-3xl p-6.5 shadow-xl hover:shadow-indigo-950/25 transition-all flex flex-col justify-between relative overflow-hidden h-[460px] text-white transform md:-translate-y-2">
              <div className="absolute top-3 right-3 bg-indigo-500 text-white text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider animate-pulse z-10">
                RECOMMENDED
              </div>
              <div className="absolute -top-10 -right-10 w-28 h-28 bg-indigo-600/20 rounded-full blur-2xl pointer-events-none"></div>

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] bg-indigo-500/25 text-indigo-300 font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-widest">
                    Plus Tier
                  </span>
                  <h4 className="text-xl font-black text-white mt-2">Apex Growth</h4>
                  <p className="text-[11px] text-indigo-200/70 font-semibold mt-1">Best suited for busy municipal clinics.</p>
                </div>

                <div className="pt-2 border-t border-indigo-900/50">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-white tracking-tight">
                      {billingCycle === "monthly" ? "₹15,000" : "₹12,000"}
                    </span>
                    <span className="text-[10.5px] text-indigo-300 font-bold">/ month</span>
                  </div>
                  <p className="text-[10px] text-indigo-200 mt-1.5 font-bold">Comprehensive EMR + High-Speed Queue</p>
                </div>

                <ul className="space-y-2 pt-2 text-[11px] font-semibold text-slate-300">
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Up to <strong className="text-white font-black">5,000 patients</strong> managed</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Advanced EMR & automated reports</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Prioritized clinical queue algorithms</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Secure chat & digital refill pipelines</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Full AI Copilot ambient suggestions</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 mt-6 border-t border-indigo-900/50">
                <button 
                  onClick={() => handleOpenModal("plus")}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-lg shadow-indigo-600/30 active:scale-98"
                >
                  Get Started Instantly
                </button>
              </div>
            </div>

            {/* Plan 3: Advanced */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6.5 shadow-sm hover:border-slate-350 transition-all flex flex-col justify-between relative overflow-hidden h-[460px]">
              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-100 rounded-bl-full pointer-events-none opacity-50"></div>

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] bg-slate-100 text-slate-500 font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-widest">
                    Enterprise Tier
                  </span>
                  <h4 className="text-xl font-black text-slate-900 mt-2">Advanced Workspace</h4>
                  <p className="text-[11px] text-slate-400 font-semibold mt-1">Multi-site healthcare networks & hospitals.</p>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-slate-900 tracking-tight">Customizable</span>
                  </div>
                  <p className="text-[10.5px] text-slate-400 mt-1.5 font-bold">Configured precisely to clinical specifications</p>
                </div>

                <ul className="space-y-2 pt-2 text-[11px] font-semibold text-slate-600">
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span><strong className="text-slate-800">Unlimited patient EMR capacity</strong></span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>Dedicated database servers</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>SLA signed agreements + BAAs</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>Custom EHR/FHIR integrations API</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>Premium developer technical support</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-100">
                <button 
                  onClick={() => handleOpenModal("sales")}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 border border-slate-250/60 active:scale-98"
                >
                  <Phone className="h-3.5 w-3.5 text-indigo-600" />
                  <span>Talk to Sales</span>
                </button>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Action / Simulation Modal Overlay */}
      {selectedPlanModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-55 p-4 animate-fade-in">
          <div className="bg-white rounded-3xl border border-slate-150 max-w-md w-full p-6.5 shadow-2xl relative overflow-hidden space-y-4 text-xs font-semibold text-slate-700 animate-scale-up">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-sans font-black text-slate-900 text-sm flex items-center gap-1.5">
                <Sparkles className="h-4.5 w-4.5 text-indigo-600" />
                <span>
                  {selectedPlanModal === "basic" && "Begin Free Trial Enrollment"}
                  {selectedPlanModal === "plus" && "Get Started with Apex Plus"}
                  {selectedPlanModal === "sales" && "Request Enterprise Demonstration"}
                </span>
              </h3>
              <button 
                onClick={() => setSelectedPlanModal(null)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold transition-colors"
              >
                ✕
              </button>
            </div>

            {submitSuccess ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100 animate-bounce">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-black text-slate-900">Request Received Successfully!</h4>
                  <p className="text-slate-400 leading-relaxed font-semibold">
                    Thank you. A clinical systems coordinator will reach out to schedule onboarding shortly.
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedPlanModal(null)}
                  className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Return to Dashboard
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <p className="text-[11.5px] text-slate-400 font-semibold leading-relaxed">
                  {selectedPlanModal === "basic" && "Onboard your private practice securely. No credit card required. Up to 100 patient EMR folders included."}
                  {selectedPlanModal === "plus" && "Unlock high-volume patient support, AI-assisted consultation workflows, and prioritize active queue tracking."}
                  {selectedPlanModal === "sales" && "Request customized system configurations, dedicated Cloud storage servers, or migration guidance from legacy systems."}
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Your Full Name</label>
                    <input 
                      required 
                      type="text"
                      placeholder="Dr. Jordan Mitchell"
                      className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-indigo-500 rounded-xl p-3 text-xs font-bold"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Professional Email</label>
                    <input 
                      required 
                      type="email"
                      placeholder="jmitchell@metroprimary.org"
                      className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-indigo-500 rounded-xl p-3 text-xs font-bold"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Clinic Name / Organization</label>
                    <input 
                      required 
                      type="text"
                      placeholder="Metro Primary Care & Diagnostics"
                      className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-indigo-500 rounded-xl p-3 text-xs font-bold"
                      value={formData.clinic}
                      onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
                    />
                  </div>

                  {selectedPlanModal === "sales" && (
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Clinic Size or Custom Requirements</label>
                      <textarea
                        placeholder="Tell us about your multi-site locations, existing software solutions, or legacy data models..."
                        className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-indigo-500 rounded-xl p-3 text-xs font-bold min-h-16"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3.5">
                  <button 
                    type="button" 
                    onClick={() => setSelectedPlanModal(null)}
                    className="px-4 py-2 text-slate-500 hover:text-slate-800 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/15 cursor-pointer flex items-center gap-1.5 active:scale-98"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Details</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 px-6 text-center text-slate-500 font-semibold text-xs mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Apex Clinical Suite. All rights reserved. Secure Cloud Server Architecture.</p>
          <div className="flex items-center gap-4 text-slate-400 font-bold font-mono">
            <span>HIPAA SECURE</span>
            <span>&bull;</span>
            <span>EMR CLOUD INTEGRATION v2.4</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

