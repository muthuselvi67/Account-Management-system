import React, { useState, useEffect } from 'react';
import ViewModal from '../components/ViewModal';
import { Link } from 'react-router-dom';
import { 
  MessageSquare, 
  FileText, 
  ShoppingCart, 
  Package, 
  FileCheck, 
  CreditCard, 
  Percent, 
  Scissors,
  ArrowRight,
  Plus,
  Briefcase
} from 'lucide-react';

const clientModules = [
  {
    title: 'Communication',
    description: 'Manage incoming communications and client enquiries.',
    icon: MessageSquare,
    path: '/client-communications',
    iconColor: 'text-purple-600 group-hover:text-white',
    iconBg: 'bg-purple-100/80 group-hover:bg-purple-600 group-hover:shadow-purple-500/35',
    borderColor: 'animated-violet-border',
    buttonBg: 'bg-purple-100/70 hover:bg-purple-600 hover:shadow-md hover:shadow-purple-500/30',
    buttonText: 'text-purple-700 hover:text-white',
    shadowColor: 'hover:shadow-purple-500/15'
  },
  {
    title: 'Quotations',
    description: 'Create and track quotations sent to clients.',
    icon: FileText,
    path: '/client-quotations',
    iconColor: 'text-orange-600 group-hover:text-white',
    iconBg: 'bg-orange-100/80 group-hover:bg-orange-500 group-hover:shadow-orange-500/35',
    borderColor: 'animated-orange-border',
    buttonBg: 'bg-orange-100/70 hover:bg-orange-500 hover:shadow-md hover:shadow-orange-500/30',
    buttonText: 'text-orange-700 hover:text-white',
    shadowColor: 'hover:shadow-orange-500/15'
  },
  {
    title: 'Purchase Orders',
    description: 'Track purchase orders received from your clients.',
    icon: ShoppingCart,
    path: '/client-pos',
    iconColor: 'text-pink-600 group-hover:text-white',
    iconBg: 'bg-pink-100/80 group-hover:bg-pink-500 group-hover:shadow-pink-500/35',
    borderColor: 'animated-pink-border',
    buttonBg: 'bg-pink-100/70 hover:bg-pink-500 hover:shadow-md hover:shadow-pink-500/30',
    buttonText: 'text-pink-700 hover:text-white',
    shadowColor: 'hover:shadow-pink-500/15'
  },
  {
    title: 'Services / Products',
    description: 'Log and monitor products or services supplied.',
    icon: Package,
    path: '/client-deliveries',
    iconColor: 'text-teal-600 group-hover:text-white',
    iconBg: 'bg-teal-100/80 group-hover:bg-teal-600 group-hover:shadow-teal-500/35',
    borderColor: 'animated-teal-border',
    buttonBg: 'bg-teal-100/70 hover:bg-teal-600 hover:shadow-md hover:shadow-teal-500/30',
    buttonText: 'text-teal-700 hover:text-white',
    shadowColor: 'hover:shadow-teal-500/15'
  },
  {
    title: 'Sales Invoices (GST)',
    description: 'Manage sales invoices issued to clients.',
    icon: FileCheck,
    path: '/create-invoice',
    iconColor: 'text-blue-600 group-hover:text-white',
    iconBg: 'bg-blue-100/80 group-hover:bg-blue-600 group-hover:shadow-blue-500/35',
    borderColor: 'animated-blue-border',
    buttonBg: 'bg-blue-100/70 hover:bg-blue-600 hover:shadow-md hover:shadow-blue-500/30',
    buttonText: 'text-blue-700 hover:text-white',
    shadowColor: 'hover:shadow-blue-500/15'
  },
  {
    title: 'Payments Received',
    description: 'Track all payments received from clients.',
    icon: CreditCard,
    path: '/client-payments',
    iconColor: 'text-emerald-600 group-hover:text-white',
    iconBg: 'bg-emerald-100/80 group-hover:bg-emerald-600 group-hover:shadow-emerald-500/35',
    borderColor: 'animated-emerald-border',
    buttonBg: 'bg-emerald-100/70 hover:bg-emerald-600 hover:shadow-md hover:shadow-emerald-500/30',
    buttonText: 'text-emerald-700 hover:text-white',
    shadowColor: 'hover:shadow-emerald-500/15'
  },
  {
    title: 'GST',
    description: 'Manage Output GST collected from clients.',
    icon: Percent,
    path: '/output-gst',
    iconColor: 'text-violet-600 group-hover:text-white',
    iconBg: 'bg-violet-100/80 group-hover:bg-violet-600 group-hover:shadow-violet-500/35',
    borderColor: 'animated-violet-border',
    buttonBg: 'bg-violet-100/70 hover:bg-violet-600 hover:shadow-md hover:shadow-violet-500/30',
    buttonText: 'text-violet-700 hover:text-white',
    shadowColor: 'hover:shadow-violet-500/15'
  },
  {
    title: 'TDS',
    description: 'Track TDS deducted by clients.',
    icon: Scissors,
    path: '/client-tds',
    iconColor: 'text-amber-600 group-hover:text-white',
    iconBg: 'bg-amber-100/80 group-hover:bg-amber-500 group-hover:shadow-amber-500/35',
    borderColor: 'animated-amber-border',
    buttonBg: 'bg-amber-100/70 hover:bg-amber-500 hover:shadow-md hover:shadow-amber-500/30',
    buttonText: 'text-amber-700 hover:text-white',
    shadowColor: 'hover:shadow-amber-500/15'
  }
];

export default function ClientsHub() {
  const [transactions, setTransactions] = useState([]);
  const [viewingRecord, setViewingRecord] = useState(null);

  useEffect(() => {
    let allTx = [];
    const getRecords = (key) => {
      try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
    };
    
    // Invoices
    getRecords('clientInvoices').forEach(inv => {
      let numAmt = parseFloat((inv.amount || '').toString().replace(/[^0-9.-]+/g,"")) || 0;
      let numGst = parseFloat((inv.gst || '0%').replace('%','')) || 0;
      let totalAmt = numAmt + (numAmt * (numGst / 100));
      allTx.push({ id: `inv_${inv.id || inv.invoiceNumber}`, date: inv.date, type: 'Invoice', reference: inv.invoiceNumber, client: inv.clientName, amount: totalAmt, status: inv.status });
    });
    
    // Payments
    getRecords('clientPayments').forEach(pay => {
      allTx.push({ id: `pay_${pay.id || pay.paymentRef}`, date: pay.date, type: 'Payment', reference: pay.paymentRef, client: pay.clientName, amount: parseFloat((pay.amount||'').toString().replace(/[^0-9.-]+/g,"")) || 0, status: pay.status });
    });
    
    // Quotations
    getRecords('clientQuotations').forEach(q => {
      allTx.push({ id: `quo_${q.id || q.quoteNumber}`, date: q.date, type: 'Quotation', reference: q.quoteNumber, client: q.clientName, amount: parseFloat((q.amount||'').toString().replace(/[^0-9.-]+/g,"")) || 0, status: q.status });
    });
    
    // POs
    getRecords('clientPOs').forEach(po => {
      allTx.push({ id: `po_${po.id || po.poNumber}`, date: po.date, type: 'Purchase Order', reference: po.poNumber, client: po.clientName, amount: parseFloat((po.amount||'').toString().replace(/[^0-9.-]+/g,"")) || 0, status: po.status });
    });

    allTx.sort((a, b) => new Date(b.date) - new Date(a.date));
    setTransactions(allTx.slice(0, 15)); // Take top 15 recent
  }, []);

  return (
    <div className="flex-1 space-y-6 p-2 sm:p-4">
      {/* Page Header Card */}
      <div className="animate-fade-in-up">
        <div className="group p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-xl hover:shadow-violet-500/15 hover:-translate-y-0.5 transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <Briefcase size={22} className="animate-icon-float transition-colors duration-300" />
                </div>
                Clients Hub
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage client communications, quotations, purchase orders, invoices, payments, GST, and TDS.</p>
            </div>
            <Link
              to="/create-invoice"
              className="btn-primary flex items-center gap-2 group/btn active:scale-95 shadow-violet-500/25 shrink-0"
            >
              <Plus size={18} className="transition-transform duration-300 group-hover/btn:rotate-90" />
              <span>Create Invoice</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {clientModules.map((module, idx) => (
          <div
            key={idx}
            className="animate-fade-in-up"
            style={{ animationDelay: `${idx * 65}ms` }}
          >
            <div className={`p-[1.5px] rounded-2xl ${module.borderColor} shadow-sm hover:shadow-xl ${module.shadowColor} hover:-translate-y-1 transition-all duration-300 group h-full`}>
              <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 flex flex-col h-full">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg ${module.iconBg} dark:bg-opacity-20 dark:group-hover:bg-opacity-100`}>
                  <div className="animate-icon-float">
                    <module.icon className={`${module.iconColor} transition-colors duration-300`} size={28} strokeWidth={1.75} />
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">
                  {module.title}
                </h3>
                
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 flex-1">
                  {module.description}
                </p>
                
                <Link 
                  to={module.path}
                  className={`group/link inline-flex items-center justify-center w-full gap-2 py-2.5 px-4 ${module.buttonBg} dark:bg-opacity-15 dark:hover:bg-opacity-100 ${module.buttonText} font-semibold text-sm rounded-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200`}
                >
                  Open Module
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover/link:translate-x-1.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Master Transactions Table */}
      <div className="mt-8 animate-fade-in-up anim-delay-200">
        <div className="group p-[1.5px] rounded-2xl animated-violet-border shadow-md hover:shadow-xl hover:shadow-violet-500/15 transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-violet-100/80 dark:border-dark-800 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-3">
            <div className="p-2 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 rounded-xl transition-all duration-300">
              <FileText size={20} className="animate-icon-float transition-colors duration-300" />
            </div>
            Master Client Transactions
          </h3>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-100/90 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 transition-transform duration-300 group-hover:scale-105">
            {transactions.length} {transactions.length === 1 ? 'Record' : 'Records'}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-violet-50/90 dark:bg-violet-900/25 text-violet-700 dark:text-violet-300 text-xs uppercase tracking-wider border-b border-violet-200/80 dark:border-violet-500/20">
                <th className="px-6 py-4 font-bold">Date</th>
                <th className="px-6 py-4 font-bold">Type</th>
                <th className="px-6 py-4 font-bold">Reference</th>
                <th className="px-6 py-4 font-bold">Client</th>
                <th className="px-6 py-4 font-bold">Amount</th>
                <th className="px-6 py-4 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-violet-100/80 dark:divide-dark-800">
              {transactions.length > 0 ? (
                transactions.map((tx, idx) => (
                  <tr
                    key={tx.id}
                    style={{ animationDelay: `${Math.min(idx * 40, 320)}ms` }}
                    className={`${idx % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-violet-100/60 dark:bg-violet-950/35'} hover:bg-violet-100 dark:hover:bg-violet-900/45 transition-all duration-200 animate-fade-in-up`}
                  >
                    <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">{tx.date}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-md text-[11px] font-bold transition-transform duration-200 inline-block hover:scale-105 ${
                        tx.type === 'Invoice' ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400' :
                        tx.type === 'Payment' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' :
                        tx.type === 'Quotation' ? 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400' :
                        'bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-400'
                      }`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono font-bold text-violet-700 dark:text-violet-400">{tx.reference}</td>
                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-300">{tx.client}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">
                      ₹{tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase transition-transform duration-200 inline-block hover:scale-105 ${
                        ['paid', 'completed', 'approved', 'received'].includes(tx.status?.toLowerCase()) 
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' 
                          : ['pending', 'unpaid', 'sent'].includes(tx.status?.toLowerCase())
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                            : 'bg-slate-100 text-slate-700 dark:bg-dark-700 dark:text-slate-300'
                      }`}>
                        {tx.status || 'Unknown'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-10 text-center">
                    <div className="flex flex-col items-center justify-center gap-2.5 animate-fade-in">
                      <div className="w-12 h-12 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                        <FileText size={22} className="animate-icon-float" />
                      </div>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">No transactions found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
          </div>
        </div>
      </div>
      {viewingRecord && <ViewModal record={viewingRecord} onClose={() => setViewingRecord(null)} />}
</div>
  );
}
