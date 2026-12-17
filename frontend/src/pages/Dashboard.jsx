import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ViewModal from '../components/ViewModal';
import { 
  Users, 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  FileText
} from 'lucide-react';
import api from '../api/axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const StatCard = ({ title, value, change, isPositive, icon: Icon, color, borderClass = 'animated-violet-border', delayClass = '' }) => (
  <div className={`animate-fade-in-up ${delayClass}`}>
    <div className={`p-[1.5px] rounded-2xl ${borderClass} shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full`}>
      <div className="relative overflow-hidden rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 flex items-start justify-between h-full">
        <div className="relative z-10">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">{value}</h3>
          <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
            {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            <span>{change}</span>
            <span className="text-slate-400 font-normal ml-1">vs last month</span>
          </div>
        </div>
        <div className={`relative z-10 p-4 rounded-2xl ${color} transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6`}>
          <Icon size={24} className="animate-icon-float transition-colors duration-300" />
        </div>
      </div>
    </div>
  </div>
);

export default function Dashboard() {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [viewingRecord, setViewingRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [revenueYear, setRevenueYear] = useState(String(new Date().getFullYear()));

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/dashboard/stats.php');
        setDashboardData(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch dashboard data", err);
        setError("Could not connect to backend.");
        // Fallback dummy data so UI doesn't break
        setDashboardData({
          stats: {
            totalRevenue: { value: '₹8,45,000', change: '+12.5%', isPositive: true },
            totalStudents: { value: '1,245', change: '+4.2%', isPositive: true },
            pendingPayments: { value: '₹1,24,000', change: '-2.4%', isPositive: false },
            totalExpenses: { value: '₹3,15,000', change: '+8.1%', isPositive: false }
          },
          recentTransactions: [
            { id: 1, name: 'Course Fee - Rahul Sharma', date: 'Jul 20, 2026', amount: '+₹15,000', status: 'Completed', type: 'income' },
            { id: 2, name: 'Trainer Salary - Amit Kumar', date: 'Jul 19, 2026', amount: '-₹45,000', status: 'Completed', type: 'expense' },
            { id: 3, name: 'Project Advance - TechCorp', date: 'Jul 18, 2026', amount: '+₹50,000', status: 'Pending', type: 'income' },
            { id: 4, name: 'Office Rent - July', date: 'Jul 15, 2026', amount: '-₹15,000', status: 'Completed', type: 'expense' },
          ]
        });
        setLoading(false);
      }
    };

    fetchStats();
  }, []);
  const revenueByYear = {
    '2026': [30000, 45000, 42000, 60000, 55000, 75000, 85000],
    '2025': [24000, 32000, 38000, 46000, 50000, 61000, 68000],
    '2024': [18000, 22000, 27000, 34000, 39000, 48000, 52000],
  };

  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        fill: true,
        label: `Revenue (${revenueYear || 'All'})`,
        data: revenueByYear[revenueYear] || [30000, 45000, 42000, 60000, 55000, 75000, 85000],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        borderWidth: 2,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#fff',
        bodyColor: '#fff',
        padding: 12,
        cornerRadius: 8,
      },
    },
    scales: {
      y: { border: { display: false }, grid: { color: 'rgba(148, 163, 184, 0.1)' } },
      x: { border: { display: false }, grid: { display: false } },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    }
  };

  const barChartData = {
    labels: ['Rent', 'Salaries', 'Marketing', 'Utilities', 'Software', 'Misc'],
    datasets: [
      {
        label: 'Expenses',
        data: [15000, 45000, 8000, 3000, 2500, 1500],
        backgroundColor: '#10b981',
        borderRadius: 6,
      },
    ],
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { border: { display: false }, grid: { color: 'rgba(148, 163, 184, 0.1)' } },
      x: { border: { display: false }, grid: { display: false } },
    },
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Page Header Card */}
      <div className="animate-fade-in-up">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-xl hover:shadow-violet-500/15 hover:-translate-y-0.5 transition-all duration-300 group">
          <div className="relative overflow-hidden rounded-[14.5px] bg-white dark:bg-zinc-900 p-6">
            <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="page-title">Dashboard Overview</h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Welcome back! Here's what's happening with your accounts today.</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => navigate('/reports')} className="btn-secondary hover:-translate-y-0.5 hover:border-violet-300 dark:hover:border-violet-500/40 active:scale-95 transition-all duration-200">
                  Download Report
                </button>
                <button onClick={() => navigate('/payments')} className="btn-primary flex items-center gap-2 group/btn active:scale-95 shadow-violet-500/25">
                  <TrendingUp size={18} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  <span>New Payment</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}

      
      {loading ? (
        <div className="flex justify-center py-10">
           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-500"></div>
        </div>
      ) : dashboardData?.stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Revenue" 
            value={dashboardData.stats.totalRevenue.value} 
            change={dashboardData.stats.totalRevenue.change} 
            isPositive={dashboardData.stats.totalRevenue.isPositive} 
            icon={Wallet} 
            color="bg-blue-100/80 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 dark:group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-500/35"
            borderClass="animated-blue-border"
            delayClass="anim-delay-100"
          />
          <StatCard 
            title="Total Employee" 
            value={dashboardData.stats.totalStudents.value} 
            change={dashboardData.stats.totalStudents.change} 
            isPositive={dashboardData.stats.totalStudents.isPositive} 
            icon={Users} 
            color="bg-emerald-100/80 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 dark:group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-emerald-500/35"
            borderClass="animated-emerald-border"
            delayClass="anim-delay-200"
          />
          <StatCard 
            title="Pending Payments" 
            value={dashboardData.stats.pendingPayments.value} 
            change={dashboardData.stats.pendingPayments.change} 
            isPositive={dashboardData.stats.pendingPayments.isPositive} 
            icon={CreditCard} 
            color="bg-amber-100/80 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 group-hover:bg-amber-500 dark:group-hover:bg-amber-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-amber-500/35"
            borderClass="animated-amber-border"
            delayClass="anim-delay-300"
          />
          <StatCard 
            title="Total Expenses" 
            value={dashboardData.stats.totalExpenses.value} 
            change={dashboardData.stats.totalExpenses.change} 
            isPositive={dashboardData.stats.totalExpenses.isPositive} 
            icon={TrendingDown} 
            color="bg-rose-100/80 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 group-hover:bg-rose-600 dark:group-hover:bg-rose-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-rose-500/35"
            borderClass="animated-rose-border"
            delayClass="anim-delay-400"
          />
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up anim-delay-500">
        <div className="lg:col-span-2 p-[1.5px] rounded-2xl animated-blue-border shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
          <div className="relative overflow-hidden rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 h-full">
            <div className="relative z-10 flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Revenue Overview</h3>
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={revenueYear}
                onChange={(e) => setRevenueYear(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="Enter year..."
                className="w-28 px-3 py-1.5 bg-white dark:bg-dark-800 border-[1.5px] border-blue-300/90 dark:border-blue-500/40 hover:border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 focus:outline-none text-slate-700 dark:text-slate-200 text-sm font-medium text-center rounded-xl transition-all duration-200"
              />
            </div>
            <div className="relative z-10 h-[300px]">
              <Line data={lineChartData} options={lineChartOptions} />
            </div>
          </div>
        </div>
        
        <div className="p-[1.5px] rounded-2xl animated-emerald-border shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
          <div className="relative overflow-hidden rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 h-full">
            <h3 className="relative z-10 text-lg font-bold text-slate-800 dark:text-white mb-6">Expenses Breakdown</h3>
            <div className="relative z-10 h-[300px]">
              <Bar data={barChartData} options={barChartOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up anim-delay-500">
        <div className="lg:col-span-2 p-[1.5px] rounded-2xl animated-violet-border shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-0 overflow-hidden h-full">
            <div className="p-6 border-b border-slate-200 dark:border-dark-700 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Transactions</h3>
              <button onClick={() => navigate('/payments')} className="text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 text-sm font-semibold hover:underline transition-colors">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-violet-50/90 dark:bg-violet-900/25 border-b border-violet-200/80 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 text-xs uppercase tracking-wider">
                    <th className="px-6 py-4 font-bold">Transaction</th>
                    <th className="px-6 py-4 font-bold">Date</th>
                    <th className="px-6 py-4 font-bold">Amount</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-dark-800">
                  {loading ? (
                     <tr><td colSpan="4" className="text-center py-4 text-slate-500">Loading...</td></tr>
                  ) : dashboardData?.recentTransactions?.length > 0 ? (
                    dashboardData.recentTransactions.map((tx, idx) => (
                      <tr key={tx.id} className={`${idx % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-violet-100/60 dark:bg-violet-950/35'} hover:bg-violet-100 dark:hover:bg-violet-900/45 transition-colors`}>
                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-slate-900 dark:text-white">{tx.name}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{tx.date}</td>
                        <td className={`px-6 py-4 text-sm font-medium ${tx.type === 'income' ? 'text-emerald-500' : 'text-slate-700 dark:text-slate-300'}`}>
                          {tx.amount}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            tx.status.toLowerCase() === 'completed' 
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' 
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                          }`}>
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="4" className="text-center py-4 text-slate-500">No transactions found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="p-[1.5px] rounded-2xl animated-amber-border shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 h-full">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Quick Actions</h3>
            <div className="space-y-3">
              {[
                { label: 'Add New Student', desc: 'Register for courses', icon: Users, color: 'text-blue-500 bg-blue-500', path: '/employees' },
                { label: 'Record Payment', desc: 'Process fee or advance', icon: Wallet, color: 'text-emerald-500 bg-emerald-500', path: '/payments' },
                { label: 'Create Invoice', desc: 'Generate GST invoice', icon: FileText, color: 'text-purple-500 bg-purple-500', path: '/create-invoice' },
                { label: 'Add Expense', desc: 'Log company expenses', icon: TrendingDown, color: 'text-amber-500 bg-amber-500', path: '/expenses' },
              ].map((action, i) => (
                <button
                  key={i}
                  onClick={() => navigate(action.path)}
                  className="w-full flex items-center gap-4 p-3 rounded-xl cursor-pointer hover:bg-violet-600 dark:hover:bg-violet-600 hover:shadow-md hover:shadow-violet-500/25 hover:translate-x-1 active:scale-[0.98] transition-all duration-200 text-left group"
                >
                  <div className={`p-3 rounded-xl ${action.color} bg-opacity-10 dark:bg-opacity-20 group-hover:bg-white/20 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300`}>
                    <div className="animate-icon-float" style={{ animationDelay: `${i * 0.4}s` }}>
                      <action.icon size={20} className="transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-white group-hover:text-white transition-colors duration-200">{action.label}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 group-hover:text-violet-100 transition-colors duration-200">{action.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {viewingRecord && <ViewModal record={viewingRecord} onClose={() => setViewingRecord(null)} />}
</div>
  );
}
