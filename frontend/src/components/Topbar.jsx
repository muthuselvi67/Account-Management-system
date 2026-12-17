<<<<<<< HEAD
import {
  Menu,
  ArrowLeft,
  Search,
  Sun,
  Moon,
  LogOut,
  User,
  Settings,
  Lock,
  X,
  Loader2,
  Upload
} from 'lucide-react';

=======
import { Menu, ArrowLeft, Sun, Moon, LogOut, User, Settings, Lock, X, Loader2, Upload } from 'lucide-react';
>>>>>>> 5db2cfd (Update project)
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Topbar({
  toggleSidebar,
  openSettings,
  isDark,
  toggleTheme
}) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
<<<<<<< HEAD
  const [searchQuery, setSearchQuery] = useState('');

=======
>>>>>>> 5db2cfd (Update project)
  const [profileData, setProfileData] = useState({
    email: '',
    employeeId: '',
    department: '',
    position: '',
    avatar: ''
  });

  const [editingData, setEditingData] = useState(profileData);
  const [isFetchingProfile, setIsFetchingProfile] = useState(false);

  // ==============================
  // API URL
  // ==============================
  const PROFILE_API =
    'http://localhost/account-management-system/backend/api/users/profile.php';

  // ==============================
  // Avatar Upload
  // ==============================
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setEditingData((prev) => ({
          ...prev,
          avatar: reader.result
        }));
      };

      reader.readAsDataURL(file);
    }
  };

  // ==============================
  // Get Profile
  // ==============================
  useEffect(() => {
    if (!showProfileModal) return;

    setIsFetchingProfile(true);

    fetch(PROFILE_API)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error: ${res.status}`);
        }

        return res.json();
      })
      .then((data) => {
        if (!data.message) {
          setProfileData({
            email: data.email || '',
            employeeId: data.employeeId || '',
            department: data.department || '',
            position: data.position || '',
            avatar: data.avatar || ''
          });

          setEditingData({
            email: data.email || '',
            employeeId: data.employeeId || '',
            department: data.department || '',
            position: data.position || '',
            avatar: data.avatar || ''
          });
        } else {
          console.error(data.message);
        }
      })
      .catch((error) => {
        console.error('Profile fetch error:', error);
      })
      .finally(() => {
        setIsFetchingProfile(false);
      });
  }, [showProfileModal]);

  const navigate = useNavigate();
  const location = useLocation();

  // ==============================
  // Page Information
  // ==============================
  const getPageInfo = () => {
    switch (location.pathname) {
      case '/':
        return {
          title: 'Overview Dashboard',
          subtitle: 'Welcome back to your dashboard'
        };

      case '/students':
        return {
          title: 'Students',
          subtitle: 'Manage student records and details'
        };

      case '/employees':
        return {
          title: 'Employee Management',
          subtitle: 'Manage employee records, roles, and salary details'
        };

      case '/projects':
        return {
          title: 'Projects Dashboard',
          subtitle:
            'Manage final year, mini projects, and client developments'
        };

      case '/calendar':
        return {
          title: 'Holiday Calendar',
          subtitle: 'View upcoming holidays and events'
        };

      case '/payments':
        return {
          title: 'Payments',
          subtitle: 'Track and manage incoming payments'
        };

      case '/expenses':
        return {
          title: 'Expenses',
          subtitle: 'Monitor and record company expenses'
        };

      case '/salaries':
        return {
          title: 'Salaries',
          subtitle: 'Manage employee payroll and salaries'
        };

      case '/invoices':
        return {
          title: 'Invoices',
          subtitle: 'Generate and manage client invoices'
        };

      case '/create-invoice':
        return {
          title: 'Create Invoice',
          subtitle: 'Generate and send a new invoice to a client'
        };

      case '/invoice-history':
        return {
          title: 'Invoice History',
          subtitle: 'View and manage previously generated invoices'
        };

      case '/reports':
        return {
          title: 'Reports',
          subtitle: 'View financial and operational reports'
        };

      case '/users':
        return {
          title: 'Users',
          subtitle: 'Manage system users and access permissions'
        };

      case '/hr/registration':
        return {
          title: 'Employee Registration',
          subtitle: 'Register and onboard new employees'
        };

      case '/hr/attendance':
        return {
          title: 'Attendance Management',
          subtitle: 'Track employee attendance and working hours'
        };

      case '/hr/leaves':
        return {
          title: 'Leave Management',
          subtitle: 'Review and approve employee leave requests'
        };

      case '/hr/recruitment':
        return {
          title: 'Recruitment',
          subtitle: 'Manage job postings and candidates'
        };

      case '/hr/documents':
        return {
          title: 'Employee Documents',
          subtitle: 'Securely store and manage employee records'
        };

      case '/hr/performance':
        return {
          title: 'Performance Reviews',
          subtitle: 'Evaluate and track employee performance'
        };

      case '/vendor-pos':
        return {
          title: 'Vendor POs',
          subtitle: 'Track and manage purchase orders issued to vendors'
        };

      default: {
        const path = location.pathname.split('/').pop();

        if (path) {
          const title = path
            .split('-')
            .map(
              (word) =>
                word.charAt(0).toUpperCase() + word.slice(1)
            )
            .join(' ');

          return {
            title: title || 'Dashboard',
            subtitle: 'Overview of records and management'
          };
        }

        return {
          title: 'Dashboard',
          subtitle: 'Overview of records and management'
        };
      }
    }
  };

  const { title, subtitle } = getPageInfo();

  // ==============================
  // User Role
  // ==============================
  const userRole = localStorage.getItem('userRole') || 'Admin';

  // ==============================
  // Close Profile Dropdown
  // ==============================
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.profile-dropdown-container')) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // ==============================
  // Save Profile
  // ==============================
  const handleSaveProfile = () => {
    setIsSavingProfile(true);

    fetch(PROFILE_API, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(editingData)
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error: ${res.status}`);
        }

        return res.json();
      })
      .then((data) => {
        if (data.message === 'Profile updated successfully.') {
          setProfileData(editingData);
          setEditingData(editingData);
          setIsEditingProfile(false);
        } else {
          console.error('Profile update failed:', data);
          alert(data.message || 'Unable to update profile.');
        }
      })
      .catch((error) => {
        console.error('Profile update error:', error);
        alert('Unable to update profile.');
      })
      .finally(() => {
        setIsSavingProfile(false);
      });
  };

  // ==============================
  // Logout
  // ==============================
  const handleLogout = () => {
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <>
<<<<<<< HEAD
      {/* ============================== */}
      {/* TOPBAR */}
      {/* ============================== */}

      <header className="h-20 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-slate-200 dark:border-dark-700 px-6 flex items-center justify-between sticky top-0 z-30">

        {/* Left */}
=======
      <header className="h-20 bg-white/90 dark:bg-[#0d121f]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 px-6 flex items-center justify-between sticky top-0 z-30">
>>>>>>> 5db2cfd (Update project)
        <div className="flex items-center gap-2 sm:gap-4">

          {/* Back */}
          <button
            onClick={() => navigate(-1)}
            className="group/back p-2.5 text-slate-500 hover:text-violet-600 hover:bg-violet-100/80 dark:text-slate-400 dark:hover:text-violet-300 dark:hover:bg-violet-900/30 hover:scale-105 active:scale-90 rounded-xl transition-all duration-200"
            title="Go Back"
          >
            <ArrowLeft size={22} className="transition-transform duration-200 group-hover/back:-translate-x-1" />
          </button>

          {/* Sidebar */}
          <button
            onClick={toggleSidebar}
            className="sm:hidden p-2.5 text-slate-500 hover:text-violet-600 hover:bg-violet-100/80 dark:hover:bg-violet-900/30 hover:scale-105 active:scale-90 rounded-xl transition-all duration-200"
            title="Toggle Sidebar"
          >
            <Menu size={22} />
          </button>

          {/* Page Title */}
          <div className="hidden sm:block">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white leading-tight">
              {title}
            </h2>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          </div>
        </div>

<<<<<<< HEAD
        {/* ============================== */}
        {/* SEARCH */}
        {/* ============================== */}

        <div className="hidden md:flex flex-1 max-w-md mx-6 relative">

          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search size={17} />
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search anything..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-xl text-sm text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
          />

          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* ============================== */}
        {/* RIGHT SIDE */}
        {/* ============================== */}

        <div className="flex items-center gap-4">

          {/* Theme */}
          <button
=======
        <div className="flex items-center gap-3">
          <button 
>>>>>>> 5db2cfd (Update project)
            onClick={toggleTheme}
            className="group/theme p-2.5 text-slate-500 hover:text-violet-600 hover:bg-violet-100/80 dark:text-amber-400 dark:hover:bg-amber-500/15 hover:scale-110 active:scale-90 rounded-xl transition-all duration-300"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? (
              <Sun size={20} className="transition-transform duration-500 group-hover/theme:rotate-90" />
            ) : (
              <Moon size={20} className="transition-transform duration-300 group-hover/theme:-rotate-12" />
            )}
          </button>

<<<<<<< HEAD
          <div className="flex items-center pl-4 border-l border-slate-200 dark:border-dark-700">

=======
          <div className="flex items-center pl-4 border-l border-slate-200 dark:border-slate-800">
>>>>>>> 5db2cfd (Update project)
            <div className="relative profile-dropdown-container flex items-center">

              {/* Profile Button */}
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="group/profile flex items-center gap-3 px-2.5 py-1.5 rounded-xl hover:bg-violet-50 dark:hover:bg-violet-900/25 active:scale-95 transition-all duration-200 focus:outline-none"
              >
<<<<<<< HEAD
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center text-slate-500 flex-shrink-0 overflow-hidden">

=======
                <div className="w-10 h-10 rounded-full bg-violet-100/80 dark:bg-slate-800 text-violet-600 dark:text-violet-400 group-hover/profile:bg-violet-600 group-hover/profile:text-white group-hover/profile:scale-105 group-hover/profile:shadow-md group-hover/profile:shadow-violet-500/30 flex items-center justify-center flex-shrink-0 overflow-hidden transition-all duration-300">
>>>>>>> 5db2cfd (Update project)
                  {profileData.avatar ? (
                    <img
                      src={profileData.avatar}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User size={20} className="transition-transform duration-300 group-hover/profile:scale-110" />
                  )}

                </div>

                <div className="hidden md:block text-left">
                  <p className="text-sm font-bold text-slate-800 dark:text-white group-hover/profile:text-violet-700 dark:group-hover/profile:text-violet-300 leading-tight uppercase transition-colors">
                    Admin
                  </p>
                </div>
              </button>

              {/* ============================== */}
              {/* PROFILE DROPDOWN */}
              {/* ============================== */}

              {isProfileOpen && (
<<<<<<< HEAD
                <div className="absolute right-0 top-full mt-3 w-64 bg-white dark:bg-zinc-950 rounded-2xl shadow-xl border border-slate-100 dark:border-dark-700 overflow-hidden animate-fade-in z-50">

                  <div className="p-5 flex items-center gap-3 border-b border-slate-100 dark:border-dark-800">

                    <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center text-slate-500 flex-shrink-0 overflow-hidden">

=======
                <div className="absolute right-0 top-full mt-3 w-64 bg-white dark:bg-[#131826] rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/50 border border-violet-100 dark:border-slate-800 overflow-hidden animate-scale-in z-50">
                  <div className="p-5 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="w-12 h-12 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center text-violet-600 dark:text-violet-400 flex-shrink-0 overflow-hidden">
>>>>>>> 5db2cfd (Update project)
                      {profileData.avatar ? (
                        <img
                          src={profileData.avatar}
                          alt="Avatar"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User size={24} />
                      )}

                    </div>

                    <div>
                      <p className="text-sm font-bold text-slate-800 dark:text-white uppercase leading-tight">
                        Admin
                      </p>
                    </div>

                  </div>

                  <div className="p-2 space-y-1">

                    {/* My Profile */}
                    <button
                      onClick={() => {
                        setShowProfileModal(true);
                        setIsEditingProfile(false);
                        setIsProfileOpen(false);
                        setEditingData(profileData);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:translate-x-1 rounded-xl transition-all duration-200"
                    >
                      <User size={18} className="text-violet-500" />
                      <span>My Profile</span>
                    </button>

                    {/* Settings */}
                    <button
<<<<<<< HEAD
                      onClick={() => {
                        openSettings();
                        setIsProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-dark-800 rounded-xl transition-colors"
=======
                      onClick={() => { openSettings(); setIsProfileOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:translate-x-1 rounded-xl transition-all duration-200"
>>>>>>> 5db2cfd (Update project)
                    >
                      <Settings size={18} className="text-violet-500" />
                      <span>Settings</span>
                    </button>

                    {/* Change Password */}
                    <button
<<<<<<< HEAD
                      onClick={() => {
                        openSettings();
                        setIsProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-dark-800 rounded-xl transition-colors"
=======
                      onClick={() => { openSettings(); setIsProfileOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:translate-x-1 rounded-xl transition-all duration-200"
>>>>>>> 5db2cfd (Update project)
                    >
                      <Lock size={18} className="text-violet-500" />
                      <span>Change Password</span>
                    </button>

                  </div>

<<<<<<< HEAD
                  {/* Logout */}
                  <div className="p-2 border-t border-slate-100 dark:border-dark-800">

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors"
=======
                  <div className="p-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => {
                        localStorage.removeItem('userRole');
                        navigate('/login');
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-500 hover:text-white hover:translate-x-1 rounded-xl transition-all duration-200"
>>>>>>> 5db2cfd (Update project)
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </button>

                  </div>

                </div>
              )}

            </div>

            {/* Sign Out */}
            <button
<<<<<<< HEAD
              onClick={handleLogout}
              className="ml-4 p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors"
=======
              onClick={() => {
                localStorage.removeItem('userRole');
                navigate('/login');
              }}
              className="group/logout ml-3 p-2.5 text-red-500 bg-red-50/70 dark:bg-red-500/10 hover:bg-red-500 hover:text-white hover:scale-110 hover:shadow-md hover:shadow-red-500/25 active:scale-90 rounded-xl transition-all duration-200"
>>>>>>> 5db2cfd (Update project)
              title="Sign out"
            >
              <LogOut size={20} className="transition-transform duration-200 group-hover/logout:translate-x-0.5" />
            </button>

          </div>
        </div>
      </header>

      {/* ============================== */}
      {/* PROFILE MODAL */}
      {/* ============================== */}

      {showProfileModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300">

          <div className="bg-white dark:bg-zinc-950 rounded-[2rem] shadow-2xl w-full max-w-xl overflow-hidden flex flex-col border border-white/20 dark:border-white/5 transform transition-all animate-in zoom-in-95 duration-300">

            {/* Header */}
            <div className="relative h-32 bg-gradient-to-r from-violet-500 to-fuchsia-500">

              <button
                onClick={() => setShowProfileModal(false)}
                className="absolute top-4 right-4 p-2 bg-black/10 hover:bg-black/20 text-white rounded-full transition-colors"
              >
                <X size={20} />
              </button>

            </div>

            <div className="px-8 pb-8 pt-0 flex flex-col items-center relative">

              {/* Avatar */}
              <div className="relative -mt-16 mb-4 group">

                <div className="w-32 h-32 rounded-full shadow-xl bg-white dark:bg-zinc-900 border-4 border-white dark:border-zinc-950 flex items-center justify-center text-violet-500 overflow-hidden relative">

                  {(isEditingProfile
                    ? editingData.avatar
                    : profileData.avatar) ? (

                    <img
                      src={
                        isEditingProfile
                          ? editingData.avatar
                          : profileData.avatar
                      }
                      alt="Profile Avatar"
                      className={`w-full h-full object-cover transition-all ${
                        isEditingProfile
                          ? 'group-hover:brightness-75'
                          : ''
                      }`}
                    />

                  ) : (

                    <User
                      size={64}
                      className={`opacity-80 transition-all ${
                        isEditingProfile
                          ? 'group-hover:opacity-40'
                          : ''
                      }`}
                    />

                  )}

                  {/* Upload */}
                  {isEditingProfile && (
                    <label className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-white opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">

                      <Upload size={24} className="mb-1" />

                      <span className="text-[10px] font-bold uppercase tracking-wider">
                        Upload
                      </span>

                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleAvatarChange}
                      />

                    </label>
                  )}

                </div>
              </div>

              {/* Name */}
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white uppercase tracking-wide">
                Admin
              </h3>

              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 mb-8">
                {profileData.position || 'Chief Executive Officer'}
              </p>

              {/* Loading */}
              {isFetchingProfile ? (

                <div className="flex flex-col items-center justify-center py-8">

                  <Loader2
                    size={32}
                    className="animate-spin text-violet-500 mb-4"
                  />

                  <p className="text-sm text-slate-500">
                    Loading profile...
                  </p>

                </div>

              ) : (

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">

                  {/* Email */}
                  <div className="group bg-slate-50 hover:bg-slate-100 dark:bg-zinc-900/50 dark:hover:bg-zinc-900 p-5 rounded-2xl border border-slate-100 dark:border-white/5 transition-colors">

                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <User size={12} />
                      Email Address
                    </p>

                    {isEditingProfile ? (

                      <input
                        type="email"
                        value={editingData.email}
                        onChange={(e) =>
                          setEditingData({
                            ...editingData,
                            email: e.target.value
                          })
                        }
                        className="w-full bg-white dark:bg-zinc-950 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-shadow"
                      />

                    ) : (

                      <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">
                        {profileData.email}
                      </p>

                    )}

                  </div>

                  {/* Employee ID */}
                  <div className="group bg-slate-50 hover:bg-slate-100 dark:bg-zinc-900/50 dark:hover:bg-zinc-900 p-5 rounded-2xl border border-slate-100 dark:border-white/5 transition-colors">

                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Settings size={12} />
                      Employee ID
                    </p>

                    {isEditingProfile ? (

                      <input
                        type="text"
                        value={editingData.employeeId}
                        onChange={(e) =>
                          setEditingData({
                            ...editingData,
                            employeeId: e.target.value
                          })
                        }
                        className="w-full bg-white dark:bg-zinc-950 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-shadow"
                      />

                    ) : (

                      <p className="text-sm font-semibold text-slate-800 dark:text-white">
                        {profileData.employeeId}
                      </p>

                    )}

                  </div>

                  {/* Department */}
                  <div className="group bg-slate-50 hover:bg-slate-100 dark:bg-zinc-900/50 dark:hover:bg-zinc-900 p-5 rounded-2xl border border-slate-100 dark:border-white/5 transition-colors">

                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Lock size={12} />
                      Department
                    </p>

                    {isEditingProfile ? (

                      <input
                        type="text"
                        value={editingData.department}
                        onChange={(e) =>
                          setEditingData({
                            ...editingData,
                            department: e.target.value
                          })
                        }
                        className="w-full bg-white dark:bg-zinc-950 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-shadow"
                      />

                    ) : (

                      <p className="text-sm font-semibold text-slate-800 dark:text-white">
                        {profileData.department}
                      </p>

                    )}

                  </div>

                  {/* Position */}
                  <div className="group bg-slate-50 hover:bg-slate-100 dark:bg-zinc-900/50 dark:hover:bg-zinc-900 p-5 rounded-2xl border border-slate-100 dark:border-white/5 transition-colors">

                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Upload size={12} />
                      Position
                    </p>

                    {isEditingProfile ? (

                      <input
                        type="text"
                        value={editingData.position}
                        onChange={(e) =>
                          setEditingData({
                            ...editingData,
                            position: e.target.value
                          })
                        }
                        className="w-full bg-white dark:bg-zinc-950 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-shadow"
                      />

                    ) : (

                      <p className="text-sm font-semibold text-slate-800 dark:text-white">
                        {profileData.position}
                      </p>

                    )}

                  </div>

                </div>
              )}

            </div>

            {/* Footer */}
            <div className="px-8 py-5 bg-slate-50/80 dark:bg-zinc-900/80 backdrop-blur-sm border-t border-slate-100 dark:border-white/5 flex justify-end gap-3 rounded-b-[2rem]">

              {isEditingProfile ? (

                <>
                  {/* Cancel */}
                  <button
                    onClick={() => {
                      setIsEditingProfile(false);
                      setEditingData(profileData);
                    }}
                    disabled={isSavingProfile}
                    className="px-6 py-2.5 rounded-xl font-semibold transition-colors text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-zinc-800"
                  >
                    Cancel
                  </button>

                  {/* Save */}
                  <button
                    onClick={handleSaveProfile}
                    disabled={isSavingProfile}
                    className="flex items-center gap-2 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white px-8 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:-translate-y-0.5 active:translate-y-0"
                  >

                    {isSavingProfile ? (

                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Saving...</span>
                      </>

                    ) : (

                      <span>Save Changes</span>

                    )}

                  </button>
                </>

              ) : (

                <button
                  onClick={() => {
                    setEditingData(profileData);
                    setIsEditingProfile(true);
                  }}
                  className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 px-8 py-2.5 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                >
                  Edit Profile
                </button>

              )}

            </div>

          </div>
        </div>
      )}
    </>
  );
}