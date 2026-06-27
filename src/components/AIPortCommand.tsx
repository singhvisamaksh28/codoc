import React, { useState } from "react";
import { Sparkles, Send, Mic, HelpCircle, ArrowRight, UserCheck, Terminal } from "lucide-react";

interface AIPortCommandProps {
  onExecuteAction: (action: { type: string; patientId?: string; query?: string; text: string }) => void;
}

const COMMAND_SUGGESTIONS = [
  "Show today's queue",
  "Generate patient summary for John Doe",
  "Find diabetic patients",
  "Open scheduler/appointments calendar",
  "Verify interactions of Lisinopril and Penicillin"
];

export default function AIPortCommand({ onExecuteAction }: AIPortCommandProps) {
  const [command, setCommand] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [commandResponse, setCommandResponse] = useState("");
  const [commandLogs, setCommandLogs] = useState<string[]>([]);

  const handleSendCommand = async (cmdText: string) => {
    const text = cmdText || command;
    if (!text.trim()) return;

    setIsLoading(true);
    setCommandLogs(prev => [...prev, `Doctor: "${text}"`]);
    try {
      const response = await fetch("/api/ai/command", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: text })
      });
      const data = await response.json();
      
      setCommandResponse(data.text);
      setCommandLogs(prev => [...prev, `System: "${data.text}"`]);
      
      // Dispatch clinical action to parent state container
      if (data.action) {
        onExecuteAction({ 
          type: data.action.type, 
          patientId: data.action.patientId, 
          query: data.action.query,
          text: data.text
        });
      }
    } catch (e) {
      console.error(e);
      setCommandResponse("Sorry, couldn't process the command at this time.");
    } finally {
      setIsLoading(false);
      setCommand("");
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 text-white rounded-xl p-6 shadow-xl space-y-6" id="ai-assistant-command-center">
      {/* Title */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-4">
        <Sparkles className="h-5 w-5 text-emerald-400 animate-pulse" />
        <div>
          <h2 className="font-sans font-bold text-base text-white">AI Clinical Command Console</h2>
          <p className="text-[11px] text-slate-400 font-medium mt-0.5">Control the EMR suite, query patients, or consult pharmacological facts using natural language.</p>
        </div>
      </div>

      {/* Terminal logs */}
      <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 min-h-48 max-h-64 overflow-y-auto space-y-2.5 font-mono text-[11px] text-slate-300">
        <div className="text-slate-500 flex items-center space-x-1 border-b border-slate-900 pb-1.5 mb-2">
          <Terminal className="h-3.5 w-3.5" />
          <span>Active Command Stream Console Logs</span>
        </div>
        {commandLogs.map((log, i) => (
          <div key={i} className={`p-2 rounded-lg leading-relaxed ${
            log.startsWith("Doctor:") ? 'bg-slate-900/50 text-slate-200 border-l-2 border-emerald-500' : 'bg-emerald-950/20 text-emerald-400 border-l-2 border-emerald-400/50'
          }`}>
            {log}
          </div>
        ))}
        {commandLogs.length === 0 && (
          <p className="text-slate-600 italic py-8 text-center flex flex-col items-center gap-2">
            <HelpCircle className="h-5 w-5 text-slate-700" />
            No clinical commands run in this session. Ask anything below!
          </p>
        )}
      </div>

      {/* Inputs form */}
      <div className="space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 bg-slate-950 border border-slate-800 focus:border-emerald-500 focus:outline-none rounded-lg text-xs font-semibold py-3 px-4 placeholder-slate-500"
            placeholder="Type clinical instruction (e.g. 'Show me patients with hypertension' or 'Check Gabapentin interactions')..."
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendCommand("")}
            disabled={isLoading}
          />
          <button
            onClick={() => handleSendCommand("")}
            disabled={isLoading || !command.trim()}
            className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-55 text-white px-5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer active:scale-98"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send</span>
          </button>
        </div>

        {/* Suggestion tags */}
        <div className="space-y-2">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Suggested Clinician Phrases</span>
          <div className="flex flex-wrap gap-2">
            {COMMAND_SUGGESTIONS.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSendCommand(sug)}
                disabled={isLoading}
                className="bg-slate-950 hover:bg-slate-850 border border-slate-800/80 hover:border-emerald-500/20 px-3 py-2 rounded-lg text-[10.5px] font-bold text-slate-300 transition-all text-left flex items-center space-x-1.5 cursor-pointer"
              >
                <ArrowRight className="h-3 w-3 text-emerald-400 shrink-0" />
                <span>{sug}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
