import React, { useState, useEffect, useMemo } from 'react';
import ViewModal from '../components/ViewModal';
import { FileText, Search, Download, ArrowUpDown, ChevronUp, ChevronDown } from 'lucide-react';

export default function ClientData() {
  const [invoiceItems, setInvoiceItems] = useState([]);
  const [viewingRecord, setViewingRecord] = useState(null);
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

  useEffect(() => {
    const savedInvoices = localStorage.getItem('invoicesData');
    
    if (savedInvoices) {
      const parsedInvoices = JSON.parse(savedInvoices);
      
      const flattenedItems = [];
      
      parsedInvoices.forEach(inv => {
        // Handle invoices that might not have the new fields yet
        const items = inv.items && inv.items.length > 0 
          ? inv.items 
          : [{ description: inv.note || 'General Services', quantity: 1, price: inv.baseTotal || inv.total }];
        
        items.forEach((item, index) => {
          const itemSubtotal = (parseFloat(item.quantity || 0) * parseFloat(item.price || 0));
          const gstRate = parseFloat(inv.gstRate || 18);
          const itemGst = Math.round(itemSubtotal * gstRate / 100);
          
          flattenedItems.push({
            rowId: `${inv.id}-${index}`,
            invoiceNumber: inv.id,
            invoiceDate: inv.date,
            dueDate: inv.dueDate || '-',
            poNumber: inv.poNumber || '-',
            description: item.description || '-',
            quantity: item.quantity || 0,
            unitPrice: item.price || 0,
            subtotal: itemSubtotal,
            tax: itemGst,
            totalAmount: itemSubtotal + itemGst,
            paymentTerms: inv.paymentTerms || '-',
            bankDetails: inv.bankDetails || '-'
          });
        });
      });
      
      setInvoiceItems(flattenedItems);
    }
  }, []);

  const handleExport = () => {
    const headers = [
      "Invoice Number", "Invoice Date", "Due Date", "PO Number", 
      "Description", "Quantity", "Unit Price", "Subtotal", 
      "Tax", "Total Amount", "Payment Terms", "Bank Details"
    ];
    
    const csvRows = [headers.join(",")];
    
    invoiceItems.forEach(item => {
      const row = [
        item.invoiceNumber, item.invoiceDate, item.dueDate, 
        `"${item.poNumber.replace(/"/g, '""')}"`, 
        `"${item.description.replace(/"/g, '""')}"`, 
        item.quantity, item.unitPrice, item.subtotal, 
        item.tax, item.totalAmount, 
        `"${item.paymentTerms.replace(/"/g, '""')}"`, 
        `"${item.bankDetails.replace(/"/g, '""')}"`
      ];
      csvRows.push(row.join(","));
    });
    
    const csv = "data:text/csv;charset=utf-8," + csvRows.join("\n");
    const encodedUri = encodeURI(csv);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "invoice_detailed_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (columnName) => {
    if (sortConfig.key !== columnName) {
      return <ArrowUpDown size={14} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />;
    }
    return sortConfig.direction === 'ascending' 
      ? <ChevronUp size={14} className="text-violet-600" />
      : <ChevronDown size={14} className="text-violet-600" />;
  };

  const filtered = invoiceItems.filter(item => 
    item.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
    item.description.toLowerCase().includes(search.toLowerCase()) ||
    item.poNumber.toLowerCase().includes(search.toLowerCase())
  );

  const sortedAndFiltered = useMemo(() => {
    let sortableItems = [...filtered];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];
        
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }
        
        if (aValue < bValue) return sortConfig.direction === 'ascending' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'ascending' ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [filtered, sortConfig]);

  const Th = ({ label, sortKey }) => (
    <th className="p-4 text-xs font-bold text-violet-700 dark:text-violet-300 uppercase tracking-wider cursor-pointer group whitespace-nowrap bg-violet-50/95 dark:bg-violet-900/30 sticky top-0 z-10" onClick={() => requestSort(sortKey)}>
      <div className="flex items-center gap-2 hover:text-violet-900 dark:hover:text-violet-100 transition-colors">
        {label} {getSortIcon(sortKey)}
      </div>
    </th>
  );

  return (
    <div className="flex-1 space-y-6 pb-8">
      {/* Header Card */}
      <div className="animate-fade-in-up">
        <div className="group p-[1.5px] rounded-2xl animated-violet-border shadow-md hover:shadow-xl hover:shadow-violet-500/15 transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <FileText size={24} className="animate-icon-float transition-colors duration-300" />
                </div>
                Invoice Details Report
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Detailed line-by-line breakdown of all generated invoices.</p>
            </div>
            <div className="flex gap-2">
              <button onClick={handleExport} className="btn-secondary flex items-center gap-2 text-sm px-4 py-2.5 rounded-xl border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-500 hover:-translate-y-0.5 active:scale-95 transition-all duration-200">
                <Download size={16} /> Export Record
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Search + Table Card */}
      <div className="animate-fade-in-up anim-delay-100">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md hover:shadow-xl hover:shadow-violet-500/15 transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-violet-100/80 dark:border-dark-800">
              <div className="relative w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by Invoice, PO, or Description..."
                  className="input-field pl-10 w-full border-[1.5px] border-violet-300/90 dark:border-violet-500/30 focus:border-violet-500"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
              <table className="w-full text-left border-collapse min-w-[1500px]">
                <thead>
                  <tr className="border-b border-violet-200/80 dark:border-violet-500/20">
                    <Th label="Invoice Number" sortKey="invoiceNumber" />
                    <Th label="Invoice Date" sortKey="invoiceDate" />
                    <Th label="Due Date" sortKey="dueDate" />
                    <Th label="PO Number" sortKey="poNumber" />
                    <Th label="Description" sortKey="description" />
                    <Th label="Quantity" sortKey="quantity" />
                    <Th label="Unit Price" sortKey="unitPrice" />
                    <Th label="Subtotal" sortKey="subtotal" />
                    <Th label="Tax" sortKey="tax" />
                    <Th label="Total Amount" sortKey="totalAmount" />
                    <Th label="Payment Terms" sortKey="paymentTerms" />
                    <Th label="Bank Details" sortKey="bankDetails" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-100/80 dark:divide-dark-700/50">
                  {sortedAndFiltered.length === 0 ? (
                    <tr>
                      <td colSpan="12" className="p-10 text-center text-slate-500 dark:text-slate-400">
                        No invoice details found. Create a detailed invoice to see data here.
                      </td>
                    </tr>
                  ) : sortedAndFiltered.map((item, idx) => (
                    <tr key={item.rowId} className={`${idx % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-violet-100/60 dark:bg-violet-950/35'} hover:bg-violet-100 dark:hover:bg-violet-900/45 transition-colors group`}>
                      <td className="p-4 font-mono text-sm font-bold text-violet-700 dark:text-violet-400 whitespace-nowrap">{item.invoiceNumber}</td>
                      <td className="p-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">{item.invoiceDate}</td>
                      <td className="p-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">{item.dueDate}</td>
                      <td className="p-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">{item.poNumber}</td>
                      <td className="p-4 text-slate-700 dark:text-slate-200 max-w-[250px] truncate" title={item.description}>{item.description}</td>
                      <td className="p-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">{item.quantity}</td>
                      <td className="p-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">₹{Number(item.unitPrice).toLocaleString('en-IN')}</td>
                      <td className="p-4 font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap">₹{Number(item.subtotal).toLocaleString('en-IN')}</td>
                      <td className="p-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">₹{Number(item.tax).toLocaleString('en-IN')}</td>
                      <td className="p-4 font-bold text-violet-600 dark:text-violet-400 whitespace-nowrap">₹{Number(item.totalAmount).toLocaleString('en-IN')}</td>
                      <td className="p-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">{item.paymentTerms}</td>
                      <td className="p-4 text-slate-600 dark:text-slate-300 max-w-[200px] truncate" title={item.bankDetails}>{item.bankDetails}</td>
                    </tr>
                  ))}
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
