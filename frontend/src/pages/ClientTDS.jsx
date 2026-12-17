import React, { useState, useEffect } from 'react';
import ViewModal from '../components/ViewModal';
import { Scissors, X, Plus, Search, Calendar, Hash, Building2, FileCheck, DollarSign, Activity, AlignLeft, Check, Eye, Trash2, ArrowLeft, FileText , Edit2 , Save } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ClientTDS() {
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem('clientTds');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewingRecord, setViewingRecord] = useState(null);

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    refNumber: '',
    clientName: '',
    relatedInvoice: '',
    invoiceAmount: '',
    tdsSection: '194J (Professional)',
    tdsAmount: '',
    status: 'Pending Cert',
    notes: ''
  });

  // Save to local storage whenever records change
  useEffect(() => {
    localStorage.setItem('clientTds', JSON.stringify(records));
  }, [records]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      refNumber: '',
      clientName: '',
      relatedInvoice: '',
      invoiceAmount: '',
      tdsSection: '194J (Professional)',
      tdsAmount: '',
      status: 'Pending Cert',
      notes: ''
    });
    setIsModalOpen(true);
  };

  const handleEdit = (record) => {
    setFormData(record);
    setEditingId(record.id);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.clientName || !formData.tdsAmount) return;

    const prepared = {
      ...formData,
      refNumber: formData.refNumber.trim() || `TDS-${Math.floor(Math.random() * 9000) + 1000}`,
    };

    if (editingId) {
      setRecords(prev => prev.map(r => r.id === editingId ? { ...r, ...prepared } : r));
    } else {
      const newRecord = {
        id: Date.now().toString(),
        ...prepared
      };
      setRecords(prev => [newRecord, ...prev]);
    }
    
    setIsModalOpen(false);
    setEditingId(null);
    
    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      refNumber: '',
      clientName: '',
      relatedInvoice: '',
      invoiceAmount: '',
      tdsSection: '194J (Professional)',
      tdsAmount: '',
      status: 'Pending Cert',
      notes: ''
    });
  };

  const deleteRecord = (id) => {
    if(window.confirm('Are you sure you want to delete this TDS record?')) {
      setRecords(prev => prev.filter(r => r.id !== id));
    }
  };

  const filteredRecords = records.filter(r => 
    r.clientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.refNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.relatedInvoice.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Pending Cert': return <span className="px-2.5 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 rounded-full text-xs font-bold uppercase tracking-wider">Pending Cert</span>;
      case 'Cert Received': return <span className="px-2.5 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-xs font-bold uppercase tracking-wider">Cert Received</span>;
      case 'Claimed': return <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider">Claimed</span>;
      default: return <span className="px-2.5 py-1 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400 rounded-full text-xs font-bold uppercase tracking-wider">{status}</span>;
    }
  };

  return (
    <div className="flex-1 space-y-6 p-2 sm:p-4">
      {/* Header Card */}
      <div className="animate-fade-in-up">
        <div className="group p-[1.5px] rounded-2xl animated-violet-border shadow-md hover:shadow-xl hover:shadow-violet-500/15 transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <Scissors size={24} className="animate-icon-float transition-colors duration-300" />
                </div>
                Client TDS
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 max-w-xl">
                Track and manage Tax Deducted at Source (TDS) by your clients.
              </p>
            </div>
            <button 
              onClick={openAddModal}
              className="btn-primary group/btn px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/30 active:translate-y-0 active:scale-95 transition-all duration-300"
            >
              <Plus size={20} className="transition-transform duration-300 group-hover/btn:rotate-90" />
              <span>Add Record</span>
            </button>
          </div>
        </div>
      </div>

      {/* Unified Search + Data Card */}
      <div className="animate-fade-in-up anim-delay-100">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md hover:shadow-xl hover:shadow-violet-500/15 transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-violet-100/80 dark:border-dark-800">
              <div className="relative w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-400" size={18} />
                <input 
                  type="text"
                  placeholder="Search by client, invoice or ref..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-10 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 focus:border-violet-500"
                />
              </div>
            </div>

            {filteredRecords.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-violet-100 dark:bg-violet-900/30 rounded-full flex items-center justify-center mx-auto mb-5 text-violet-600 dark:text-violet-400">
                  <Scissors size={36} className="animate-icon-float" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No TDS records found</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6">
                  {searchQuery ? "No records match your search criteria." : "You haven't logged any TDS deductions yet. Click the button above to log one."}
                </p>
                {!searchQuery && (
                  <button 
                    onClick={openAddModal}
                    className="text-violet-600 dark:text-violet-400 font-semibold hover:underline flex items-center gap-1 mx-auto"
                  >
                    <Plus size={16} /> Log your first TDS record
                  </button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-violet-50/90 dark:bg-violet-900/25 border-b border-violet-200/80 dark:border-violet-500/20">
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Date & Ref</th>
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Client & Invoice Ref</th>
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">TDS Section & Amount</th>
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Status</th>
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-violet-100/80 dark:divide-dark-800">
                    {filteredRecords.map((record, idx) => (
                      <tr key={record.id} className={`${idx % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-violet-100/60 dark:bg-violet-950/35'} hover:bg-violet-100 dark:hover:bg-violet-900/45 transition-colors`}>
                        <td className="py-4 px-6">
                          <div className="font-mono text-sm font-bold text-violet-700 dark:text-violet-400">{record.refNumber}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                            <Calendar size={12} />
                            {new Date(record.date).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="font-semibold text-slate-800 dark:text-white">{record.clientName}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                             INV: {record.relatedInvoice || 'N/A'}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="font-bold text-violet-600 dark:text-violet-400">
                            ₹{parseFloat(record.tdsAmount || 0).toLocaleString(undefined, {minimumFractionDigits: 2})}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Sec: {record.tdsSection}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          {getStatusBadge(record.status)}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button 
                              onClick={() => handleEdit(record)}
                              className="p-2 text-violet-600 dark:text-violet-400 hover:bg-violet-100/80 dark:hover:bg-violet-900/30 hover:scale-110 active:scale-95 rounded-lg transition-all duration-200 inline-flex items-center justify-center"
                              title="Edit TDS Record"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button 
                              onClick={() => deleteRecord(record.id)}
                              className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:scale-110 active:scale-95 hover-trash-wiggle rounded-lg transition-all duration-200 inline-flex items-center justify-center"
                              title="Delete TDS Record"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="animate-scale-in w-full max-w-3xl">
            <div className="group/modal p-[1.5px] rounded-[25.5px] animated-violet-border shadow-2xl shadow-violet-500/20">
              <div className="modal-animated-bg rounded-[24px] flex flex-col max-h-[90vh] overflow-hidden">
            
            <div className="flex items-start justify-between p-6 pb-3 border-b border-violet-100/80 dark:border-dark-800 shrink-0">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover/modal:bg-violet-600 group-hover/modal:text-white group-hover/modal:scale-110 group-hover/modal:-rotate-6 group-hover/modal:shadow-lg group-hover/modal:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <Scissors size={22} className="animate-icon-float transition-colors duration-300" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                    {editingId ? 'Edit TDS Record' : 'Log TDS Deduction'}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {editingId ? 'Update the details for this TDS record.' : 'Fill in the details to record TDS deducted by a client.'}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300"
              >
                <X size={20} strokeWidth={2} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto custom-scrollbar flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <Calendar size={16} className="text-violet-500" />
                    <span>Date of Deduction</span>
                  </label>
                  <input 
                    type="date" 
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-colors dark:text-white [&::-webkit-calendar-picker-indicator]:dark:invert"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <Hash size={16} className="text-violet-500" />
                    <span>Reference / Cert No</span>
                  </label>
                  <input 
                    type="text" 
                    name="refNumber"
                    placeholder="e.g. TDS-2026-001"
                    value={formData.refNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-colors dark:text-white placeholder-slate-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <Building2 size={16} className="text-violet-500" />
                    <span>Client Name</span>
                  </label>
                  <input 
                    type="text" 
                    name="clientName"
                    placeholder="e.g. Acme Technologies Pvt Ltd"
                    value={formData.clientName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-colors dark:text-white placeholder-slate-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <FileCheck size={16} className="text-violet-500" />
                    <span>Related Invoice No</span>
                  </label>
                  <input 
                    type="text" 
                    name="relatedInvoice"
                    placeholder="e.g. INV-2026-001"
                    value={formData.relatedInvoice}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-colors dark:text-white placeholder-slate-400"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <FileText size={16} className="text-violet-500" />
                    <span>TDS Section</span>
                  </label>
                  <select 
                    name="tdsSection"
                    value={formData.tdsSection}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-colors dark:text-white"
                  >
                    <option value="194C (Contractor)">194C (Contractor)</option>
                    <option value="194J (Professional)">194J (Professional)</option>
                    <option value="194I (Rent)">194I (Rent)</option>
                    <option value="194H (Commission)">194H (Commission)</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <DollarSign size={16} className="text-violet-500" />
                    <span>TDS Amount Deducted (₹)</span>
                  </label>
                  <input 
                    type="number" 
                    name="tdsAmount"
                    placeholder="e.g. 5000"
                    value={formData.tdsAmount}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2.5 bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-colors dark:text-white placeholder-slate-400"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <Activity size={16} className="text-violet-500" />
                    <span>Status</span>
                  </label>
                  <select 
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-colors dark:text-white"
                  >
                    <option value="Pending Cert">Pending Cert</option>
                    <option value="Cert Received">Cert Received</option>
                    <option value="Claimed">Claimed</option>
                  </select>
                </div>

                <div className="sm:col-span-2 space-y-1.5 mt-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <AlignLeft size={16} className="text-violet-500" />
                    <span>Notes</span>
                  </label>
                  <textarea 
                    name="notes"
                    rows={3}
                    placeholder="Enter Form 16A details, TAN, or filing remarks..."
                    value={formData.notes}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-colors dark:text-white placeholder-slate-400 resize-none"
                  ></textarea>
                </div>

              </div>
            </form>

            <div className="p-6 pt-3 border-t border-violet-100/80 dark:border-dark-800 shrink-0 flex justify-end gap-3">
              <button 
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2.5 rounded-xl font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-700 hover:bg-slate-100 dark:hover:bg-dark-800 hover:border-slate-300 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmit}
                disabled={!formData.clientName || !formData.tdsAmount}
                className="group/save flex items-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 text-white px-6 py-2.5 rounded-xl font-medium transition-all duration-200 shadow-md shadow-violet-600/25 hover:shadow-lg hover:shadow-violet-600/35 hover:-translate-y-0.5 active:scale-95"
              >
                <Save size={18} className="transition-transform duration-200 group-hover/save:scale-110" />
                <span>{editingId ? 'Update TDS Record' : 'Save TDS Record'}</span>
              </button>
            </div>
            
              </div>
            </div>
          </div>
        </div>
      )}
    
      
  {viewingRecord && <ViewModal record={viewingRecord} onClose={() => setViewingRecord(null)} />}
</div>
  );
}