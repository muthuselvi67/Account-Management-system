import { useState } from 'react';
import ViewModal from '../components/ViewModal';
import { Plus, TrendingDown, Receipt, Building, Lightbulb, Wifi, Megaphone, MoreVertical, X, Trash2, Edit2, Save } from 'lucide-react';

export default function Expenses() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingRecord, setViewingRecord] = useState(null);
  const [newExpense, setNewExpense] = useState({ category: '', amount: '', date: '', desc: '' });
  const [activeMenu, setActiveMenu] = useState(null);
  const [editingExpenseId, setEditingExpenseId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [periodFilter, setPeriodFilter] = useState('');
  
  const [expenses, setExpenses] = useState([
    { id: 'EXP-101', category: 'Office Rent', amount: '₹15,000', date: 'Jul 01, 2026', desc: 'July Month Rent' },
    { id: 'EXP-102', category: 'Electricity', amount: '₹3,500', date: 'Jul 05, 2026', desc: 'June Bill' },
    { id: 'EXP-103', category: 'Internet', amount: '₹1,500', date: 'Jul 05, 2026', desc: 'Airtel Fiber' },
    { id: 'EXP-104', category: 'Marketing', amount: '₹8,000', date: 'Jul 10, 2026', desc: 'Facebook Ads' },
  ]);

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'Office Rent': return <Building size={20} className="text-blue-500" />;
      case 'Electricity': return <Lightbulb size={20} className="text-amber-500" />;
      case 'Internet': return <Wifi size={20} className="text-indigo-500" />;
      case 'Marketing': return <Megaphone size={20} className="text-pink-500" />;
      default: return <Receipt size={20} className="text-slate-500" />;
    }
  };

  const handleSaveExpense = () => {
    if (!newExpense.category || !newExpense.amount) return;
    
    let formattedDate = newExpense.date;
    if (formattedDate) {
      const dateObj = new Date(formattedDate);
      if (!isNaN(dateObj.getTime())) {
        formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
      }
    } else {
      formattedDate = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    }

    const expAmount = newExpense.amount.toString().startsWith('₹') ? newExpense.amount : `₹${newExpense.amount}`;

    if (editingExpenseId) {
      setExpenses(expenses.map(exp => exp.id === editingExpenseId ? {
        ...exp,
        category: newExpense.category,
        amount: expAmount,
        date: formattedDate !== 'Invalid Date' ? formattedDate : exp.date,
        desc: newExpense.desc || 'No description'
      } : exp));
    } else {
      const newExp = {
        id: `EXP-${100 + expenses.length + 1}`,
        category: newExpense.category,
        amount: expAmount,
        date: formattedDate,
        desc: newExpense.desc || 'No description'
      };
      setExpenses([newExp, ...expenses]);
    }
    
    setNewExpense({ category: '', amount: '', date: '', desc: '' });
    setEditingExpenseId(null);
    setIsModalOpen(false);
  };

  const handleEditClick = (exp) => {
    setEditingExpenseId(exp.id);
    let inputDate = '';
    try {
      const d = new Date(exp.date);
      if (!isNaN(d.getTime())) {
        inputDate = d.toISOString().split('T')[0];
      }
    } catch (e) {}

    setNewExpense({
      category: exp.category,
      amount: exp.amount.replace('₹', ''),
      date: inputDate || exp.date,
      desc: exp.desc === 'No description' ? '' : exp.desc
    });
    setActiveMenu(null);
    setIsModalOpen(true);
  };

  const confirmDelete = () => {
    if (deleteConfirmId) {
      setExpenses(expenses.filter(e => e.id !== deleteConfirmId));
      setDeleteConfirmId(null);
    }
  };

  const filteredExpenses = expenses.filter(exp => {
    if (!periodFilter.trim()) return true;
    const q = periodFilter.toLowerCase();
    return (
      exp.date.toLowerCase().includes(q) ||
      exp.category.toLowerCase().includes(q) ||
      exp.desc.toLowerCase().includes(q) ||
      exp.id.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 pb-8">
      {/* Header Card */}
      <div className="animate-fade-in-up">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-xl hover:shadow-violet-500/15 hover:-translate-y-0.5 transition-all duration-300 group">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <Receipt size={24} className="animate-icon-float transition-colors duration-300" />
                </div>
                Expense Management
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Track company expenses and overheads.</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <input
                type="text"
                value={periodFilter}
                onChange={(e) => setPeriodFilter(e.target.value)}
                placeholder="Type month / year..."
                className="w-44 px-3.5 py-2.5 bg-white dark:bg-dark-800/80 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm font-medium text-slate-800 dark:text-white placeholder-slate-400 transition-all duration-200"
              />
              <button onClick={() => {
                setEditingExpenseId(null);
                setNewExpense({ category: '', amount: '', date: '', desc: '' });
                setIsModalOpen(true);
              }} className="btn-primary flex items-center gap-2 group/btn active:scale-95 shadow-violet-500/25 shrink-0">
                <TrendingDown size={18} className="transition-transform duration-200 group-hover/btn:scale-110" />
                <span>Add Expense</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Expenses Table Card */}
      <div className="animate-fade-in-up anim-delay-100">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-lg transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-violet-50/90 dark:bg-violet-900/25 border-b border-violet-200/80 dark:border-violet-500/20">
                    <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Expense ID</th>
                    <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Category</th>
                    <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Description</th>
                    <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Date</th>
                    <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider">Amount</th>
                    <th className="py-4 px-6 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-dark-800">
                  {filteredExpenses.length > 0 ? (
                    filteredExpenses.map((exp, idx) => (
                      <tr key={exp.id} className={`${idx % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-violet-100/60 dark:bg-violet-950/35'} hover:bg-violet-100 dark:hover:bg-violet-900/45 transition-colors group`}>
                        <td className="py-4 px-6 font-mono text-sm font-semibold text-violet-600 dark:text-violet-400 whitespace-nowrap">
                          {exp.id}
                        </td>
                        <td className="py-4 px-6 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-dark-800 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110">
                              {getCategoryIcon(exp.category)}
                            </div>
                            <span className="text-sm font-semibold text-slate-900 dark:text-white">{exp.category}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-sm text-slate-600 dark:text-slate-400">
                          {exp.desc}
                        </td>
                        <td className="py-4 px-6 text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {exp.date}
                        </td>
                        <td className="py-4 px-6 text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap">
                          {exp.amount}
                        </td>
                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={() => handleEditClick(exp)}
                              className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:scale-110 active:scale-90 rounded-lg transition-all duration-200"
                              title="Edit Expense"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(exp.id)}
                              className="hover-trash-wiggle p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:scale-110 active:scale-90 rounded-lg transition-all duration-200"
                              title="Delete Expense"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="py-10 px-6 text-center text-slate-500 dark:text-slate-400">
                        No expenses found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>


      {/* Add Expense Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="animate-scale-in w-full max-w-md">
            <div className="group/modal p-[1.5px] rounded-[25.5px] animated-violet-border shadow-2xl shadow-violet-500/20">
              <div className="modal-animated-bg rounded-[24px] w-full overflow-hidden">
            <div className="p-5 border-b border-violet-100/80 dark:border-dark-800 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover/modal:bg-violet-600 group-hover/modal:text-white group-hover/modal:scale-110 group-hover/modal:-rotate-6 group-hover/modal:shadow-lg group-hover/modal:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <Receipt size={20} className="animate-icon-float transition-colors duration-300" />
                </div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">{editingExpenseId ? 'Edit Expense' : 'Add New Expense'}</h2>
              </div>
              <button onClick={() => { setIsModalOpen(false); setEditingExpenseId(null); }} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
                <input type="text" placeholder="e.g. Office Rent, Utilities, Marketing..." className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" value={newExpense.category} onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Amount (₹)</label>
                  <input type="text" placeholder="e.g. 15000" className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" value={newExpense.amount} onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
                  <input type="date" className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 text-slate-600 dark:text-white" value={newExpense.date} onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <input type="text" placeholder="e.g. July Month Rent" className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" value={newExpense.desc} onChange={(e) => setNewExpense({ ...newExpense, desc: e.target.value })} />
              </div>
              <button onClick={handleSaveExpense} className="group/save btn-primary w-full mt-2 py-2.5 flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/35 active:scale-95 transition-all duration-200">
                <Save size={18} className="transition-transform duration-200 group-hover/save:scale-110" />
                <span>{editingExpenseId ? 'Update Expense' : 'Save Expense'}</span>
              </button>
            </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white dark:bg-dark-900 rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center animate-scale-in">
            <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-violet-600 dark:text-violet-400">
              <Trash2 size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Delete Expense?</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Are you sure you want to delete this expense? This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirmId(null)} className="flex-1 btn-secondary py-2.5">Cancel</button>
              <button onClick={confirmDelete} className="flex-1 btn-primary bg-violet-600 hover:bg-violet-700 py-2.5 border-0">Yes, Delete</button>
            </div>
          </div>
        </div>
      )}
      {viewingRecord && <ViewModal record={viewingRecord} onClose={() => setViewingRecord(null)} />}
</div>
  );
}
