import React, { useState } from 'react';
import ViewModal from '../components/ViewModal';
import { Building2, Save, MapPin, Mail, Phone, Hash, CheckCircle2 } from 'lucide-react';

export default function CompanyProfile() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('learnlike_company_profile');
    if (saved) return JSON.parse(saved);
    return {
      name: '',
      registration: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zip: ''
    };
  });
  const [toast, setToast] = useState({ show: false, message: '' });
  const [viewingRecord, setViewingRecord] = useState(null);

  const showNotification = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 2000);
  };

  const handleSave = () => {
    localStorage.setItem('learnlike_company_profile', JSON.stringify(profile));
    showNotification("Company Profile saved successfully!");
  };

  return (
    <div className="flex-1 space-y-6 animate-fade-in pb-8 relative">
      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed top-6 right-6 z-50 animate-fade-in">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-900/30 dark:border-emerald-800 dark:text-emerald-300">
            <CheckCircle2 size={20} />
            <span className="font-medium">{toast.message}</span>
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
                  <Building2 size={24} className="animate-icon-float transition-colors duration-300" />
                </div>
                Company Profile
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage official company details used across the system.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="animate-fade-in-up anim-delay-100">
          <div className="group p-[1.5px] rounded-2xl animated-violet-border shadow-sm hover:shadow-lg hover:shadow-violet-500/15 transition-all duration-300 h-full">
            <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden h-full">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-dark-800 bg-violet-50/40 dark:bg-violet-950/20 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 transition-all duration-300">
                  <Building2 size={18} className="animate-icon-float transition-colors duration-300" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-800 dark:text-white leading-tight">General Information</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Company identity, tax registration, and contact details</p>
                </div>
              </div>
              <div className="p-6 space-y-5">
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Company Name</label>
                <div className="relative">
                  <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Enter company name..."
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Registration / Tax ID</label>
                <div className="relative">
                  <Hash size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" placeholder="e.g. 22AAAAA0000A1Z5" className="w-full pl-10 pr-4 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all" value={profile.registration} onChange={(e) => setProfile({ ...profile, registration: e.target.value })} />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="email" placeholder="contact@company.com" className="w-full pl-10 pr-4 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Phone Number</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" placeholder="+91 98765 43210" className="w-full pl-10 pr-4 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-violet-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>

        <div className="animate-fade-in-up anim-delay-200">
          <div className="group p-[1.5px] rounded-2xl animated-blue-border shadow-sm hover:shadow-lg hover:shadow-blue-500/15 transition-all duration-300 h-full">
            <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden h-full">
              <div className="px-6 py-4 border-b border-slate-100 dark:border-dark-800 bg-blue-50/40 dark:bg-blue-950/20 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-all duration-300">
                  <MapPin size={18} className="animate-icon-float transition-colors duration-300" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-800 dark:text-white leading-tight">Address Details</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Registered office location and postal code</p>
                </div>
              </div>
              <div className="p-6 space-y-5">
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Street Address</label>
                <input type="text" placeholder="Enter street address..." className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-blue-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all" value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">City</label>
                  <input type="text" placeholder="e.g. Chennai" className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-blue-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all" value={profile.city} onChange={(e) => setProfile({ ...profile, city: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">State / Province</label>
                  <input type="text" placeholder="e.g. Tamil Nadu" className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-blue-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all" value={profile.state} onChange={(e) => setProfile({ ...profile, state: e.target.value })} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">ZIP / Postal Code</label>
                <input type="text" placeholder="e.g. 600001" className="w-full px-3.5 py-2.5 bg-slate-50/60 dark:bg-dark-800/80 border border-slate-200/90 dark:border-dark-700 hover:border-blue-300 focus:bg-white dark:focus:bg-zinc-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 transition-all" value={profile.zip} onChange={(e) => setProfile({ ...profile, zip: e.target.value })} />
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Save Action */}
      <div className="flex justify-end pt-2 animate-fade-in-up anim-delay-200">
        <button
          onClick={handleSave}
          className="btn-primary px-8 py-3 rounded-xl text-base font-semibold flex items-center gap-2.5 group/save hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/35 active:translate-y-0 active:scale-95 transition-all duration-300 shadow-lg shadow-violet-500/25"
        >
          <Save size={18} className="transition-transform duration-200 group-hover/save:scale-110" />
          <span>Save Changes</span>
        </button>
      </div>
      {viewingRecord && <ViewModal record={viewingRecord} onClose={() => setViewingRecord(null)} />}
</div>
  );
}
