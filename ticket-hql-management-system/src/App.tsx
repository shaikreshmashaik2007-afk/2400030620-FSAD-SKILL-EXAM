import React, { useState, useEffect } from 'react';
import { Ticket, Plus, RefreshCw, CheckCircle, Clock, Tag, User, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TicketEntity {
  id: number;
  name: string;
  date: string;
  status: string;
}

export default function App() {
  const [tickets, setTickets] = useState<TicketEntity[]>([]);
  const [newName, setNewName] = useState('');
  const [newStatus, setNewStatus] = useState('Open');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editStatus, setEditStatus] = useState('');

  const fetchTickets = async () => {
    const res = await fetch('/api/tickets');
    const data = await res.json();
    setTickets(data);
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleInsert = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newName,
        date: new Date().toISOString().split('T')[0],
        status: newStatus
      }),
    });
    if (res.ok) {
      setNewName('');
      fetchTickets();
    }
  };

  const handleUpdate = async (id: number) => {
    const res = await fetch(`/api/tickets/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: editName,
        status: editStatus
      }),
    });
    if (res.ok) {
      setEditingId(null);
      fetchTickets();
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#1A1A1A] p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header - Recipe 6: Warm Organic */}
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-serif italic mb-2">Ticket ClientDemo</h1>
          <p className="text-[#5A5A40] uppercase tracking-widest text-xs font-semibold">
            com.klef.fsad.exam • fsadexam Database
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Insert Section */}
          <section className="md:col-span-1">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-black/5">
              <h2 className="text-xl font-serif italic mb-6 flex items-center gap-2">
                <Plus size={20} /> Insert Ticket
              </h2>
              <form onSubmit={handleInsert} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-[#5A5A40] mb-1">Ticket Name</label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full bg-[#F5F5F0] border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#5A5A40] outline-none"
                    placeholder="Enter name..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-[#5A5A40] mb-1">Initial Status</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="w-full bg-[#F5F5F0] border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#5A5A40] outline-none"
                  >
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#5A5A40] text-white rounded-full py-3 text-sm font-medium hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2"
                >
                  Create Persistent Object
                </button>
              </form>
            </div>
          </section>

          {/* List & Update Section */}
          <section className="md:col-span-2">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-black/5 min-h-[400px]">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-serif italic flex items-center gap-2">
                  <Tag size={20} /> Active Tickets
                </h2>
                <button onClick={fetchTickets} className="p-2 hover:bg-[#F5F5F0] rounded-full transition-colors">
                  <RefreshCw size={16} />
                </button>
              </div>

              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {tickets.map((ticket) => (
                    <motion.div
                      key={ticket.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="group bg-[#F5F5F0] p-4 rounded-2xl border border-transparent hover:border-[#5A5A40]/20 transition-all"
                    >
                      {editingId === ticket.id ? (
                        <div className="space-y-3">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="flex-1 bg-white rounded-lg px-3 py-2 text-sm outline-none border border-black/5"
                            />
                            <select
                              value={editStatus}
                              onChange={(e) => setEditStatus(e.target.value)}
                              className="bg-white rounded-lg px-3 py-2 text-sm outline-none border border-black/5"
                            >
                              <option>Open</option>
                              <option>In Progress</option>
                              <option>Resolved</option>
                              <option>Closed</option>
                            </select>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleUpdate(ticket.id)}
                              className="bg-[#5A5A40] text-white px-4 py-1.5 rounded-full text-xs font-medium"
                            >
                              Update HQL
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="text-[#5A5A40] px-4 py-1.5 rounded-full text-xs font-medium border border-[#5A5A40]"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#5A5A40] font-bold text-xs">
                              #{ticket.id}
                            </div>
                            <div>
                              <h3 className="font-medium text-sm">{ticket.name}</h3>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="flex items-center gap-1 text-[10px] text-[#5A5A40]/60 font-bold uppercase tracking-tighter">
                                  <Calendar size={10} /> {ticket.date}
                                </span>
                                <span className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-tighter ${
                                  ticket.status === 'Resolved' ? 'text-emerald-600' : 'text-amber-600'
                                }`}>
                                  {ticket.status === 'Resolved' ? <CheckCircle size={10} /> : <Clock size={10} />}
                                  {ticket.status}
                                </span>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setEditingId(ticket.id);
                              setEditName(ticket.name);
                              setEditStatus(ticket.status);
                            }}
                            className="opacity-0 group-hover:opacity-100 p-2 hover:bg-white rounded-full transition-all text-[#5A5A40]"
                          >
                            <RefreshCw size={14} />
                          </button>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {tickets.length === 0 && (
                  <div className="text-center py-12 text-[#5A5A40]/40 italic font-serif">
                    No tickets found in fsadexam database.
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Footer Info */}
        <footer className="mt-12 pt-8 border-t border-black/5 text-center">
          <div className="inline-flex items-center gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-[#5A5A40]/40">
            <span>HQL Positional Params Implementation</span>
            <span>•</span>
            <span>Persistent Object Lifecycle</span>
            <span>•</span>
            <span>SQLite fsadexam.db</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
