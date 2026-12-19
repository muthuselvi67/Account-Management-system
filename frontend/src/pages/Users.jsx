import { useState } from 'react';
import ViewModal from '../components/ViewModal';
import { Search, Plus, Shield, User, Eye, Trash2, Edit2, X, Save } from 'lucide-react';

export default function Users() {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewingRecord, setViewingRecord] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: '', status: 'Active' });
  const [users, setUsers] = useState([
    { id: '1', name: 'Super Admin', email: 'admin@learnlike.com', role: 'Admin', status: 'Active' },
    { id: '2', name: 'Accounts Manager', email: 'accounts@learnlike.com', role: 'Accountant', status: 'Active' },
    { id: '3', name: 'Amit Kumar', email: 'amit@learnlike.com', role: 'Trainer', status: 'Active' },
    { id: '4', name: 'Front Desk', email: 'desk@learnlike.com', role: 'Staff', status: 'Inactive' },
  ]);

  const handleSaveUser = () => {
    if (newUser.name && newUser.email) {
      if (isEditing) {
        setUsers(users.map(u => u.id === newUser.id ? newUser : u));
      } else {
        setUsers([...users, { id: Date.now().toString(), ...newUser }]);
      }
      setIsModalOpen(false);
      setNewUser({ name: '', email: '', role: '', status: 'Active' });
      setIsEditing(false);
    }
  };

  const handleEditClick = (user) => {
    setNewUser(user);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDeleteUser = (id) => {
    setDeleteConfirmId(id);
  };

  const confirmDeleteUser = () => {
    setUsers(users.filter(u => u.id !== deleteConfirmId));
    setDeleteConfirmId(null);
  };

  const openAddModal = () => {
    setNewUser({ name: '', email: '', role: '', status: 'Active' });
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
    <div className="space-y-6 pb-8">
      {/* Header Card */}
      <div className="animate-fade-in-up">
        <div className="group p-[1.5px] rounded-2xl animated-violet-border shadow-md hover:shadow-xl hover:shadow-violet-500/15 transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-3">
                <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <Shield size={24} className="animate-icon-float transition-colors duration-300" />
                </div>
                User Management
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage system access and roles</p>
            </div>
            <button onClick={openAddModal} className="btn-primary group/btn flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/30 active:translate-y-0 active:scale-95 transition-all duration-300">
              <Plus size={18} className="transition-transform duration-300 group-hover/btn:rotate-90" />
              <span>Add User</span>
            </button>
          </div>
        </div>
      </div>

      {/* Unified Search + Table Card */}
      <div className="animate-fade-in-up anim-delay-100">
        <div className="p-[1.5px] rounded-2xl animated-violet-border shadow-md hover:shadow-xl hover:shadow-violet-500/15 transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-violet-100/80 dark:border-dark-800">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-violet-400">
                  <Search size={18} />
                </div>
                <input
                  type="text"
                  className="input-field pl-10 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 focus:border-violet-500"
                  placeholder="Search by name, email or role..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-violet-50/90 dark:bg-violet-900/25 border-b border-violet-200/80 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 text-xs uppercase tracking-wider">
                    <th className="px-6 py-4 font-bold">User Info</th>
                    <th className="px-6 py-4 font-bold">Role</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                    <th className="px-6 py-4 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-100/80 dark:divide-dark-700">
                  {filteredUsers.map((user, idx) => (
                    <tr key={user.id || idx} className={`${idx % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-violet-100/60 dark:bg-violet-950/35'} hover:bg-violet-100 dark:hover:bg-violet-900/45 transition-colors`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-white dark:bg-zinc-800 border border-violet-200/90 dark:border-violet-500/30 shadow-sm text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                            <User size={19} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
                          {user.role === 'Admin' && <Shield size={16} className="text-violet-500" />}
                          {user.role}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.status === 'Active' 
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' 
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-700/50 dark:text-slate-400'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button onClick={() => handleEditClick(user)} className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-100/70 dark:hover:bg-violet-900/30 hover:scale-110 active:scale-95 rounded-lg transition-all duration-200" title="Edit">
                            <Edit2 size={16} />
                          </button>
                          <button onClick={() => handleDeleteUser(user.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:scale-110 active:scale-95 hover-trash-wiggle rounded-lg transition-all duration-200" title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="animate-scale-in w-full max-w-md">
            <div className="group/modal p-[1.5px] rounded-[25.5px] animated-violet-border shadow-2xl shadow-violet-500/20">
              <div className="modal-animated-bg rounded-[24px] w-full overflow-hidden flex flex-col">
            <div className="p-5 border-b border-violet-100/80 dark:border-dark-800 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover/modal:bg-violet-600 group-hover/modal:text-white group-hover/modal:scale-110 group-hover/modal:-rotate-6 group-hover/modal:shadow-lg group-hover/modal:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <Shield size={20} className="animate-icon-float transition-colors duration-300" />
                </div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">{isEditing ? 'Edit User' : 'Add New User'}</h2>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Rahul Sharma"
                  className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" 
                  value={newUser.name} 
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="e.g. rahul@learnlike.com"
                  className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" 
                  value={newUser.email} 
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Role</label>
                <input 
                  type="text" 
                  placeholder="e.g. Admin, Accountant, Trainer"
                  className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400" 
                  value={newUser.role} 
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value })} 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
                <select 
                  className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 py-2" 
                  value={newUser.status} 
                  onChange={(e) => setNewUser({ ...newUser, status: e.target.value })}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <button onClick={handleSaveUser} className="group/save btn-primary w-full mt-2 py-2.5 flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/35 active:scale-[0.98] transition-all duration-300">
                <Save size={18} className="transition-transform duration-200 group-hover/save:scale-110" />
                <span>{isEditing ? 'Save Changes' : 'Create User'}</span>
              </button>
            </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>

      {/* Delete Confirm Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white dark:bg-dark-900 rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center animate-scale-in">
            <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-violet-600 dark:text-violet-400">
              <Trash2 size={32} className="animate-icon-float" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Delete User?</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Are you sure you want to delete this user? This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirmId(null)} className="flex-1 btn-secondary py-2.5 hover:-translate-y-0.5 active:scale-95 transition-all duration-200">Cancel</button>
              <button onClick={confirmDeleteUser} className="flex-1 btn-primary bg-violet-600 hover:bg-violet-700 py-2.5 border-0 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/30 active:scale-95 transition-all duration-200">Yes, Delete</button>
            </div>
          </div>
          {viewingRecord && <ViewModal record={viewingRecord} onClose={() => setViewingRecord(null)} />}
        </div>
      )}
    </>
  );
}
