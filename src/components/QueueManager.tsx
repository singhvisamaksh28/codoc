import React, { useState } from "react";
import { 
  Users, Play, CheckCircle2, RefreshCw, XCircle, ChevronUp, ChevronDown, 
  Search, Filter, Eye, AlertCircle, Sparkles, Plus 
} from "lucide-react";
import { QueueItem, Patient } from "../types";

interface QueueManagerProps {
  queue: QueueItem[];
  patients: Patient[];
  onUpdateStatus: (queueId: string, status: 'Waiting' | 'In Consultation' | 'Completed') => void;
  onAddToQueue: (patientId: string, visitReason: string, priority: boolean) => void;
  onStartConsultation: (patientId: string) => void;
  onViewPatient: (patientId: string) => void;
  onReorderQueue: (reorderedQueue: QueueItem[]) => void;
}

export default function QueueManager({
  queue,
  patients,
  onUpdateStatus,
  onAddToQueue,
  onStartConsultation,
  onViewPatient,
  onReorderQueue
}: QueueManagerProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [showAddQueueModal, setShowAddQueueModal] = useState(false);
  const [selectedPatId, setSelectedPatId] = useState("");
  const [visitReason, setVisitReason] = useState("");
  const [priority, setPriority] = useState(false);

  // Filter queue
  const filteredQueue = queue.filter(item => {
    const matchesSearch = item.patientName.toLowerCase().includes(search.toLowerCase()) || 
                          item.queueNumber.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Simple reordering handlers (Move up/down)
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newQueue = [...queue];
    const temp = newQueue[index];
    newQueue[index] = newQueue[index - 1];
    newQueue[index - 1] = temp;
    onReorderQueue(newQueue);
  };

  const handleMoveDown = (index: number) => {
    if (index === queue.length - 1) return;
    const newQueue = [...queue];
    const temp = newQueue[index];
    newQueue[index] = newQueue[index + 1];
    newQueue[index + 1] = temp;
    onReorderQueue(newQueue);
  };

  const nextPatient = queue.find(q => q.status === "Waiting");

  const handleAddToQueueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const patId = selectedPatId || patients[0]?.id;
    if (!patId || !visitReason.trim()) return;
    onAddToQueue(patId, visitReason, priority);
    setVisitReason("");
    setPriority(false);
    setShowAddQueueModal(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6" id="queue-manager">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
            <Users className="h-5 w-5 text-indigo-600" />
            <span>Today's Patient Queue</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-semibold">
            Real-time clinic waiting room management. Call, reorder, or admit patients securely.
          </p>
        </div>
        <div className="flex items-center gap-2 ml-auto md:ml-0">
          <button
            onClick={() => {
              setSelectedPatId(patients[0]?.id || "");
              setShowAddQueueModal(true);
            }}
            className="bg-white hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-1 border border-slate-200 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Admit to Queue</span>
          </button>
          {nextPatient && (
            <button
              onClick={() => onStartConsultation(nextPatient.patientId)}
              className="bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white px-5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current animate-pulse" />
              <span>Call Next: {nextPatient.patientName}</span>
            </button>
          )}
        </div>
      </div>

      {/* Filters bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search patient name or queue number..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:bg-white focus:outline-none rounded-lg text-xs font-semibold placeholder-slate-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2 min-w-40">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            className="flex-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold py-2 px-3 focus:outline-none cursor-pointer"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Waiting">Waiting</option>
            <option value="In Consultation">In Consultation</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Queue Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold text-[11px] uppercase tracking-wider">
              <th className="py-3.5 px-4">Queue #</th>
              <th className="py-3.5 px-4">Patient Name</th>
              <th className="py-3.5 px-4">Age / Gender</th>
              <th className="py-3.5 px-4">Appt Time</th>
              <th className="py-3.5 px-4">Reason for Visit</th>
              <th className="py-3.5 px-4">Waiting</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-center">Reorder</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-semibold">
            {filteredQueue.map((item, index) => {
              // Status Styling
              let statusBg = "bg-slate-100 text-slate-600 border-slate-200";
              if (item.status === "Waiting") {
                statusBg = item.priority 
                  ? "bg-rose-50 text-rose-600 border-rose-100 font-bold animate-pulse" 
                  : "bg-amber-50 text-amber-700 border-amber-100";
              } else if (item.status === "In Consultation") {
                statusBg = "bg-indigo-50 text-indigo-750 border-indigo-100 font-bold";
              } else if (item.status === "Completed") {
                statusBg = "bg-emerald-50 text-emerald-700 border-emerald-100";
              }

              return (
                <tr key={item.id} className={`hover:bg-slate-50/50 transition-colors ${item.status === 'In Consultation' ? 'bg-indigo-50/10' : ''}`}>
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-800">
                    {item.queueNumber}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    <div className="flex items-center space-x-1.5">
                      <span>{item.patientName}</span>
                      {item.priority && (
                        <span className="bg-rose-550 text-white bg-rose-500 text-[9px] uppercase tracking-wide px-1.5 py-0.5 rounded-full flex items-center gap-0.5 font-bold">
                          Urgent
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-500">
                    {item.age}y / {item.gender}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-600">
                    {item.appointmentTime}
                  </td>
                  <td className="py-3.5 px-4 max-w-xs truncate font-semibold text-slate-600" title={item.visitReason}>
                    {item.visitReason}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 font-mono font-bold">
                    {item.waitingTime}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] border border-slate-250/20 font-bold tracking-wide ${statusBg}`}>
                      {item.status}
                    </span>
                  </td>
                  {/* Reordering column */}
                  <td className="py-3.5 px-4 text-center">
                    {item.status === "Waiting" ? (
                      <div className="inline-flex flex-col items-center">
                        <button
                          onClick={() => handleMoveUp(index)}
                          disabled={index === 0}
                          className="p-0.5 text-slate-400 hover:text-slate-700 disabled:opacity-20 cursor-pointer"
                        >
                          <ChevronUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleMoveDown(index)}
                          disabled={index === queue.length - 1}
                          className="p-0.5 text-slate-400 hover:text-slate-700 disabled:opacity-20 cursor-pointer"
                        >
                          <ChevronDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-slate-300 font-mono">-</span>
                    )}
                  </td>
                  {/* Action buttons */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <button
                        onClick={() => onViewPatient(item.patientId)}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 rounded-lg transition-colors cursor-pointer"
                        title="View Patient Record"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>

                      {item.status === "Waiting" && (
                        <button
                          onClick={() => onStartConsultation(item.patientId)}
                          className="px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold flex items-center space-x-1 shadow-sm hover:shadow-indigo-500/10 cursor-pointer"
                          title="Start Consultation"
                        >
                          <Play className="h-3 w-3 fill-current" />
                          <span>Consult</span>
                        </button>
                      )}

                      {item.status === "In Consultation" && (
                        <button
                          onClick={() => onUpdateStatus(item.id, "Completed")}
                          className="px-2.5 py-1.5 bg-emerald-50 text-emerald-800 rounded-lg font-bold flex items-center space-x-1 border border-emerald-200 cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Complete</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {filteredQueue.length === 0 && (
              <tr>
                <td colSpan={9} className="py-8 text-center text-slate-400">
                  No queue records found matching the filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Admit Patient to Queue Modal */}
      {showAddQueueModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl border border-slate-100 max-w-md w-full p-6 shadow-2xl animate-scale-up space-y-4 text-xs font-semibold text-slate-700">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm">Admit Patient to Clinic Queue</h3>
              <button onClick={() => setShowAddQueueModal(false)} className="text-slate-400 hover:text-slate-600 text-sm font-bold">✕</button>
            </div>
            
            <form onSubmit={handleAddToQueueSubmit} className="space-y-4">
              <div>
                <label className="block text-slate-600 mb-1">Select Patient Registry</label>
                <select
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none rounded-lg p-2.5 cursor-pointer text-slate-800 font-bold"
                  value={selectedPatId}
                  onChange={(e) => setSelectedPatId(e.target.value)}
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} (Age: {p.age}, Gender: {p.gender})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-600 mb-1">Reason for Visit / Symptoms</label>
                <textarea
                  required
                  placeholder="e.g. Acute asthma flare-up, chest pain, routine checkup, refill review..."
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-indigo-500 rounded-lg p-2.5 min-h-20"
                  value={visitReason}
                  onChange={(e) => setVisitReason(e.target.value)}
                />
              </div>

              <div className="flex items-center space-x-2 bg-rose-50 border border-rose-100/50 p-2.5 rounded-lg text-rose-800">
                <input
                  type="checkbox"
                  id="urgent-checkbox"
                  checked={priority}
                  onChange={() => setPriority(!priority)}
                  className="h-4 w-4 text-rose-600 focus:ring-rose-500 border-slate-300 rounded cursor-pointer"
                />
                <label htmlFor="urgent-checkbox" className="font-bold cursor-pointer">Flag as urgent emergency priority case</label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddQueueModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center space-x-1 cursor-pointer"
                >
                  <span>Admit to Queue</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
