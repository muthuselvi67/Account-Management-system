import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Settings as SettingsIcon,
  Sliders,
  Bell,
  Shield,
  Database,
  Sun,
  Moon,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  Download,
  RotateCcw,
} from 'lucide-react';

const DEFAULT_PREFS = {
  currency: 'INR (₹)',
  dateFormat: 'DD/MM/YYYY',
  financialYear: '2026-2027',
  defaultGstRate: '18',
  invoicePrefix: 'INV-',
  paymentTerms: 'Net 15',
  timezone: 'Asia/Kolkata (IST)',
  numberFormat: 'en-IN',
  paymentReminders: true,
  gstAlerts: true,
  salaryAlerts: true,
  expenseAlerts: false,
};

export default function Settings() {
  const outletContext = useOutletContext() || {};
  const { isDark = false, setIsDark = () => {} } = outletContext;
  const [activeTab, setActiveTab] = useState('general');

  const [prefs, setPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem('learnlike_settings_prefs');
      return saved ? { ...DEFAULT_PREFS, ...JSON.parse(saved) } : DEFAULT_PREFS;
    } catch {
      return DEFAULT_PREFS;
    }
  });
  const [prefsSaved, setPrefsSaved] = useState(false);

  // Security / Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pwSuccess, setPwSuccess] = useState(false);
  const [pwError, setPwError] = useState('');

  // Backup state
  const [backupMessage, setBackupMessage] = useState('');

  const updatePref = (key, value) => {
    const updated = { ...prefs, [key]: value };
    setPrefs(updated);
    localStorage.setItem('learnlike_settings_prefs', JSON.stringify(updated));
    setPrefsSaved(true);
    setTimeout(() => setPrefsSaved(false), 2000);
  };

  const handleResetPrefs = () => {
    setPrefs(DEFAULT_PREFS);
    localStorage.setItem('learnlike_settings_prefs', JSON.stringify(DEFAULT_PREFS));
    setBackupMessage('Preferences reset to defaults.');
    setTimeout(() => setBackupMessage(''), 2500);
  };

  const handleExportBackup = () => {
    const escapeCsv = (val) => {
      const str = val == null ? '' : String(val);
      return `"${str.replace(/"/g, '""')}"`;
    };

    const lines = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || key === 'userRole') continue;
      let parsed;
      try {
        parsed = JSON.parse(localStorage.getItem(key));
      } catch {
        parsed = localStorage.getItem(key);
      }

      lines.push(escapeCsv(`=== ${key} ===`));
      if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === 'object') {
        const headers = Array.from(new Set(parsed.flatMap((row) => Object.keys(row || {}))));
        lines.push(headers.map(escapeCsv).join(','));
        parsed.forEach((row) => {
          lines.push(headers.map((h) => escapeCsv(row?.[h])).join(','));
        });
      } else if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        lines.push('Key,Value');
        Object.entries(parsed).forEach(([k, v]) => {
          lines.push(`${escapeCsv(k)},${escapeCsv(typeof v === 'object' ? JSON.stringify(v) : v)}`);
        });
      } else {
        lines.push(escapeCsv(Array.isArray(parsed) ? parsed.join('; ') : parsed));
      }
      lines.push('');
    }

    const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `learnlike-accounts-backup-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setBackupMessage('Backup downloaded as CSV successfully!');
    setTimeout(() => setBackupMessage(''), 3000);
  };

  const handleChangePassword = () => {
    setPwError('');
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPwError('Please fill in all password fields.');
      return;
    }
    if (newPassword.length < 6) {
      setPwError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('New passwords do not match.');
      return;
    }
    setPwSuccess(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setPwSuccess(false), 3000);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Sliders },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  const inputClass =
    'w-full px-3.5 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white transition-all duration-200';

  return (
    <div className="flex-1 flex flex-col space-y-6 animate-fade-in">
      {/* Header Card */}
      <div className="animate-fade-in-up">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-xl hover:shadow-violet-500/15 hover:-translate-y-0.5 transition-all duration-300 group">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <SettingsIcon size={24} className="animate-icon-float transition-colors duration-300" />
                </div>
                Settings & Preferences
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                Manage appearance, accounting defaults, and security.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportBackup}
              className="btn-primary flex items-center gap-2 group/btn active:scale-95 shadow-violet-500/25 shrink-0"
            >
              <Download size={16} className="transition-transform duration-200 group-hover/btn:-translate-y-0.5" />
              Export Backup
            </button>
          </div>
        </div>
      </div>

      {/* Main Settings Card */}
      <div className="flex-1 flex flex-col animate-fade-in-up anim-delay-100">
        <div className="flex-1 flex flex-col p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-lg transition-all duration-300">
          <div className="flex-1 rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden flex flex-col">
            {/* Horizontal Tabs Navigation */}
            <div className="border-b border-violet-100/80 dark:border-dark-800 p-3 grid grid-cols-2 gap-2 bg-violet-50/40 dark:bg-zinc-950/40 shrink-0">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                      active
                        ? 'bg-violet-600 text-white shadow-md shadow-violet-500/25'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-violet-100/70 dark:hover:bg-violet-500/15 hover:text-violet-700 dark:hover:text-violet-300'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="flex-1 p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
              {prefsSaved && (
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200/70 dark:border-emerald-500/20 px-4 py-2.5 rounded-xl text-xs font-semibold animate-fade-in">
                  <CheckCircle size={15} /> Preferences saved automatically
                </div>
              )}

              {backupMessage && (
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200/70 dark:border-emerald-500/20 px-4 py-2.5 rounded-xl text-xs font-semibold animate-fade-in">
                  <CheckCircle size={15} /> {backupMessage}
                </div>
              )}

              {/* GENERAL & APPEARANCE */}
              {activeTab === 'general' && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                      Appearance
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setIsDark(false)}
                        className={`flex items-center gap-3.5 p-4 rounded-xl border-[1.5px] text-left transition-all duration-200 ${
                          !isDark
                            ? 'border-violet-500 bg-violet-50/70 dark:bg-violet-900/25 text-violet-700 dark:text-violet-300 shadow-sm'
                            : 'border-slate-200 dark:border-slate-700/80 hover:border-violet-300 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <div className={`p-2.5 rounded-lg ${!isDark ? 'bg-violet-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                          <Sun size={18} />
                        </div>
                        <div>
                          <div className="text-sm font-bold">Light Mode</div>
                          <div className="text-xs opacity-75">Clean pearl & violet</div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsDark(true)}
                        className={`flex items-center gap-3.5 p-4 rounded-xl border-[1.5px] text-left transition-all duration-200 ${
                          isDark
                            ? 'border-violet-500 bg-violet-50/70 dark:bg-violet-900/25 text-violet-700 dark:text-violet-300 shadow-sm'
                            : 'border-slate-200 dark:border-slate-700/80 hover:border-violet-300 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <div className={`p-2.5 rounded-lg ${isDark ? 'bg-violet-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                          <Moon size={18} />
                        </div>
                        <div>
                          <div className="text-sm font-bold">Dark Mode</div>
                          <div className="text-xs opacity-75">Midnight slate theme</div>
                        </div>
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                      Accounting Defaults
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          Currency
                        </label>
                        <select
                          className={inputClass}
                          value={prefs.currency}
                          onChange={(e) => updatePref('currency', e.target.value)}
                        >
                          <option value="INR (₹)">INR (₹) - Indian Rupee</option>
                          <option value="USD ($)">USD ($) - US Dollar</option>
                          <option value="EUR (€)">EUR (€) - Euro</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          Date Format
                        </label>
                        <select
                          className={inputClass}
                          value={prefs.dateFormat}
                          onChange={(e) => updatePref('dateFormat', e.target.value)}
                        >
                          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          Financial Year
                        </label>
                        <select
                          className={inputClass}
                          value={prefs.financialYear}
                          onChange={(e) => updatePref('financialYear', e.target.value)}
                        >
                          <option value="2025-2026">FY 2025-2026</option>
                          <option value="2026-2027">FY 2026-2027</option>
                          <option value="2027-2028">FY 2027-2028</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          Default GST Rate (%)
                        </label>
                        <select
                          className={inputClass}
                          value={prefs.defaultGstRate}
                          onChange={(e) => updatePref('defaultGstRate', e.target.value)}
                        >
                          <option value="0">0% (Exempt)</option>
                          <option value="5">5%</option>
                          <option value="12">12%</option>
                          <option value="18">18% (Standard)</option>
                          <option value="28">28%</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                      Invoice & Regional Preferences
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          Invoice Prefix
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. INV-"
                          className={inputClass}
                          value={prefs.invoicePrefix}
                          onChange={(e) => updatePref('invoicePrefix', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          Default Payment Terms
                        </label>
                        <select
                          className={inputClass}
                          value={prefs.paymentTerms}
                          onChange={(e) => updatePref('paymentTerms', e.target.value)}
                        >
                          <option value="Due on Receipt">Due on Receipt</option>
                          <option value="Net 15">Net 15 Days</option>
                          <option value="Net 30">Net 30 Days</option>
                          <option value="Net 45">Net 45 Days</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          Timezone
                        </label>
                        <select
                          className={inputClass}
                          value={prefs.timezone}
                          onChange={(e) => updatePref('timezone', e.target.value)}
                        >
                          <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST, UTC+5:30)</option>
                          <option value="UTC">UTC (Coordinated Universal Time)</option>
                          <option value="America/New_York (EST)">America/New_York (EST)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          Number Formatting
                        </label>
                        <select
                          className={inputClass}
                          value={prefs.numberFormat}
                          onChange={(e) => updatePref('numberFormat', e.target.value)}
                        >
                          <option value="en-IN">1,00,000.00 (Indian)</option>
                          <option value="en-US">100,000.00 (International)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SECURITY */}
              {activeTab === 'security' && (
                <div className="w-full space-y-4 animate-fade-in">
                  <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-2">
                    <Lock size={12} /> Change Password
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                        Current Password
                      </label>
                      <input
                        type={showCurrent ? 'text' : 'password'}
                        placeholder="Enter current password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className={`${inputClass} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrent(!showCurrent)}
                        className="absolute right-3 bottom-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        {showCurrent ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>

                    <div className="relative">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                        New Password
                      </label>
                      <input
                        type={showNew ? 'text' : 'password'}
                        placeholder="At least 6 characters"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className={`${inputClass} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowNew(!showNew)}
                        className="absolute right-3 bottom-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        {showNew ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>

                    <div className="relative">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                        Confirm New Password
                      </label>
                      <input
                        type={showConfirm ? 'text' : 'password'}
                        placeholder="Re-enter new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={`${inputClass} pr-10`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        className="absolute right-3 bottom-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </div>

                  {pwError && <p className="text-sm text-red-500 font-medium">{pwError}</p>}

                  {pwSuccess && (
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-2 rounded-xl text-sm font-medium">
                      <CheckCircle size={16} /> Password changed successfully!
                    </div>
                  )}

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={handleChangePassword}
                      className="btn-primary px-6 py-2.5 rounded-xl hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/30 active:scale-[0.98] transition-all duration-200"
                    >
                      Update Password
                    </button>
                  </div>
                </div>
              )}
              </div>

              <div className="pt-4 border-t border-violet-100/80 dark:border-dark-800 flex items-center text-xs text-slate-500 dark:text-slate-400">
                <span>All preference changes are saved automatically to your browser.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
