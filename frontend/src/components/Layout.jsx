import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import SettingsModal from './SettingsModal';

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 768);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const saved = sessionStorage.getItem('theme');
    return saved ? saved === 'dark' : false;
  });

  useEffect(() => {
    localStorage.removeItem('theme');
    if (isDark) {
      document.documentElement.classList.add('dark');
      sessionStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      sessionStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="relative min-h-screen animated-gradient-bg flex transition-colors duration-300 overflow-hidden">
      {/* Animated Soft Light Background Effects */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Top ambient soft-light wash */}
        <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-white/70 via-violet-100/20 to-transparent dark:from-violet-500/10 dark:via-transparent" />

        {/* Breathing Soft Light Glows */}
        <div className="absolute -top-32 left-1/4 w-[36rem] h-[36rem] rounded-full soft-light-glow" />
        <div className="absolute bottom-[-10rem] right-1/4 w-[32rem] h-[32rem] rounded-full soft-light-glow" style={{ animationDelay: '4s' }} />

        {/* Drifting Ambient Gradient Orbs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-violet-400/25 dark:bg-violet-600/20 blur-3xl animate-orb-1" />
        <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-purple-300/30 dark:bg-indigo-600/20 blur-3xl animate-orb-2" />
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-violet-300/30 dark:bg-purple-600/15 blur-3xl animate-orb-3" />
        <div className="absolute top-1/2 left-1/4 w-80 h-80 rounded-full bg-purple-200/30 dark:bg-violet-700/15 blur-3xl animate-orb-2" style={{ animationDelay: '3s' }} />

        {/* Floating Soft Light Bokeh Motes */}
        <div className="absolute bottom-[18%] left-[15%] w-6 h-6 soft-light-mote" style={{ animationDelay: '0s', animationDuration: '11s' }} />
        <div className="absolute bottom-[30%] left-[38%] w-4 h-4 soft-light-mote" style={{ animationDelay: '2.5s', animationDuration: '9s' }} />
        <div className="absolute bottom-[12%] left-[62%] w-7 h-7 soft-light-mote" style={{ animationDelay: '5s', animationDuration: '13s' }} />
        <div className="absolute bottom-[40%] left-[78%] w-5 h-5 soft-light-mote" style={{ animationDelay: '1.5s', animationDuration: '10s' }} />
        <div className="absolute bottom-[25%] left-[52%] w-5 h-5 soft-light-mote" style={{ animationDelay: '3.5s', animationDuration: '12s' }} />
        <div className="absolute bottom-[55%] left-[24%] w-4 h-4 soft-light-mote" style={{ animationDelay: '6s', animationDuration: '10s' }} />
        <div className="absolute bottom-[22%] left-[88%] w-4 h-4 soft-light-mote" style={{ animationDelay: '4s', animationDuration: '12s' }} />
        <div className="absolute bottom-[55%] left-[52%] w-3 h-3 soft-light-mote" style={{ animationDelay: '6.5s', animationDuration: '8.5s' }} />
      </div>

      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        openSettings={() => setIsSettingsOpen(true)}
        isSettingsOpen={isSettingsOpen}
      />

      <div className="relative z-10 flex-1 flex flex-col h-screen overflow-hidden">
        <Topbar 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          openSettings={() => setIsSettingsOpen(true)}
          isDark={isDark}
          toggleTheme={() => setIsDark(!isDark)}
        />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent p-4 md:p-6">
          <Outlet />
        </main>
      </div>

      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} isDark={isDark} setIsDark={setIsDark} />
    </div>
  );
}
