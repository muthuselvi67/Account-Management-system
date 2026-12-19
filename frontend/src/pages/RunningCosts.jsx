import React, { useState, useEffect } from 'react';
import ViewModal from '../components/ViewModal';
import { createPortal } from 'react-dom';
import { TrendingDown, X, AlertCircle, Eye, Trash2, Edit2, Save } from 'lucide-react';

export default function RunningCosts() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingRecord, setViewingRecord] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [costs, setCosts] = useState(() => {
    const saved = localStorage.getItem('learnlike_running_costs');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);
  const [newCost, setNewCost] = useState({ id: '', category: '', amount: '', frequency: '', date: '', description: '' });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    localStorage.setItem('learnlike_running_costs', JSON.stringify(costs));
  }, [costs]);

  const handleSubmit = () => {
    const generatedId = newCost.id || `RNC-${Math.floor(1000 + Math.random() * 9000)}`;
    const cost = {
      ...newCost,
      id: generatedId,
      submittedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    
    if (editingId) {
      setCosts(costs.map(c => c.id === editingId ? cost : c));
    } else {
      setCosts([cost, ...costs]);
    }
    
    setFormError('');
    setIsModalOpen(false);
    setEditingId(null);
    setNewCost({ id: '', category: '', amount: '', frequency: '', date: '', description: '' });
  };

  const handleEdit = (cost) => {
    setNewCost(cost);
    setEditingId(cost.id);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteConfirmId(id);
  };

  const confirmDelete = () => {
    if (deleteConfirmId) {
      setCosts(costs.filter(c => c.id !== deleteConfirmId));
      setDeleteConfirmId(null);
    }
  };

  const modal = (
    <>
      <div
        style={{ position: 'fixed', inset: 0, zIndex: 9998, backgroundColor: 'rgba(15,15,30,0.65)', backdropFilter: 'blur(4px)' }}
        onClick={() => { setIsModalOpen(false); setFormError(''); }}
      />
      <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', zIndex: 9999, width: 'min(30rem, calc(100vw - 2rem))' }}>
        <div className="animate-scale-in">
          <div className="group/modal p-[1.5px] rounded-[25.5px] animated-violet-border shadow-2xl shadow-violet-500/20">
            <div className="modal-animated-bg rounded-[24px] w-full overflow-hidden max-h-[90vh] flex flex-col">
          <div className="p-5 border-b border-violet-100/80 dark:border-dark-800 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover/modal:bg-violet-600 group-hover/modal:text-white group-hover/modal:scale-110 group-hover/modal:-rotate-6 group-hover/modal:shadow-lg group-hover/modal:shadow-violet-500/30 rounded-xl transition-all duration-300">
                <TrendingDown size={20} className="animate-icon-float transition-colors duration-300" />
              </div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">{editingId ? 'Edit Running Cost' : 'Add Running Cost'}</h2>
            </div>
            <button onClick={() => { setIsModalOpen(false); setFormError(''); setEditingId(null); }} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300"><X size={20} /></button>
          </div>
          <div className="p-6 space-y-4 overflow-y-auto custom-scrollbar">
            {formError && (
              <div className="bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 p-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium animate-fade-in border border-red-100 dark:border-red-500/20">
                <AlertCircle size={16} />
                <span>{formError}</span>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Running Cost ID</label>
              <input type="text" placeholder="e.g. RNC-001" className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" value={newCost.id} onChange={(e) => setNewCost({ ...newCost, id: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
              <input 
                type="text" 
                placeholder="e.g. Cloud Hosting, Software License..."
                className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" 
                value={newCost.category} 
                onChange={(e) => setNewCost({ ...newCost, category: e.target.value })} 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Amount (₹)</label>
                <input type="number" placeholder="e.g. 5000" className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" value={newCost.amount} onChange={(e) => setNewCost({ ...newCost, amount: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Frequency</label>
                <input 
                  type="text" 
                  placeholder="e.g. Monthly, Quarterly, Yearly"
                  className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" 
                  value={newCost.frequency} 
                  onChange={(e) => setNewCost({ ...newCost, frequency: e.target.value })} 
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
              <input type="date" className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 text-slate-600 dark:text-white" value={newCost.date} onChange={(e) => setNewCost({ ...newCost, date: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
              <textarea placeholder="Enter recurring cost details, vendor, or remarks..." className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400 resize-none h-20" value={newCost.description} onChange={(e) => setNewCost({ ...newCost, description: e.target.value })}></textarea>
            </div>
            <button onClick={handleSubmit} className="group/save btn-primary w-full mt-2 py-2.5 flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/35 active:scale-95 transition-all duration-200">
              <Save size={18} className="transition-transform duration-200 group-hover/save:scale-110" />
              <span>{editingId ? 'Update Cost' : 'Save Cost'}</span>
            </button>
          </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex-1 space-y-6 pb-8">
      {/* Header Card */}
      <div className="animate-fade-in-up">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-xl hover:shadow-violet-500/15 hover:-translate-y-0.5 transition-all duration-300 group">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <TrendingDown size={24} className="animate-icon-float transition-colors duration-300" />
                </div>
                Running Costs
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Monitor recurring and ongoing business running costs.</p>
            </div>
            <button onClick={() => {
              setEditingId(null);
              setNewCost({ id: '', category: '', amount: '', frequency: '', date: '', description: '' });
              setIsModalOpen(true);
            }} className="btn-primary flex items-center gap-2 group/btn active:scale-95 shadow-violet-500/25 shrink-0">
              <span className="text-lg leading-none transition-transform duration-300 group-hover/btn:rotate-90">+</span> Add Cost
            </button>
          </div>
        </div>
      </div>

      {/* Table / Empty Card */}
      <div className="animate-fade-in-up anim-delay-100">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-lg transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
            {costs.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-violet-100 dark:bg-violet-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-violet-600 dark:text-violet-400">
                  <TrendingDown size={40} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">No Running Costs Found</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">No entries yet. Click the button above to add one.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-violet-50/90 dark:bg-violet-900/25 border-b border-violet-200/80 dark:border-violet-500/20">
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">ID</th>
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Category</th>
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Amount</th>
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Frequency</th>
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Date</th>
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Description</th>
                      <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-dark-800">
                    {costs.map((cost, idx) => (
                      <tr key={cost.id} className={`${idx % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-violet-100/60 dark:bg-violet-950/35'} hover:bg-violet-100 dark:hover:bg-violet-900/45 transition-colors`}>
                        <td className="py-4 px-6 whitespace-nowrap">
                          <span className="font-mono text-sm font-semibold text-violet-600 dark:text-violet-400">{cost.rc_id || cost.id || `RNC-${cost.category?.slice(0,3).toUpperCase()}`}</span>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Added {cost.submittedAt}</div>
                        </td>
                        <td className="py-4 px-6 font-semibold text-sm text-slate-800 dark:text-slate-200 whitespace-nowrap">{cost.category}</td>
                        <td className="py-4 px-6 font-bold text-sm text-slate-900 dark:text-white whitespace-nowrap">₹{cost.amount}</td>
                        <td className="py-4 px-6 whitespace-nowrap">
                          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-400">{cost.frequency}</span>
                        </td>
                        <td className="py-4 px-6 text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">{cost.date}</td>
                        <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-400 truncate max-w-[150px]" title={cost.description}>{cost.description}</td>
                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button onClick={() => handleEdit(cost)} className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:scale-110 active:scale-90 rounded-lg transition-all duration-200" title="Edit">
                              <Edit2 size={16} />
                            </button>
                            <button onClick={() => handleDelete(cost.id)} className="hover-trash-wiggle p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:scale-110 active:scale-90 rounded-lg transition-all duration-200" title="Delete">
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

      {isModalOpen && createPortal(modal, document.body)}
      {deleteConfirmId && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white dark:bg-dark-900 rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center animate-scale-in">
            <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-violet-600 dark:text-violet-400">
              <Trash2 size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Delete Running Cost?</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Are you sure you want to delete this cost entry? This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirmId(null)} className="flex-1 btn-secondary py-2.5">Cancel</button>
              <button onClick={confirmDelete} className="flex-1 btn-primary bg-violet-600 hover:bg-violet-700 py-2.5 border-0">Yes, Delete</button>
            </div>
          </div>
        </div>,
        document.body
      )}
    

  {viewingRecord && <ViewModal record={viewingRecord} onClose={() => setViewingRecord(null)} />}
</div>
  );
}