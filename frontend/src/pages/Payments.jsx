import React, { useState, useEffect } from 'react';
import ViewModal from '../components/ViewModal';
import { createPortal } from 'react-dom';
import { CreditCard, X, Search, Download, Banknote, Landmark, Smartphone, TrendingUp, Clock, CheckCircle2, IndianRupee, Save } from 'lucide-react';

const INITIAL = [
  { id: 'PAY-001', payer: 'Rahul Sharma', amount: 15000, method: 'UPI', date: '2026-07-20', ref: 'UPI987654321', status: 'Completed', note: 'Course fee - July' },
  { id: 'PAY-002', payer: 'Priya Singh', amount: 20000, method: 'Bank Transfer', date: '2026-07-19', ref: 'IMPS123456', status: 'Completed', note: 'Training batch payment' },
  { id: 'PAY-003', payer: 'Amit Kumar', amount: 10000, method: 'Cash', date: '2026-07-18', ref: 'REC-001', status: 'Completed', note: '' },
  { id: 'PAY-004', payer: 'Sneha Gupta', amount: 45000, method: 'Online', date: '2026-07-18', ref: 'STRIPE-999', status: 'Pending', note: 'Advance payment' },
];

export default function Payments() {
  const [payments, setPayments] = useState(() => {
    const saved = localStorage.getItem('paymentsData');
    return saved ? JSON.parse(saved) : INITIAL;
  });
  const [search, setSearch] = useState('');
  const [viewingRecord, setViewingRecord] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPay, setNewPay] = useState({ id: '', payer: '', amount: '', method: 'UPI', date: '', ref: '', status: 'Completed', note: '' });

  useEffect(() => { localStorage.setItem('paymentsData', JSON.stringify(payments)); }, [payments]);

  const handleSave = () => {
    if (!newPay.payer || !newPay.amount) return;
    const pay = { ...newPay, amount: parseFloat(newPay.amount), id: newPay.id || `PAY-${Math.floor(1000 + Math.random() * 9000)}` };
    setPayments([pay, ...payments]);
    setIsModalOpen(false);
    setNewPay({ id: '', payer: '', amount: '', method: 'UPI', date: '', ref: '', status: 'Completed', note: '' });
  };

  const handleExport = () => {
    const csv = "data:text/csv;charset=utf-8,ID,Payer,Amount,Method,Date,Reference,Status,Note\n"
      + payments.map(p => `${p.id},${p.payer},${p.amount},${p.method},${p.date},${p.ref},${p.status},${p.note}`).join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csv);
    link.download = 'payments.csv';
    link.click();
  };

  const filtered = payments.filter(p =>
    (statusFilter === 'All' || p.status === statusFilter) &&
    (p.payer.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()))
  );

  const total = payments.reduce((s, p) => s + p.amount, 0);
  const completed = payments.filter(p => p.status === 'Completed').reduce((s, p) => s + p.amount, 0);
  const pending = payments.filter(p => p.status === 'Pending').reduce((s, p) => s + p.amount, 0);

  const fmt = (n) => `₹${n.toLocaleString('en-IN')}`;

  const methodIcon = (m) => {
    if (m === 'Cash') return <Banknote size={14} className="text-emerald-500" />;
    if (m === 'Bank Transfer') return <Landmark size={14} className="text-blue-500" />;
    if (m === 'UPI') return <Smartphone size={14} className="text-purple-500" />;
    return <CreditCard size={14} className="text-slate-500" />;
  };

  const modal = (
    <>
      <div style={{ position: 'fixed', inset: 0, zIndex: 9998, backgroundColor: 'rgba(15,15,30,0.65)', backdropFilter: 'blur(4px)' }} onClick={() => setIsModalOpen(false)} />
      <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', zIndex: 9999, width: 'min(32rem, calc(100vw - 2rem))' }}>
        <div className="animate-scale-in">
          <div className="group/modal p-[1.5px] rounded-[25.5px] animated-violet-border shadow-2xl shadow-violet-500/20">
            <div className="modal-animated-bg rounded-[24px] w-full overflow-hidden max-h-[90vh] flex flex-col">
          <div className="p-5 border-b border-violet-100/80 dark:border-dark-800 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover/modal:bg-violet-600 group-hover/modal:text-white group-hover/modal:scale-110 group-hover/modal:-rotate-6 group-hover/modal:shadow-lg group-hover/modal:shadow-violet-500/30 rounded-xl transition-all duration-300">
                <CreditCard size={20} className="animate-icon-float transition-colors duration-300" />
              </div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">Record New Payment</h2>
            </div>
            <button onClick={() => setIsModalOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300"><X size={20} /></button>
          </div>
          <div className="p-6 space-y-4 overflow-y-auto custom-scrollbar">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Payment ID</label>
              <input type="text" placeholder="e.g. PAY-005" className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" value={newPay.id} onChange={(e) => setNewPay({ ...newPay, id: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Payer Name</label>
              <input type="text" className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" placeholder="e.g. Rahul Sharma" value={newPay.payer} onChange={(e) => setNewPay({ ...newPay, payer: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Amount (₹)</label>
                <input type="number" placeholder="e.g. 15000" className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" value={newPay.amount} onChange={(e) => setNewPay({ ...newPay, amount: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Payment Method</label>
                <select className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 py-2" value={newPay.method} onChange={(e) => setNewPay({ ...newPay, method: e.target.value })}>
                  <option>UPI</option>
                  <option>Bank Transfer</option>
                  <option>Cash</option>
                  <option>Online</option>
                  <option>Cheque</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
                <input type="date" className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 text-slate-600 dark:text-white" value={newPay.date} onChange={(e) => setNewPay({ ...newPay, date: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
                <select className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 py-2" value={newPay.status} onChange={(e) => setNewPay({ ...newPay, status: e.target.value })}>
                  <option>Completed</option>
                  <option>Pending</option>
                  <option>Failed</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Reference / Transaction ID</label>
              <input type="text" placeholder="e.g. UPI987654321" className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" value={newPay.ref} onChange={(e) => setNewPay({ ...newPay, ref: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Note (optional)</label>
              <textarea placeholder="Enter payment remarks or details..." className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400 resize-none h-16" value={newPay.note} onChange={(e) => setNewPay({ ...newPay, note: e.target.value })}></textarea>
            </div>
            <button onClick={handleSave} className="group/save btn-primary w-full mt-2 py-2.5 flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/35 active:scale-95 transition-all duration-200">
              <Save size={18} className="transition-transform duration-200 group-hover/save:scale-110" />
              <span>Save Payment</span>
            </button>
          </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex-1 space-y-6 animate-fade-in">
      {/* Header Card */}
      <div className="animate-fade-in-up">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-xl hover:shadow-violet-500/15 hover:-translate-y-0.5 transition-all duration-300 group">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <CreditCard size={24} className="animate-icon-float transition-colors duration-300" />
                </div>
                Payment Tracking
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Monitor and record all incoming payments.</p>
            </div>
            <div className="flex gap-3 shrink-0">
              <button onClick={handleExport} className="btn-secondary flex items-center gap-2 text-sm hover:-translate-y-0.5 hover:border-violet-300 active:scale-95 transition-all duration-200">
                <Download size={16} /> Export
              </button>
              <button onClick={() => setIsModalOpen(true)} className="btn-primary flex items-center gap-2 group/btn active:scale-95 shadow-violet-500/25">
                <span className="text-lg leading-none transition-transform duration-300 group-hover/btn:rotate-90">+</span> Record Payment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => setStatusFilter('All')}
          className="animate-fade-in-up anim-delay-100 text-left w-full cursor-pointer"
        >
          <div className={`p-[1.5px] rounded-2xl animated-violet-border shadow-sm hover:shadow-xl hover:shadow-violet-500/15 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 group h-full ${statusFilter === 'All' ? 'ring-2 ring-violet-500/50 ring-offset-2 dark:ring-offset-zinc-950' : ''}`}>
            <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-5 flex items-center gap-4 h-full">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${statusFilter === 'All' ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/35' : 'bg-violet-100/80 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-violet-500/35'} group-hover:scale-110 group-hover:-rotate-6`}>
                <IndianRupee size={22} className="animate-icon-float transition-colors duration-300" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Total Received</p>
                <p className="text-xl font-bold text-slate-800 dark:text-white">{fmt(total)}</p>
              </div>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter(statusFilter === 'Completed' ? 'All' : 'Completed')}
          className="animate-fade-in-up anim-delay-200 text-left w-full cursor-pointer"
        >
          <div className={`p-[1.5px] rounded-2xl animated-emerald-border shadow-sm hover:shadow-xl hover:shadow-emerald-500/15 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 group h-full ${statusFilter === 'Completed' ? 'ring-2 ring-emerald-500/50 ring-offset-2 dark:ring-offset-zinc-950' : ''}`}>
            <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-5 flex items-center gap-4 h-full">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${statusFilter === 'Completed' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/35' : 'bg-emerald-100/80 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-emerald-500/35'} group-hover:scale-110 group-hover:-rotate-6`}>
                <CheckCircle2 size={22} className="animate-icon-float transition-colors duration-300" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Completed</p>
                <p className="text-xl font-bold text-slate-800 dark:text-white">{fmt(completed)}</p>
              </div>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter(statusFilter === 'Pending' ? 'All' : 'Pending')}
          className="animate-fade-in-up anim-delay-300 text-left w-full cursor-pointer"
        >
          <div className={`p-[1.5px] rounded-2xl animated-amber-border shadow-sm hover:shadow-xl hover:shadow-amber-500/15 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 group h-full ${statusFilter === 'Pending' ? 'ring-2 ring-amber-500/50 ring-offset-2 dark:ring-offset-zinc-950' : ''}`}>
            <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-5 flex items-center gap-4 h-full">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${statusFilter === 'Pending' ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/35' : 'bg-amber-100/80 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-amber-500/35'} group-hover:scale-110 group-hover:-rotate-6`}>
                <Clock size={22} className="animate-icon-float transition-colors duration-300" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Pending</p>
                <p className="text-xl font-bold text-slate-800 dark:text-white">{fmt(pending)}</p>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Unified Filters & Payments Table Card */}
      <div className="animate-fade-in-up">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-lg transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
            {/* Filters */}
            <div className="p-4 sm:p-5 border-b border-slate-200/80 dark:border-dark-700 bg-slate-50/40 dark:bg-zinc-900/50 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-500/70" />
                <input
                  type="text"
                  className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-dark-800/80 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all duration-200"
                  placeholder="Search by payer or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {['All', 'Completed', 'Pending', 'Failed'].map(s => (
                  <button key={s} onClick={() => setStatusFilter(s)}
                    className={`w-24 py-2.5 text-center rounded-xl text-sm font-medium border-[1.5px] transition-all duration-200 active:scale-95 ${statusFilter === s ? 'bg-violet-600 text-white border-violet-600 shadow-md shadow-violet-500/25' : 'bg-white dark:bg-dark-800 text-slate-600 dark:text-slate-300 border-violet-300/90 dark:border-violet-500/40 hover:border-violet-500 hover:text-violet-600'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-violet-50/90 dark:bg-violet-900/25 border-b border-violet-200/80 dark:border-violet-500/20">
                <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Payment ID</th>
                <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Payer</th>
                <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Amount</th>
                <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Method</th>
                <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Date</th>
                <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Reference</th>
                <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-dark-800">
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-400">No payments found.</td></tr>
              ) : filtered.map((p, idx) => (
                <tr key={p.id} className={`${idx % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-violet-100/60 dark:bg-violet-950/35'} hover:bg-violet-100 dark:hover:bg-violet-900/45 transition-colors`}>
                  <td className="p-4 font-semibold text-slate-900 dark:text-white text-sm">{p.id}</td>
                  <td className="p-4">
                    <p className="font-medium text-slate-800 dark:text-slate-200 text-sm">{p.payer}</p>
                    {p.note && <p className="text-xs text-slate-400 mt-0.5">{p.note}</p>}
                  </td>
                  <td className="p-4 font-bold text-slate-900 dark:text-white">{fmt(p.amount)}</td>
                  <td className="p-4">
                    <span className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                      {methodIcon(p.method)} {p.method}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-slate-500">{p.date}</td>
                  <td className="p-4 text-xs text-slate-500 font-mono">{p.ref || '—'}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                      p.status === 'Completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' :
                      p.status === 'Pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' :
                      'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400'
                    }`}>
                      {p.status === 'Completed' ? <CheckCircle2 size={11} /> : <Clock size={11} />} {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && createPortal(modal, document.body)}
      {viewingRecord && <ViewModal record={viewingRecord} onClose={() => setViewingRecord(null)} />}
</div>
  );
}
