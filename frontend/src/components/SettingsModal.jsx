import {
  X,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  Settings,
  Sun,
  Moon,
  Bell,
  Shield,
  Database,
  Download,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import { useState } from 'react';
import { createPortal } from 'react-dom';

const DEFAULT_PREFS = {
  currency: 'INR (₹)',
  dateFormat: 'DD/MM/YYYY',
  financialYear: '2026-2027',
  defaultGstRate: '18',
  paymentReminders: true,
  gstAlerts: true,
  salaryAlerts: true,
  expenseAlerts: false,
};

export default function SettingsModal({ isOpen, onClose, isDark, setIsDark }) {
  const [activeTab, setActiveTab] = useState('general');

  // Preferences state persisted to localStorage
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

  if (!isOpen) return null;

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
    const backup = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key !== 'userRole') {
        try {
          backup[key] = JSON.parse(localStorage.getItem(key));
        } catch {
          backup[key] = localStorage.getItem(key);
        }
      }
    }
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `learnlike-accounts-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setBackupMessage('Backup downloaded successfully!');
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
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'data', label: 'Data & Backup', icon: Database },
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl p-[1.5px] rounded-2xl animated-violet-border shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-animated-bg rounded-[14.5px] overflow-hidden flex flex-col max-h-[88vh]">
          {/* Header */}
          <div className="px-6 py-4 border-b border-violet-200/60 dark:border-violet-500/20 flex justify-between items-center">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30 flex items-center justify-center shrink-0">
                <Settings size={20} className="animate-icon-float" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white leading-tight">Settings & Preferences</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Manage appearance, alerts, security, and system data</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body: Sidebar Tabs + Content */}
          <div className="flex flex-col sm:flex-row flex-1 overflow-hidden">
            {/* Tabs Navigation */}
            <div className="sm:w-48 border-b sm:border-b-0 sm:border-r border-slate-100 dark:border-slate-800/80 p-3 flex sm:flex-col gap-1.5 overflow-x-auto bg-slate-50/50 dark:bg-[#0f1422]/60 shrink-0">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                      active
                        ? 'bg-violet-600 text-white shadow-md shadow-violet-500/25'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-violet-50 dark:hover:bg-slate-800/70 hover:text-violet-700 dark:hover:text-violet-300'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              {prefsSaved && (
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200/70 dark:border-emerald-500/20 px-3.5 py-2 rounded-xl text-xs font-semibold animate-fade-in">
                  <CheckCircle size={15} /> Preferences saved automatically
                </div>
              )}

              {/* GENERAL & APPEARANCE */}
              {activeTab === 'general' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                      Appearance
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setIsDark(false)}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border-[1.5px] text-left transition-all duration-200 ${
                          !isDark
                            ? 'border-violet-500 bg-violet-50/70 dark:bg-violet-900/25 text-violet-700 dark:text-violet-300 shadow-sm'
                            : 'border-slate-200 dark:border-slate-700/80 hover:border-violet-300 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${!isDark ? 'bg-violet-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                          <Sun size={18} />
                        </div>
                        <div>
                          <div className="text-sm font-bold">Light Mode</div>
                          <div className="text-[11px] opacity-75">Clean pearl & violet</div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsDark(true)}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border-[1.5px] text-left transition-all duration-200 ${
                          isDark
                            ? 'border-violet-500 bg-violet-50/70 dark:bg-violet-900/25 text-violet-700 dark:text-violet-300 shadow-sm'
                            : 'border-slate-200 dark:border-slate-700/80 hover:border-violet-300 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${isDark ? 'bg-violet-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                          <Moon size={18} />
                        </div>
                        <div>
                          <div className="text-sm font-bold">Dark Mode</div>
                          <div className="text-[11px] opacity-75">Midnight slate theme</div>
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
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Currency</label>
                        <select
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white transition-all duration-200"
                          value={prefs.currency}
                          onChange={(e) => updatePref('currency', e.target.value)}
                        >
                          <option value="INR (₹)">INR (₹) - Indian Rupee</option>
                          <option value="USD ($)">USD ($) - US Dollar</option>
                          <option value="EUR (€)">EUR (€) - Euro</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Date Format</label>
                        <select
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white transition-all duration-200"
                          value={prefs.dateFormat}
                          onChange={(e) => updatePref('dateFormat', e.target.value)}
                        >
                          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Financial Year</label>
                        <select
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white transition-all duration-200"
                          value={prefs.financialYear}
                          onChange={(e) => updatePref('financialYear', e.target.value)}
                        >
                          <option value="2025-2026">FY 2025-2026</option>
                          <option value="2026-2027">FY 2026-2027</option>
                          <option value="2027-2028">FY 2027-2028</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Default GST Rate (%)</label>
                        <select
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white transition-all duration-200"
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
                </div>
              )}

              {/* NOTIFICATIONS */}
              {activeTab === 'notifications' && (
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Alert Preferences
                  </h3>
                  {[
                    {
                      key: 'paymentReminders',
                      title: 'Payment Reminders',
                      desc: 'Get notified when client invoices become overdue.',
                    },
                    {
                      key: 'gstAlerts',
                      title: 'GST Filing Alerts',
                      desc: 'Monthly reminders for GST return filing deadlines.',
                    },
                    {
                      key: 'salaryAlerts',
                      title: 'Payroll & Salary Alerts',
                      desc: 'Reminders before monthly trainer and employee payroll.',
                    },
                    {
                      key: 'expenseAlerts',
                      title: 'Expense & Claim Updates',
                      desc: 'Alert when new operational expenses or claims are added.',
                    },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30"
                    >
                      <div>
                        <div className="text-sm font-bold text-slate-800 dark:text-white">{item.title}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => updatePref(item.key, !prefs[item.key])}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ${
                          prefs[item.key] ? 'bg-violet-600' : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                      >
                        <span
                          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 mt-0.5 ${
                            prefs[item.key] ? 'translate-x-5' : 'translate-x-0.5'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* SECURITY */}
              {activeTab === 'security' && (
                <div>
                  <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Lock size={12} /> Change Password
                  </h3>
                  <div className="space-y-3.5">
                    <div className="relative">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Current Password</label>
                      <input
                        type={showCurrent ? 'text' : 'password'}
                        placeholder="Enter current password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full pl-3.5 pr-10 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white transition-all duration-200"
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
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">New Password</label>
                      <input
                        type={showNew ? 'text' : 'password'}
                        placeholder="At least 6 characters"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full pl-3.5 pr-10 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white transition-all duration-200"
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
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">Confirm New Password</label>
                      <input
                        type={showConfirm ? 'text' : 'password'}
                        placeholder="Re-enter new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full pl-3.5 pr-10 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-800 dark:text-white transition-all duration-200"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        className="absolute right-3 bottom-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>

                    {pwError && (
                      <p className="text-sm text-red-500 font-medium">{pwError}</p>
                    )}

                    {pwSuccess && (
                      <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-2 rounded-xl text-sm font-medium">
                        <CheckCircle size={16} /> Password changed successfully!
                      </div>
                    )}

                    <button
                      onClick={handleChangePassword}
                      className="btn-primary w-full py-2.5 rounded-xl mt-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/30 active:scale-[0.98] transition-all duration-200"
                    >
                      Update Password
                    </button>
                  </div>
                </div>
              )}

              {/* DATA & BACKUP */}
              {activeTab === 'data' && (
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Data Management
                  </h3>

                  {backupMessage && (
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200/70 dark:border-emerald-500/20 px-3.5 py-2.5 rounded-xl text-xs font-semibold animate-fade-in">
                      <CheckCircle size={15} /> {backupMessage}
                    </div>
                  )}

                  <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-slate-800 dark:text-white">Export System Backup</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Download all invoices, payments, expenses, GST, and profile records as JSON.
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleExportBackup}
                      className="btn-primary flex items-center justify-center gap-2 text-sm px-4 py-2.5 rounded-xl shrink-0"
                    >
                      <Download size={16} /> Export JSON
                    </button>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-slate-800 dark:text-white">Reset Preferences</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Restore currency, GST rate, and alert toggles to factory defaults.
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetPrefs}
                      className="btn-secondary flex items-center justify-center gap-2 text-sm px-4 py-2.5 rounded-xl shrink-0"
                    >
                      <RotateCcw size={16} /> Reset Defaults
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
