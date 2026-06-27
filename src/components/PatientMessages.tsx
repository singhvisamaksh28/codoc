import React, { useState } from "react";
import { Send, User, MessageSquare, ShieldCheck } from "lucide-react";
import { ChatMessage, Patient } from "../types";

interface PatientMessagesProps {
  messages: ChatMessage[];
  patient: Patient;
  onSendMessage: (text: string) => void;
}

export default function PatientMessages({
  messages,
  patient,
  onSendMessage
}: PatientMessagesProps) {
  const [inputText, setInputText] = useState("");

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText("");
  };

  // Filter messages exchanged with this patient or where doctor replies to this patient
  const chatLog = messages.filter(
    m => m.senderId === patient.id || (m.senderRole === 'doctor' && m.text.includes(patient.name.split(' ')[0])) || m.senderRole === 'system'
  );

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-2xs flex flex-col justify-between max-w-md mx-auto h-[480px] overflow-hidden" id="patient-chat-frame">
      {/* Header bar */}
      <div className="bg-emerald-600 text-white p-4 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="bg-emerald-500 h-10 w-10 rounded-full flex items-center justify-center border border-emerald-400">
            <User className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-sans font-bold text-xs">Clinic Coordinator</h3>
            <p className="text-[9.5px] text-emerald-100 font-medium mt-0.5 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
              Secure Healthcare Line
            </p>
          </div>
        </div>
        <div className="flex items-center text-[10px] bg-emerald-700 font-bold px-2.5 py-1 rounded-full border border-emerald-500/20 text-emerald-200 gap-1">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
          <span>HIPAA Secure</span>
        </div>
      </div>

      {/* Message stream */}
      <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-3">
        {chatLog.map((msg) => {
          const isMe = msg.senderId === patient.id;
          return (
            <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[80%] rounded-xl p-3 text-xs leading-relaxed font-semibold shadow-2xs ${
                isMe 
                  ? 'bg-emerald-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
              }`}>
                <p>{msg.text}</p>
              </div>
              <span className="text-[9px] text-slate-400 font-mono mt-1 px-1.5">
                {new Date(msg.timestamp).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          );
        })}
        {chatLog.length === 0 && (
          <div className="text-center py-20 text-slate-400 space-y-2">
            <MessageSquare className="h-8 w-8 text-slate-300 mx-auto" />
            <p className="text-xs">No secure messages yet.</p>
            <p className="text-[10px] text-slate-400 max-w-[200px] mx-auto">Send a secure inquiry to the Metro Primary Care Reception.</p>
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="p-3 border-t border-slate-100 bg-white flex gap-2">
        <input
          type="text"
          placeholder="Type secure healthcare inquiry here..."
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold py-2.5 px-3 focus:outline-none focus:bg-white focus:border-emerald-500"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl flex items-center justify-center cursor-pointer shadow-sm shadow-emerald-500/10 active:scale-98 shrink-0"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
