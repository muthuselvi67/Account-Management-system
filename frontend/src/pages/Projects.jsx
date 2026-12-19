import { useEffect, useState } from 'react';
import {
  Plus,
  FolderKanban,
  FolderCheck,
  Calendar,
  ArrowRight,
  X,
  Trash2,
  Search,
  Loader2,
  Save,
  Building2,
  IndianRupee,
  Edit2,
  CheckCircle2,
} from 'lucide-react';

const API_URL =
  'http://localhost/account-management-system/backend/api/projects/index.php';
const LOCAL_STORAGE_KEY = 'projectsList';

const loadLocalProjects = () => {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveLocalProjects = (list) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
};

export default function Projects() {
  const [projectsList, setProjectsList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);

  const [selectedProject, setSelectedProject] = useState(null);
  const [isEditingProject, setIsEditingProject] = useState(false);
  const [editProjectData, setEditProjectData] = useState(null);

  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const [newProject, setNewProject] = useState({
    title: '',
    client_name: '',
    budget: '',
    start_date: '',
    end_date: '',
    status: 'planning',
  });


  // =========================================================
  // GET - Load projects from MySQL
  // =========================================================

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Failed to fetch projects');
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error(data.message || 'Invalid server response');
      }

      setProjectsList(data);
      saveLocalProjects(data);
    } catch (err) {
      console.warn('Projects API unavailable, using local storage:', err);
      setProjectsList(loadLocalProjects());
      setError('');
    } finally {
      setLoading(false);
    }
  };


  // Load projects when page opens
  useEffect(() => {
    fetchProjects();
  }, []);


  // =========================================================
  // POST - Create project
  // =========================================================

  const handleCreateProject = async () => {
    if (!newProject.title.trim()) {
      alert('Project title is required');
      return;
    }

    const payload = {
      title: newProject.title.trim(),
      client_name: newProject.client_name.trim(),
      budget: newProject.budget || null,
      start_date: newProject.start_date || null,
      end_date: newProject.end_date || null,
      status: newProject.status,
    };

    try {
      setSaving(true);
      setError('');

      let createdProject = null;
      try {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Failed to create project');
        }
        createdProject = data.project || null;
      } catch (apiErr) {
        // Fallback to localStorage when backend API is unreachable
        if (apiErr instanceof TypeError || apiErr.message === 'Failed to fetch') {
          createdProject = { id: Date.now(), ...payload };
        } else {
          throw apiErr;
        }
      }

      if (createdProject) {
        setProjectsList((prev) => {
          const next = [createdProject, ...prev];
          saveLocalProjects(next);
          return next;
        });
      } else {
        await fetchProjects();
      }

      setNewProject({
        title: '',
        client_name: '',
        budget: '',
        start_date: '',
        end_date: '',
        status: 'planning',
      });

      setIsNewProjectModalOpen(false);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Failed to create project');
    } finally {
      setSaving(false);
    }
  };


  // =========================================================
  // PUT - Update project
  // =========================================================

  const handleSaveProject = async () => {
    if (!editProjectData?.title?.trim()) {
      alert('Project title is required');
      return;
    }

    const payload = {
      title: editProjectData.title.trim(),
      client_name: editProjectData.client_name || '',
      budget:
        editProjectData.budget === ''
          ? null
          : editProjectData.budget,
      start_date: editProjectData.start_date || null,
      end_date: editProjectData.end_date || null,
      status: editProjectData.status,
    };

    try {
      setSaving(true);
      setError('');

      let updatedProject = null;
      try {
        const response = await fetch(
          `${API_URL}?id=${editProjectData.id}`,
          {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
          }
        );

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Failed to update project');
        }
        updatedProject = data.project || null;
      } catch (apiErr) {
        if (apiErr instanceof TypeError || apiErr.message === 'Failed to fetch') {
          updatedProject = { ...editProjectData, ...payload };
        } else {
          throw apiErr;
        }
      }

      if (updatedProject) {
        setProjectsList((prev) => {
          const next = prev.map((project) =>
            project.id === updatedProject.id
              ? updatedProject
              : project
          );
          saveLocalProjects(next);
          return next;
        });

        setSelectedProject(updatedProject);
      } else {
        await fetchProjects();
      }

      setIsEditingProject(false);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Failed to update project');
    } finally {
      setSaving(false);
    }
  };


  // =========================================================
  // DELETE - Delete project
  // =========================================================

  const confirmDelete = async () => {
    if (!deleteConfirmId) return;

    try {
      setSaving(true);
      setError('');

      try {
        const response = await fetch(
          `${API_URL}?id=${deleteConfirmId}`,
          {
            method: 'DELETE',
          }
        );

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Failed to delete project');
        }
      } catch (apiErr) {
        if (!(apiErr instanceof TypeError || apiErr.message === 'Failed to fetch')) {
          throw apiErr;
        }
      }

      setProjectsList((prev) => {
        const next = prev.filter(
          (project) => project.id !== deleteConfirmId
        );
        saveLocalProjects(next);
        return next;
      });

      if (
        selectedProject &&
        Number(selectedProject.id) === Number(deleteConfirmId)
      ) {
        setSelectedProject(null);
      }

      setDeleteConfirmId(null);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Failed to delete project');
    } finally {
      setSaving(false);
    }
  };


  // =========================================================
  // Search
  // =========================================================

  const filteredProjects = projectsList.filter((project) => {
    const search = searchTerm.toLowerCase();

    return (
      project.title?.toLowerCase().includes(search) ||
      project.client_name?.toLowerCase().includes(search) ||
      project.status?.toLowerCase().includes(search)
    );
  });


  // =========================================================
  // Format status
  // =========================================================

  const formatStatus = (status) => {
    if (status === 'in-progress') {
      return 'In Progress';
    }

    if (status === 'planning') {
      return 'Planning';
    }

    if (status === 'completed') {
      return 'Completed';
    }

    return status;
  };


  // =========================================================
  // Format date
  // =========================================================

  const formatDate = (date) => {
    if (!date) {
      return 'Not set';
    }

    const dateObj = new Date(date);

    if (Number.isNaN(dateObj.getTime())) {
      return date;
    }

    return dateObj.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
  };


  // =========================================================
  // Format money
  // =========================================================

  const formatMoney = (amount) => {
    if (amount === null || amount === undefined || amount === '') {
      return '₹0';
    }

    return `₹${Number(amount).toLocaleString('en-IN')}`;
  };


  // =========================================================
  // Open project details
  // =========================================================

  const openProject = (project) => {
    setSelectedProject(project);
    setEditProjectData({
      ...project,
    });
    setIsEditingProject(false);
  };


  // =========================================================
  // Loading
  // =========================================================

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <Loader2
            size={35}
            className="animate-spin text-violet-600"
          />

          <p className="text-sm text-slate-500">
            Loading projects...
          </p>
        </div>
      </div>
    );
  }


  return (
    <div className="space-y-6 pb-8">
      <div className="animate-fade-in-up">
        <div className="group p-[1.5px] rounded-2xl animated-violet-border shadow-md shadow-violet-500/10 hover:shadow-xl hover:shadow-violet-500/15 hover:-translate-y-0.5 transition-all duration-300">
          <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg group-hover:shadow-violet-500/30 rounded-xl transition-all duration-300">
                  <FolderKanban size={22} className="animate-icon-float transition-colors duration-300" />
                </div>
                Project Accounts
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage final year, mini projects, and client developments.</p>
            </div>
            <button onClick={() => setIsNewProjectModalOpen(true)} className="btn-primary flex items-center gap-2 group/btn active:scale-95 shadow-violet-500/25">
              <Plus size={18} className="transition-transform duration-300 group-hover/btn:rotate-90" />
              <span>New Project</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {projectsList.map((project, idx) => {
          const isCompleted = String(project.status).toLowerCase() === 'completed';
          return (
          <div
            key={project.id ?? idx}
            className="animate-fade-in-up"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <div className={`p-[1.5px] rounded-2xl ${
              isCompleted ? 'animated-emerald-border' : 'animated-amber-border'
            } shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full group`}>
              <div className="rounded-[14.5px] bg-white dark:bg-zinc-900 p-6 flex flex-col h-full">
                <div className="flex justify-between items-center mb-4">
                  <div className={`p-3 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-md ${
                    isCompleted
                      ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600'
                      : 'bg-amber-100 dark:bg-amber-500/20 text-amber-600'
                  }`}>
                    <div className="animate-icon-float">
                      {isCompleted ? <FolderCheck size={24} /> : <FolderKanban size={24} />}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide border shadow-sm transition-all duration-300 group-hover:scale-105 ${
                      isCompleted 
                        ? 'bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 border-emerald-200/90 shadow-emerald-500/10 dark:from-emerald-500/15 dark:to-teal-500/15 dark:text-emerald-300 dark:border-emerald-500/30' 
                        : 'bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 border-amber-200/90 shadow-amber-500/10 dark:from-amber-500/15 dark:to-orange-500/15 dark:text-amber-300 dark:border-amber-500/30'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                      ) : (
                        <span className="relative flex h-2 w-2 shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                        </span>
                      )}
                      {formatStatus(project.status)}
                    </span>
                    <button 
                      onClick={() => setDeleteConfirmId(project.id)} 
                      className="hover-trash-wiggle p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:scale-110 active:scale-90 rounded-lg transition-all duration-200"
                      title="Delete Project"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                  {project.client_name || project.client || 'No client'}
                </p>
                
                <div className="space-y-3 mb-6 flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Budget</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {project.budget != null && project.budget !== '' ? formatMoney(project.budget) : (project.cost || '₹0')}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500 dark:text-slate-400">Start Date</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {project.start_date ? formatDate(project.start_date) : (project.advance || '—')}
                    </span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-slate-200 dark:border-dark-700 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(project);
                      setEditProjectData(project);
                      setIsEditingProject(true);
                    }}
                    title="Edit project deadline"
                    className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-dark-800/60 hover:bg-violet-50 dark:hover:bg-violet-500/15 hover:text-violet-600 dark:hover:text-violet-300 group-hover:bg-violet-50/70 dark:group-hover:bg-violet-500/10 group-hover:text-violet-600 dark:group-hover:text-violet-300 active:scale-95 transition-all duration-300 cursor-pointer"
                  >
                    <Calendar size={14} className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12" />
                    <span className="font-medium">
                      {project.end_date ? formatDate(project.end_date) : (project.deadline || 'Set deadline')}
                    </span>
                  </button>
                  <button onClick={() => {
                    setSelectedProject(project);
                    setEditProjectData(project);
                    setIsEditingProject(false);
                  }} className="group/details text-xs font-semibold text-violet-600 dark:text-violet-400 bg-violet-50/80 dark:bg-violet-500/10 hover:bg-violet-600 hover:text-white dark:hover:bg-violet-600 dark:hover:text-white px-3 py-1.5 rounded-lg hover:shadow-md hover:shadow-violet-500/25 active:scale-95 flex items-center gap-1.5 transition-all duration-200">
                    <span>Details</span>
                    <ArrowRight size={14} className="transition-transform duration-200 group-hover/details:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>

      {/* =====================================================
          CREATE PROJECT MODAL
      ====================================================== */}

      {isNewProjectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="animate-scale-in w-full max-w-2xl">
            <div className="group/modal p-[1.5px] rounded-[25.5px] animated-violet-border shadow-2xl shadow-violet-500/20">
              <div className="modal-animated-bg rounded-[24px] w-full overflow-hidden max-h-[90vh] flex flex-col">

                {/* HEADER */}
                <div className="p-5 sm:p-6 border-b border-violet-100/80 dark:border-dark-800 flex justify-between items-center shrink-0">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 group-hover/modal:bg-violet-600 group-hover/modal:text-white group-hover/modal:scale-110 group-hover/modal:-rotate-6 group-hover/modal:shadow-lg group-hover/modal:shadow-violet-500/30 rounded-xl transition-all duration-300">
                      <FolderKanban size={22} className="animate-icon-float transition-colors duration-300" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                        Create New Project
                      </h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        Fill in the details to add a new project account.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsNewProjectModalOpen(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* FORM */}
                <div className="p-6 overflow-y-auto custom-scrollbar">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* TITLE */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Project Title
                      </label>
                      <input
                        type="text"
                        className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400"
                        value={newProject.title}
                        onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                        placeholder="e.g. E-Commerce Web App"
                      />
                    </div>

                    {/* CLIENT */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Client Name
                      </label>
                      <input
                        type="text"
                        className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400"
                        value={newProject.client_name}
                        onChange={(e) => setNewProject({ ...newProject, client_name: e.target.value })}
                        placeholder="e.g. Acme Technologies"
                      />
                    </div>

                    {/* BUDGET */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Budget (₹)
                      </label>
                      <input
                        type="number"
                        className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 placeholder-slate-400"
                        value={newProject.budget}
                        onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })}
                        placeholder="e.g. 25000"
                      />
                    </div>

                    {/* STATUS */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Status
                      </label>
                      <select
                        className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500"
                        value={newProject.status}
                        onChange={(e) => setNewProject({ ...newProject, status: e.target.value })}
                      >
                        <option value="planning">Planning</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>

                    {/* START DATE */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        Start Date
                      </label>
                      <input
                        type="date"
                        className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 text-slate-600 dark:text-white"
                        value={newProject.start_date}
                        onChange={(e) => setNewProject({ ...newProject, start_date: e.target.value })}
                      />
                    </div>

                    {/* END DATE */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        End Date
                      </label>
                      <input
                        type="date"
                        className="input-field bg-white dark:bg-dark-900 border-[1.5px] border-violet-300/90 dark:border-violet-500/30 hover:border-violet-400 focus:border-violet-500 text-slate-600 dark:text-white"
                        value={newProject.end_date}
                        onChange={(e) => setNewProject({ ...newProject, end_date: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                {/* FOOTER BUTTONS */}
                <div className="p-5 sm:p-6 pt-3 border-t border-violet-100/80 dark:border-dark-800 shrink-0 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsNewProjectModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-700 hover:bg-slate-100 dark:hover:bg-dark-800 hover:border-slate-300 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateProject}
                    disabled={saving}
                    className="group/save btn-primary px-6 py-2.5 rounded-xl font-medium flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/35 active:scale-95 transition-all duration-200"
                  >
                    {saving ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Save size={18} className="transition-transform duration-200 group-hover/save:scale-110" />
                    )}
                    <span>{saving ? 'Saving...' : 'Save Project'}</span>
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}


      {/* =====================================================
          DETAILS / EDIT MODAL
      ====================================================== */}

      {selectedProject && editProjectData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-lg p-[1.5px] rounded-2xl animated-violet-border shadow-2xl animate-scale-in">
            <div className="modal-animated-bg rounded-[14.5px] overflow-hidden">
              {/* HEADER */}
              <div className="px-6 py-5 border-b border-violet-200/60 dark:border-violet-500/20 flex justify-between items-center">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30 flex items-center justify-center shrink-0 animate-icon-float">
                    {isEditingProject ? <Edit2 size={19} /> : <FolderKanban size={20} />}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      {isEditingProject ? 'Edit Project' : 'Project Details'}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {isEditingProject
                        ? 'Update project scope, budget, and timeline.'
                        : 'Overview of project account, budget, and schedule.'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedProject(null);
                    setIsEditingProject(false);
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 hover:rotate-90 hover:scale-110 active:scale-90 transition-all duration-300"
                >
                  <X size={20} />
                </button>
              </div>

              {/* CONTENT */}
              <div className="p-6 space-y-5">
                {isEditingProject ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                        Project Title
                      </label>
                      <input
                        type="text"
                        placeholder="Enter project title"
                        className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-900 dark:text-white transition-all"
                        value={editProjectData.title || ''}
                        onChange={(e) =>
                          setEditProjectData({
                            ...editProjectData,
                            title: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          Client Name
                        </label>
                        <input
                          type="text"
                          placeholder="Enter client name"
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-900 dark:text-white transition-all"
                          value={editProjectData.client_name || ''}
                          onChange={(e) =>
                            setEditProjectData({
                              ...editProjectData,
                              client_name: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          Budget (₹)
                        </label>
                        <input
                          type="number"
                          placeholder="25000"
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-900 dark:text-white transition-all"
                          value={editProjectData.budget || ''}
                          onChange={(e) =>
                            setEditProjectData({
                              ...editProjectData,
                              budget: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          Start Date
                        </label>
                        <input
                          type="date"
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-900 dark:text-white transition-all"
                          value={editProjectData.start_date || ''}
                          onChange={(e) =>
                            setEditProjectData({
                              ...editProjectData,
                              start_date: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                          End Date
                        </label>
                        <input
                          type="date"
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-900 dark:text-white transition-all"
                          value={editProjectData.end_date || ''}
                          onChange={(e) =>
                            setEditProjectData({
                              ...editProjectData,
                              end_date: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                        Status
                      </label>
                      <select
                        className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-800 border-[1.5px] border-violet-300/90 dark:border-violet-500/40 hover:border-violet-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-500/20 focus:outline-none rounded-xl text-sm text-slate-900 dark:text-white transition-all"
                        value={editProjectData.status || 'planning'}
                        onChange={(e) =>
                          setEditProjectData({
                            ...editProjectData,
                            status: e.target.value,
                          })
                        }
                      >
                        <option value="planning">Planning</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Project Title & Status Banner */}
                    <div className="p-4 rounded-xl bg-violet-50/70 dark:bg-violet-900/15 border border-violet-200/70 dark:border-violet-500/20 flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                          Project Title
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">
                          {selectedProject.title}
                        </h3>
                      </div>
                      <span
                        className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-bold ${
                          selectedProject.status === 'completed'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                            : selectedProject.status === 'in-progress'
                            ? 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300'
                        }`}
                      >
                        {formatStatus(selectedProject.status)}
                      </span>
                    </div>

                    {/* Structured Info Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl bg-slate-50/90 dark:bg-zinc-900/60 border border-slate-200/80 dark:border-dark-700">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <Building2 size={14} className="text-violet-500" />
                          Client Name
                        </div>
                        <p className="text-sm font-bold text-slate-800 dark:text-white mt-1">
                          {selectedProject.client_name || 'No client'}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-50/90 dark:bg-zinc-900/60 border border-slate-200/80 dark:border-dark-700">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <IndianRupee size={14} className="text-violet-500" />
                          Budget
                        </div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                          {formatMoney(selectedProject.budget)}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-50/90 dark:bg-zinc-900/60 border border-slate-200/80 dark:border-dark-700">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <Calendar size={14} className="text-violet-500" />
                          Start Date
                        </div>
                        <p className="text-sm font-bold text-slate-800 dark:text-white mt-1">
                          {formatDate(selectedProject.start_date)}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-50/90 dark:bg-zinc-900/60 border border-slate-200/80 dark:border-dark-700">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <Calendar size={14} className="text-violet-500" />
                          End Date
                        </div>
                        <p className="text-sm font-bold text-slate-800 dark:text-white mt-1">
                          {formatDate(selectedProject.end_date)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* BUTTONS */}
                <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-dark-800">
                  {isEditingProject ? (
                    <>
                      <button
                        onClick={() => {
                          setIsEditingProject(false);
                          setEditProjectData({
                            ...selectedProject,
                          });
                        }}
                        disabled={saving}
                        className="btn-secondary flex-1 py-2.5 rounded-xl"
                      >
                        Cancel
                      </button>

                      <button
                        onClick={handleSaveProject}
                        disabled={saving}
                        className="btn-primary flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-violet-500/25"
                      >
                        {saving ? (
                          <Loader2 size={17} className="animate-spin" />
                        ) : (
                          <Save size={16} />
                        )}
                        {saving ? 'Saving...' : 'Save Changes'}
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => setDeleteConfirmId(selectedProject.id)}
                        className="btn-secondary flex-1 py-2.5 rounded-xl text-red-500 hover:text-red-600 border-red-200 hover:bg-red-50 dark:border-red-500/30 dark:hover:bg-red-500/10 flex items-center justify-center gap-2"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>

                      <button
                        onClick={() => setIsEditingProject(true)}
                        className="btn-primary flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-violet-500/25"
                      >
                        <Edit2 size={16} />
                        Edit Project
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* =====================================================
          DELETE CONFIRMATION
      ====================================================== */}

      {deleteConfirmId && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="w-full max-w-sm p-[1.5px] rounded-2xl animated-violet-border shadow-2xl animate-scale-in">
            <div className="modal-animated-bg rounded-[14.5px] w-full p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/40 dark:to-indigo-900/40 rounded-2xl flex items-center justify-center mx-auto mb-4 text-violet-600 dark:text-violet-400 shadow-lg shadow-violet-500/20 animate-icon-float">
                <Trash2 size={30} />
              </div>

              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
                Delete Project?
              </h3>

              <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm">
                Are you sure you want to delete this project? This action cannot be undone.
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirmId(null)}
                  disabled={saving}
                  className="flex-1 btn-secondary py-2.5 rounded-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
                >
                  Cancel
                </button>

                <button
                  onClick={confirmDelete}
                  disabled={saving}
                  className="group/del flex-1 btn-primary bg-violet-600 hover:bg-violet-700 py-2.5 rounded-xl border-0 shadow-lg shadow-violet-500/25 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <Trash2 size={16} className="group-hover/del:scale-110 transition-transform" />
                  )}
                  {saving ? 'Deleting...' : 'Yes, Delete'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}