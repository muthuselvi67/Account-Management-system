import React, { useState } from 'react';
import ViewModal from '../components/ViewModal';
import { FilePlus, Send, Save, Plus, Trash2, CheckCircle2, XCircle, Building2, FileText, Receipt, Landmark, Calculator, CreditCard, StickyNote } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CreateInvoice() {
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState({
    clientId: '',
    client: '',
    contactPerson: '',
    email: '',
    phone: '',
    gstNumber: '',
    panNumber: '',
    address: '',
    date: '',
    dueDate: '',
    gstRate: '',
    note: '',
    poNumber: '',
    paymentTerms: 'Net 30',
    bankDetails: '',
    invoiceNumber: ''
  });

  const [items, setItems] = useState([
    { id: 1, description: '', quantity: 1, price: 0 }
  ]);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [viewingRecord, setViewingRecord] = useState(null);

  const showNotification = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
      if (type === 'success') {
        setTimeout(() => navigate('/invoice-history'), 300); // Redirect after fade out
      }
    }, 2000);
  };

  const handleItemChange = (id, field, value) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const addItem = () => {
    setItems([...items, { id: Date.now(), description: '', quantity: 1, price: 0 }]);
  };

  const removeItem = (id) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const baseTotal = items.reduce((sum, item) => sum + (parseFloat(item.quantity || 0) * parseFloat(item.price || 0)), 0);
  const gstAmount = Math.round(baseTotal * parseFloat(invoice.gstRate || 0) / 100);
  const finalTotal = baseTotal + gstAmount;

  const handleSave = () => {
    if (!invoice.client) {
      showNotification("Please enter a client name.", "error");
      return;
    }

    // Save to localStorage so it appears in Invoice History
    const existingInvoices = JSON.parse(localStorage.getItem('invoicesData') || '[]');
    const newId = invoice.invoiceNumber || `INV-2026-${String(existingInvoices.length + 1).padStart(3, '0')}`;

    const issuingCompany = JSON.parse(localStorage.getItem('learnlike_company_profile') || '{}').name || 'LearnLike';

    const newInvoice = {
      id: newId,
      clientId: invoice.clientId,
      client: invoice.client,
      contactPerson: invoice.contactPerson,
      email: invoice.email,
      phone: invoice.phone,
      gstNumber: invoice.gstNumber,
      panNumber: invoice.panNumber,
      address: invoice.address,
      date: invoice.date,
      dueDate: invoice.dueDate,
      poNumber: invoice.poNumber,
      paymentTerms: invoice.paymentTerms,
      bankDetails: invoice.bankDetails,
      items: items,
      baseTotal: baseTotal,
      gstAmount: gstAmount,
      total: finalTotal,
      status: 'Unpaid', // Default status
      issuingCompany: issuingCompany
    };

    localStorage.setItem('invoicesData', JSON.stringify([newInvoice, ...existingInvoices]));

    showNotification("Invoice saved successfully!", "success");
  };

  return (
    <div className="flex-1 space-y-6 animate-fade-in pb-8 relative">
      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center pointer-events-none p-4">
          <div className={`pointer-events-auto animate-scale-in flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border-2 backdrop-blur-md ${toast.type === 'success' ? 'bg-emerald-50/95 border-emerald-300 text-emerald-800 dark:bg-emerald-950/95 dark:border-emerald-700 dark:text-emerald-200' :
            'bg-red-50/95 border-red-300 text-red-800 dark:bg-red-950/95 dark:border-red-700 dark:text-red-200'
            }`}>
            {toast.type === 'success' ? <CheckCircle2 size={22} className="shrink-0" /> : <XCircle size={22} className="shrink-0" />}
            <span className="font-semibold text-base">{toast.message}</span>
          </div>
        </div>
      )}

      {/* Header Card */}
      <div className="animate-fade-in-up">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-xl hover:shadow-violet-500/15 hover:-translate-y-0.5 transition-all duration-300 group">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <FilePlus size={24} className="animate-icon-float transition-colors duration-300" />
                </div>
                Create Invoice
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Generate and send a new GST invoice to a client.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Client Details Card */}
          <div className="animate-fade-in-up anim-delay-100">
            <div className="p-[1.5px] rounded-2xl animated-blue-border shadow-sm hover:shadow-lg hover:shadow-blue-500/15 transition-all duration-300">
              <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-dark-800 bg-blue-50/40 dark:bg-blue-950/20 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
                    <Building2 size={18} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-800 dark:text-white leading-tight">Client Details</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Billing contact, tax IDs, and address information</p>
                  </div>
                </div>
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Client ID</label>
                    <input
                      type="text"
                      placeholder="e.g. CLT-001"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                      value={invoice.clientId}
                      onChange={(e) => setInvoice({ ...invoice, clientId: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Company Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      placeholder="e.g. Acme Technologies Pvt Ltd"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                      value={invoice.client}
                      onChange={(e) => setInvoice({ ...invoice, client: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Contact Person</label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                      value={invoice.contactPerson}
                      onChange={(e) => setInvoice({ ...invoice, contactPerson: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      placeholder="billing@company.com"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                      value={invoice.email}
                      onChange={(e) => setInvoice({ ...invoice, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Phone Number</label>
                    <input
                      type="text"
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                      value={invoice.phone}
                      onChange={(e) => setInvoice({ ...invoice, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">GST Number</label>
                    <input
                      type="text"
                      placeholder="e.g. 22AAAAA0000A1Z5"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm uppercase text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                      value={invoice.gstNumber}
                      onChange={(e) => setInvoice({ ...invoice, gstNumber: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">PAN Number</label>
                    <input
                      type="text"
                      placeholder="e.g. ABCDE1234F"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm uppercase text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                      value={invoice.panNumber}
                      onChange={(e) => setInvoice({ ...invoice, panNumber: e.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Billing Address</label>
                    <textarea
                      placeholder="Enter complete street address, city, state, and PIN code..."
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 resize-none h-20 transition-all"
                      value={invoice.address}
                      onChange={(e) => setInvoice({ ...invoice, address: e.target.value })}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Invoice Details Card */}
          <div className="animate-fade-in-up anim-delay-200">
            <div className="p-[1.5px] rounded-2xl animated-rose-border shadow-sm hover:shadow-lg hover:shadow-rose-500/15 transition-all duration-300">
              <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-dark-800 bg-rose-50/40 dark:bg-rose-950/20 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400">
                    <FileText size={18} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-800 dark:text-white leading-tight">Invoice Details</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Reference numbers and billing schedule</p>
                  </div>
                </div>
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Invoice Number</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-blue-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none rounded-xl text-sm font-mono text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                      value={invoice.invoiceNumber}
                      onChange={(e) => setInvoice({ ...invoice, invoiceNumber: e.target.value })}
                      placeholder="Leave blank to auto-generate (e.g. INV-2026-001)"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Invoice Date</label>
                    <input
                      type="date"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-blue-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none rounded-xl text-sm text-slate-700 dark:text-white transition-all"
                      value={invoice.date}
                      onChange={(e) => setInvoice({ ...invoice, date: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Due Date</label>
                    <input
                      type="date"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-blue-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none rounded-xl text-sm text-slate-700 dark:text-white transition-all"
                      value={invoice.dueDate}
                      onChange={(e) => setInvoice({ ...invoice, dueDate: e.target.value })}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Purchase Order (PO) Number</label>
                    <input
                      type="text"
                      placeholder="e.g. PO-2026-042"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-blue-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                      value={invoice.poNumber}
                      onChange={(e) => setInvoice({ ...invoice, poNumber: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Line Items Card */}
          <div className="animate-fade-in-up anim-delay-300">
            <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-sm hover:shadow-lg hover:shadow-violet-500/15 transition-all duration-300">
              <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-dark-800 bg-violet-50/40 dark:bg-violet-950/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400">
                      <Receipt size={18} />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-slate-800 dark:text-white leading-tight">Line Items</h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Products or services billed on this invoice</p>
                    </div>
                  </div>
                  <button
                    onClick={addItem}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-violet-600 hover:bg-violet-700 text-white shadow-sm shadow-violet-600/25 active:scale-95 transition-all"
                  >
                    <Plus size={14} /> Add Item
                  </button>
                </div>
                <div className="p-6">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[500px]">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-dark-800/60 border-b border-slate-200 dark:border-dark-700">
                          <th className="py-3 px-3 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider rounded-l-lg">Description</th>
                          <th className="py-3 px-2 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider w-24">Qty</th>
                          <th className="py-3 px-2 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider w-32">Price (₹)</th>
                          <th className="py-3 px-3 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider w-32 text-right">Total (₹)</th>
                          <th className="py-3 px-2 w-10 rounded-r-lg"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-dark-800">
                        {items.map((item) => (
                          <tr key={item.id} className="group">
                            <td className="py-3 pr-2">
                              <input
                                type="text"
                                placeholder="Item or service description..."
                                className="w-full px-3 py-2 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 focus:bg-white dark:focus:bg-zinc-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                                value={item.description}
                                onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                              />
                            </td>
                            <td className="py-3 px-2">
                              <input
                                type="number"
                                min="1"
                                className="w-full px-3 py-2 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 focus:bg-white dark:focus:bg-zinc-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white transition-all"
                                value={item.quantity}
                                onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                              />
                            </td>
                            <td className="py-3 px-2">
                              <input
                                type="number"
                                min="0"
                                placeholder="0.00"
                                className="w-full px-3 py-2 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 focus:bg-white dark:focus:bg-zinc-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                                value={item.price}
                                onChange={(e) => handleItemChange(item.id, 'price', e.target.value)}
                              />
                            </td>
                            <td className="py-3 px-3 text-right font-bold text-sm text-slate-800 dark:text-slate-200 whitespace-nowrap">
                              ₹{((parseFloat(item.quantity || 0)) * (parseFloat(item.price || 0))).toLocaleString('en-IN')}
                            </td>
                            <td className="py-3 pl-2 text-right">
                              <button
                                onClick={() => removeItem(item.id)}
                                className="hover-trash-wiggle p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-30 disabled:pointer-events-none transition-all"
                                disabled={items.length === 1}
                                title="Remove Item"
                              >
                                <Trash2 size={17} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Brand Bank Details Card */}
          <div className="animate-fade-in-up anim-delay-400">
            <div className="p-[1.5px] rounded-2xl animated-amber-border shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-dark-800 bg-amber-50/40 dark:bg-amber-950/20 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400">
                    <Landmark size={18} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-800 dark:text-white leading-tight">Brand Bank Details</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Quick reference bank accounts by brand</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[500px]">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-dark-700 bg-slate-50 dark:bg-dark-800/60">
                          <th className="p-3 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Brand</th>
                          <th className="p-3 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Bank Name</th>
                          <th className="p-3 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Account Number</th>
                          <th className="p-3 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">IFSC Code</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-dark-800">
                        {[
                          { brand: 'LearnLike', badge: 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300' },
                          { brand: 'TDELVE', badge: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300' },
                          { brand: 'Deskjobs', badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300' },
                          { brand: 'Lanternet', badge: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300' }
                        ].map((row, idx) => (
                          <tr key={idx} className={idx % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-slate-50/50 dark:bg-dark-800/30'}>
                            <td className="p-3">
                              <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${row.badge}`}>{row.brand}</span>
                            </td>
                            <td className="p-3">
                              <input type="text" className="w-full px-3 py-1.5 text-sm bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none rounded-lg text-slate-800 dark:text-white transition-all" placeholder="Bank Name" />
                            </td>
                            <td className="p-3">
                              <input type="text" className="w-full px-3 py-1.5 text-sm bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none rounded-lg text-slate-800 dark:text-white transition-all" placeholder="Account Number" />
                            </td>
                            <td className="p-3">
                              <input type="text" className="w-full px-3 py-1.5 text-sm bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none rounded-lg uppercase text-slate-800 dark:text-white transition-all" placeholder="IFSC Code" />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Summary & Payment */}
        <div className="space-y-6 lg:sticky lg:top-6">
          {/* Summary Card */}
          <div className="animate-fade-in-up anim-delay-100">
            <div className="p-[1.5px] rounded-2xl animated-emerald-border shadow-md shadow-emerald-500/10 hover:shadow-lg hover:shadow-emerald-500/15 transition-all duration-300">
              <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-dark-800 bg-emerald-50/40 dark:bg-emerald-950/20 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400">
                    <Calculator size={18} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-800 dark:text-white leading-tight">Invoice Summary</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Tax and payable total</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-4">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">GST Rate (%)</label>
                    <input
                      type="number"
                      placeholder="e.g. 18"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-emerald-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none rounded-xl text-sm font-semibold text-slate-800 dark:text-white transition-all"
                      value={invoice.gstRate}
                      onChange={(e) => setInvoice({ ...invoice, gstRate: e.target.value })}
                      min="0"
                      step="1"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {['0', '5', '12', '18', '28'].map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setInvoice({ ...invoice, gstRate: rate })}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all active:scale-95 ${
                            String(invoice.gstRate) === rate
                              ? 'bg-emerald-600 text-white shadow-sm'
                              : 'bg-slate-100 dark:bg-dark-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-100 hover:text-emerald-700'
                          }`}
                        >
                          {rate}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-dark-800">
                    <div className="flex justify-between text-slate-600 dark:text-slate-400 text-sm">
                      <span>Subtotal</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">₹{baseTotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-slate-600 dark:text-slate-400 text-sm">
                      <span>GST ({invoice.gstRate || 0}%)</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">₹{gstAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="mt-4 p-4 rounded-xl bg-emerald-50/90 dark:bg-emerald-900/25 border border-emerald-200/80 dark:border-emerald-500/20 flex justify-between items-center">
                      <span className="text-sm font-bold text-emerald-900 dark:text-emerald-200 uppercase tracking-wide">Total Amount</span>
                      <span className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">₹{finalTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Information Card */}
          <div className="animate-fade-in-up anim-delay-200">
            <div className="p-[1.5px] rounded-2xl animated-orange-border shadow-sm hover:shadow-lg hover:shadow-orange-500/15 transition-all duration-300">
              <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-dark-800 bg-orange-50/40 dark:bg-orange-950/20 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400">
                    <CreditCard size={18} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-800 dark:text-white leading-tight">Payment Information</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Terms and settlement details</p>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Payment Terms</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-orange-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                      placeholder="e.g. Net 30"
                      value={invoice.paymentTerms}
                      onChange={(e) => setInvoice({ ...invoice, paymentTerms: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Bank Account / Payment Details</label>
                    <textarea
                      placeholder="Account name, bank, account number, IFSC / UPI ID..."
                      className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-orange-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 resize-none h-24 transition-all"
                      value={invoice.bankDetails}
                      onChange={(e) => setInvoice({ ...invoice, bankDetails: e.target.value })}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Notes Card */}
          <div className="animate-fade-in-up anim-delay-300">
            <div className="p-[1.5px] rounded-2xl animated-pink-border shadow-sm hover:shadow-lg hover:shadow-pink-500/15 transition-all duration-300">
              <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 dark:border-dark-800 bg-pink-50/40 dark:bg-pink-950/20 flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-pink-100 dark:bg-pink-900/40 text-pink-600 dark:text-pink-400">
                    <StickyNote size={18} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-800 dark:text-white leading-tight">Additional Notes</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Optional remarks shown on the invoice</p>
                  </div>
                </div>
                <div className="p-6">
                  <textarea
                    placeholder="Thank you for your business! Add any payment notes or terms..."
                    className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-pink-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 resize-none h-24 transition-all"
                    value={invoice.note}
                    onChange={(e) => setInvoice({ ...invoice, note: e.target.value })}
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Save Action */}
      <div className="flex justify-end pt-2 animate-fade-in-up anim-delay-300">
        <button
          onClick={handleSave}
          className="btn-primary px-8 py-3 rounded-xl text-base font-semibold flex items-center gap-2.5 group/save hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/35 active:translate-y-0 active:scale-95 transition-all duration-300 shadow-lg shadow-violet-500/25"
        >
          <Save size={18} className="transition-transform duration-200 group-hover/save:scale-110" />
          <span>Save Invoice</span>
        </button>
      </div>
      {viewingRecord && <ViewModal record={viewingRecord} onClose={() => setViewingRecord(null)} />}
</div>
  );
}
