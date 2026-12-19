import React, { useState, useEffect } from 'react';
import ViewModal from '../components/ViewModal';
import { createPortal } from 'react-dom';
import { ClipboardCheck, X, CheckCircle, Clock, Eye, Trash2, Edit2, Save } from 'lucide-react';

const CLAIMS_API_URL = 'http://localhost/account-management-system/backend/api/claims/index.php';
const CLAIMS_STORAGE_KEY = 'mockClaims';

const loadLocalClaims = () => {
  try {
    const saved = localStorage.getItem(CLAIMS_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveLocalClaims = (list) => {
  try {
    localStorage.setItem(CLAIMS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
};

export default function ClaimsPlaceholder() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingRecord, setViewingRecord] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editingDbId, setEditingDbId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [claims, setClaims] = useState(loadLocalClaims);

  const [newClaim, setNewClaim] = useState({
    id: '',
    type: '',
    amount: '',
    date: '',
    description: '',
    status: 'Pending'
  });

  useEffect(() => {
    let ignore = false;
    const fetchClaims = async () => {
      try {
        const res = await fetch(CLAIMS_API_URL);
        if (!res.ok) return;
        const data = await res.json();
        if (!ignore && Array.isArray(data)) {
          setClaims(data);
          saveLocalClaims(data);
        }
      } catch {
        // Fallback to localStorage when PHP backend is unavailable
      }
    };
    fetchClaims();
    return () => { ignore = true; };
  }, []);

  useEffect(() => {
    saveLocalClaims(claims);
  }, [claims]);

  const handleSubmit = async () => {
    const submittedAt =
      newClaim.submittedAt ||
      new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const claimId = newClaim.id?.trim() || `CLM-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      ...newClaim,
      id: claimId,
      submittedAt,
    };

    if (editingId) {
      let updatedClaim = { ...payload, db_id: editingDbId };
      try {
        const query = editingDbId ? `?db_id=${editingDbId}` : '';
        const res = await fetch(`${CLAIMS_API_URL}${query}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedClaim),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.claim) updatedClaim = data.claim;
        }
      } catch {
        // offline fallback
      }
      setClaims((prev) => {
        const next = prev.map((c) =>
          (editingDbId ? c.db_id === editingDbId : c.id === editingId) ? updatedClaim : c
        );
        saveLocalClaims(next);
        return next;
      });
    } else {
      let createdClaim = payload;
      try {
        const res = await fetch(CLAIMS_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.claim) createdClaim = data.claim;
        }
      } catch {
        // offline fallback
      }
      setClaims((prev) => {
        const next = [createdClaim, ...prev];
        saveLocalClaims(next);
        return next;
      });
    }
    setIsModalOpen(false);
    setEditingId(null);
    setEditingDbId(null);
    setNewClaim({ id: '', type: '', amount: '', date: '', description: '', status: 'Pending' });
  };

  const handleEdit = (claim) => {
    setNewClaim(claim);
    setEditingId(claim.id);
    setEditingDbId(claim.db_id || null);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteConfirmId(id);
  };

  const confirmDelete = async () => {
    if (deleteConfirmId) {
      const target = claims.find((c) => c.id === deleteConfirmId);
      try {
        const query = target?.db_id
          ? `?db_id=${target.db_id}`
          : `?id=${encodeURIComponent(deleteConfirmId)}`;
        await fetch(`${CLAIMS_API_URL}${query}`, { method: 'DELETE' });
      } catch {
        // offline fallback
      }
      setClaims((prev) => {
        const next = prev.filter((c) => c.id !== deleteConfirmId);
        saveLocalClaims(next);
        return next;
      });
      setDeleteConfirmId(null);
    }
  };

  const modal = (
    <>
      <div
        style={{ position: 'fixed', inset: 0, zIndex: 9998, backgroundColor: 'rgba(15,15,30,0.65)', backdropFilter: 'blur(4px)' }}
        onClick={() => setIsModalOpen(false)}
      />
      <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', zIndex: 9999, width: 'min(30rem, calc(100vw - 2rem))' }}>
        <div className="animate-scale-in">
          <div className="group/modal p-[1.5px] rounded-[25.5px] animated-violet-border shadow-2xl shadow-violet-500/20">
            <div className="modal-animated-bg rounded-[24px] w-full overflow-hidden">
          <div className="p-5 border-b border-violet-100/80 dark:border-dark-800 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover/modal:bg-violet-600 group-hover/modal:text-white group-hover/modal:scale-110 group-hover/modal:-rotate-6 group-hover/modal:shadow-lg group-hover/modal:shadow-violet-500/30 rounded-xl transition-all duration-300">
                <ClipboardCheck size={20} className="animate-icon-float transition-colors duration-300" />
              </div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-white">{editingId ? 'Edit Claim' : 'Submit New Claim'}</h2>
            </div>
            <button onClick={() => { setIsModalOpen(false); setEditingId(null); }} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300">
              <X size={20} />
            </button>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Claim ID</label>
                <input
                  type="text"
                  placeholder="e.g. CLM-001"
                  className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400"
                  value={newClaim.id}
                  onChange={(e) => setNewClaim({ ...newClaim, id: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Claim Type</label>
                <input
                  type="text"
                  placeholder="e.g. Medical, Travel..."
                  className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400"
                  value={newClaim.type}
                  onChange={(e) => setNewClaim({ ...newClaim, type: e.target.value })}
                />
              </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Amount (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 2500"
                  className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400"
                  value={newClaim.amount}
                  onChange={(e) => setNewClaim({ ...newClaim, amount: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date Incurred</label>
                <input
                  type="date"
                  className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 text-slate-600 dark:text-white"
                  value={newClaim.date}
                  onChange={(e) => setNewClaim({ ...newClaim, date: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description / Notes</label>
              <textarea
                placeholder="Enter claim details, bills, or remarks..."
                className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400 resize-none h-20"
                value={newClaim.description}
                onChange={(e) => setNewClaim({ ...newClaim, description: e.target.value })}
              ></textarea>
            </div>
            <button onClick={handleSubmit} className="group/save btn-primary w-full mt-2 py-2.5 flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/35 active:scale-95 transition-all duration-200">
              <Save size={18} className="transition-transform duration-200 group-hover/save:scale-110" />
              <span>{editingId ? 'Update Claim' : 'Submit Claim'}</span>
            </button>
          </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const deleteModal = (
    <>
      <div
        className="animate-fade-in"
        style={{ position: 'fixed', inset: 0, zIndex: 9998, backgroundColor: 'rgba(15,15,30,0.65)', backdropFilter: 'blur(4px)' }}
        onClick={() => setDeleteConfirmId(null)}
      />
      <div style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', zIndex: 9999, width: 'min(24rem, calc(100vw - 2rem))' }}>
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-2xl animate-scale-in">
          <div className="modal-animated-bg rounded-[14.5px] w-full p-6 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/40 dark:to-indigo-900/40 rounded-2xl flex items-center justify-center mx-auto mb-4 text-violet-600 dark:text-violet-400 shadow-lg shadow-violet-500/20 animate-icon-float">
              <Trash2 size={30} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Delete Claim?</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm">Are you sure you want to delete this claim? This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirmId(null)} className="flex-1 btn-secondary py-2.5 rounded-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200">Cancel</button>
              <button onClick={confirmDelete} className="group/del flex-1 btn-primary bg-violet-600 hover:bg-violet-700 py-2.5 rounded-xl border-0 shadow-lg shadow-violet-500/25 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2">
                <Trash2 size={16} className="group-hover/del:scale-110 transition-transform" />
                Yes, Delete
              </button>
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
                  <ClipboardCheck size={24} className="animate-icon-float transition-colors duration-300" />
                </div>
                Claims Management
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage and track all employee claims and expenses.</p>
            </div>
            <button onClick={() => { 
              setEditingId(null);
              setNewClaim({ id: '', type: '', amount: '', date: '', description: '', status: 'Pending' });
              setIsModalOpen(true);
            }} className="btn-primary flex items-center gap-2 group/btn active:scale-95 shadow-violet-500/25 shrink-0">
              <span className="text-lg leading-none transition-transform duration-300 group-hover/btn:rotate-90">+</span> New Claim
            </button>
          </div>
        </div>
      </div>

      <div className="animate-fade-in-up anim-delay-100">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-lg transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
            {claims.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-violet-100 dark:bg-violet-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-violet-600 dark:text-violet-400">
                  <ClipboardCheck size={40} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">No Claims Found</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  There are currently no claims in the system. Click the button above to create a new one.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-violet-50/90 dark:bg-violet-900/25 border-b border-violet-200/80 dark:border-violet-500/20">
                  <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Claim ID</th>
                  <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Type</th>
                  <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Amount</th>
                  <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Date Incurred</th>
                  <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Description</th>
                  <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-violet-100/80 dark:divide-dark-800">
                {claims.map((claim, idx) => (
                  <tr key={claim.id} className={`${idx % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-violet-100/60 dark:bg-violet-950/35'} hover:bg-violet-100 dark:hover:bg-violet-900/45 transition-colors`}>
                    <td className="p-4">
                      <span className="font-mono text-sm font-bold text-violet-700 dark:text-violet-400">{claim.id}</span>
                      <div className="text-[11px] text-slate-500">Submitted {claim.submittedAt}</div>
                    </td>
                    <td className="p-4 font-semibold text-slate-800 dark:text-slate-200">{claim.type}</td>
                    <td className="p-4 font-bold text-slate-900 dark:text-white">₹{claim.amount}</td>
                    <td className="p-4 text-sm text-slate-600 dark:text-slate-400">{claim.date}</td>
                    <td className="p-4 text-sm text-slate-600 dark:text-slate-400 truncate max-w-[150px]" title={claim.description}>{claim.description || '-'}</td>
                    <td className="p-4 text-right whitespace-nowrap">
                      <button onClick={() => handleEdit(claim)} className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-100/70 dark:hover:bg-violet-900/30 hover:scale-110 active:scale-95 rounded-lg transition-all duration-200 inline-flex mr-1" title="Edit">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(claim.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:scale-110 active:scale-95 hover-trash-wiggle rounded-lg transition-all duration-200 inline-flex" title="Delete">
                        <Trash2 size={16} />
                      </button>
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
      {deleteConfirmId && createPortal(deleteModal, document.body)}
    

  {viewingRecord && <ViewModal record={viewingRecord} onClose={() => setViewingRecord(null)} />}
</div>
  );
}