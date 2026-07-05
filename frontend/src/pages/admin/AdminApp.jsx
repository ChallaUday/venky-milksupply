import React, { useState, useEffect } from 'react';
import { 
  Settings, ShieldCheck, Database, Lock, LogOut, 
  DollarSign, Sliders, RefreshCw, UserCheck, Activity,
  Trash2, AlertTriangle, Key, ArrowLeft, CheckCircle2 
} from 'lucide-react';

const AdminApp = ({ navigate }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  const [activeAdminTab, setActiveAdminTab] = useState('pricing');
  const [isOffline, setIsOffline] = useState(false);
  const [toast, setToast] = useState(null);
  const [isResetting, setIsResetting] = useState(false);

  // Settings State
  const [settings, setSettings] = useState({
    cow_base_rate: '45.00',
    buffalo_base_rate: '60.00',
    cow_standard_fat: '4.0',
    cow_standard_snf: '8.5',
    buffalo_standard_fat: '6.5',
    buffalo_standard_snf: '9.0',
    fat_deviation_rate: '3.5',
    snf_deviation_rate: '4.5',
    temp_warning_threshold: '4.5',
    ph_min: '6.4',
    ph_max: '6.9',
    mbrt_min: '5.0'
  });

  // User Accounts State (Mock admin portal operators)
  const [operators, setOperators] = useState([
    { id: 1, name: 'Admin Root', username: 'admin', role: 'Super Admin', status: 'Active', lastActive: 'Just Now' },
    { id: 2, name: 'Rahul Sharma', username: 'rahul_qc', role: 'QC Inspector', status: 'Active', lastActive: '2 hours ago' },
    { id: 3, name: 'Smitha Patel', username: 'smitha_lab', role: 'Lab Technician', status: 'Active', lastActive: '1 day ago' },
    { id: 4, name: 'Sandeep Singh', username: 'sandeep_logistics', role: 'Logistics Lead', status: 'Suspended', lastActive: '5 days ago' }
  ]);

  const [newOpName, setNewOpName] = useState('');
  const [newOpUsername, setNewOpUsername] = useState('');
  const [newOpRole, setNewOpRole] = useState('QC Inspector');

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Load Settings
  useEffect(() => {
    const adminSession = sessionStorage.getItem('lf_admin_auth');
    if (adminSession === 'true') {
      setIsAuthenticated(true);
    }

    const loadSettings = async () => {
      try {
        const res = await fetch('/api/admin/settings');
        if (!res.ok) throw new Error('API Offline');
        const data = await res.json();
        if (data && Object.keys(data).length > 0) {
          setSettings(data);
        }
        setIsOffline(false);
      } catch (err) {
        console.warn('API Offline. Loading settings from local storage.');
        setIsOffline(true);
        const localSettings = localStorage.getItem('lf_admin_settings');
        if (localSettings) {
          setSettings(JSON.parse(localSettings));
        } else {
          localStorage.setItem('lf_admin_settings', JSON.stringify(settings));
        }
      }
    };

    loadSettings();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'lactoflow2026') {
      setIsAuthenticated(true);
      sessionStorage.setItem('lf_admin_auth', 'true');
      setLoginError('');
      showToast('Admin access granted');
    } else {
      setLoginError('Invalid Administrator credentials');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('lf_admin_auth');
    navigate('/');
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    if (!isOffline) {
      try {
        const res = await fetch('/api/admin/settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(settings)
        });
        if (res.ok) {
          showToast('Database configurations synchronized successfully');
        } else {
          showToast('Failed to save settings via API', 'error');
        }
      } catch (err) {
        showToast('Connection error saving configuration', 'error');
      }
    } else {
      localStorage.setItem('lf_admin_settings', JSON.stringify(settings));
      showToast('Configurations saved locally');
    }
  };

  const handleResetDatabase = async () => {
    if (!confirm('CRITICAL WARNING: This will drop all database tables, wipe all records, and reseed mock data. Are you sure you want to proceed?')) {
      return;
    }
    
    setIsResetting(true);
    if (!isOffline) {
      try {
        const res = await fetch('/api/admin/database/reset', { method: 'POST' });
        if (res.ok) {
          const data = await res.json();
          showToast(data.message || 'Database reset successfully');
          const sRes = await fetch('/api/admin/settings');
          const sData = await sRes.json();
          setSettings(sData);
        } else {
          showToast('Database reset failed', 'error');
        }
      } catch (err) {
        showToast('Connection error during reset', 'error');
      } finally {
        setIsResetting(false);
      }
    } else {
      setTimeout(() => {
        localStorage.clear();
        showToast('Local Sandbox storage reset successfully');
        setIsResetting(false);
        window.location.reload();
      }, 1000);
    }
  };

  const handleAddOperator = (e) => {
    e.preventDefault();
    if (!newOpName || !newOpUsername) return;

    const newOp = {
      id: Date.now(),
      name: newOpName,
      username: newOpUsername,
      role: newOpRole,
      status: 'Active',
      lastActive: 'Never'
    };

    setOperators(prev => [...prev, newOp]);
    setNewOpName('');
    setNewOpUsername('');
    showToast(`Registered system operator: ${newOpUsername}`);
  };

  const toggleOperatorStatus = (id) => {
    setOperators(prev => prev.map(op => {
      if (op.id === id) {
        if (op.username === 'admin') {
          showToast('Cannot suspend Root Admin account', 'warning');
          return op;
        }
        const newStatus = op.status === 'Active' ? 'Suspended' : 'Active';
        showToast(`Operator set to ${newStatus}`);
        return { ...op, status: newStatus };
      }
      return op;
    }));
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC] text-slate-800 p-4 animate-fade-in">
        <div className="w-full max-w-md glass-panel p-8 rounded-3xl relative overflow-hidden">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-rose-50 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl"></div>

          <div className="flex flex-col items-center mb-8 relative z-10">
            <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl mb-3 shadow-sm">
              <Lock className="w-8 h-8 text-rose-600" />
            </div>
            <h1 className="font-extrabold text-2xl tracking-wider text-slate-900">MILK<span className="text-rose-600">FLOW</span></h1>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Admin Command Center</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5 font-semibold text-xs relative z-10">
            {loginError && (
              <div className="bg-rose-50 border border-rose-150 text-rose-600 p-3.5 rounded-xl text-center flex items-center justify-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Administrator ID</label>
              <input
                type="text"
                required
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-rose-500 shadow-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Access Credentials</label>
              <input
                type="password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-rose-500 shadow-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-bold shadow-md shadow-rose-500/10 transition duration-300 flex items-center justify-center gap-2"
            >
              <Key className="w-4.5 h-4.5" /> Authenticate Command
            </button>

            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full py-2.5 bg-transparent border border-slate-200 hover:bg-slate-50 text-slate-500 font-bold rounded-xl flex items-center justify-center gap-1.5 transition"
            >
              <ArrowLeft className="w-4 h-4" /> Return to Home
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-[#F8FAFC] text-slate-800 min-h-screen">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between h-screen sticky top-0">
        <div>
          <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-200">
            <div className="bg-rose-50 p-2.5 rounded-xl border border-rose-100 shadow-sm">
              <Sliders className="w-6 h-6 text-rose-600" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-slate-900 tracking-wider">FLOW<span className="text-rose-600">ADMIN</span></h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Global Settings</p>
            </div>
          </div>

          <nav className="px-4 py-6 space-y-1">
            {[
              { id: 'pricing', label: 'Pricing & Standards', icon: DollarSign },
              { id: 'quality', label: 'Lab tolerances', icon: ShieldCheck },
              { id: 'operators', label: 'Access Controls', icon: UserCheck },
              { id: 'database', label: 'Database Console', icon: Database },
            ].map(item => {
              const Icon = item.icon;
              const isActive = activeAdminTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveAdminTab(item.id)}
                  className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 group ${
                    isActive
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-500/10 border border-rose-500/20'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-rose-600'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 space-y-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 rounded-xl transition border border-slate-200 flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Operator App Portal
          </button>
          
          <button
            onClick={handleLogout}
            className="w-full py-2.5 bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-600 rounded-xl transition border border-rose-200 flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" /> Exit Command
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto max-h-screen">
        {isOffline && (
          <div className="mb-6 bg-amber-50 border border-amber-200 text-amber-700 px-4 py-2.5 rounded-xl flex items-center justify-between text-xs font-bold shadow-sm">
            <span>Offline sandboxed settings mode active. System config will write directly to LocalStorage.</span>
            <span className="bg-amber-500 text-white px-2 py-0.5 rounded text-[10px] font-extrabold">LOCAL STORAGE</span>
          </div>
        )}

        <div className="animate-fade-in text-xs font-semibold text-slate-800">
          {activeAdminTab === 'pricing' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Milk Pricing & FAT/SNF Grid</h2>
                <p className="text-xs text-slate-500 font-semibold">Configure base pricing coefficients, standard FAT/SNF constants, and rate multipliers.</p>
              </div>

              <form onSubmit={saveSettings} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-panel p-6 rounded-2xl space-y-4">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="bg-amber-50 p-1.5 rounded-lg border border-amber-100">🥛</span>
                    Cow Milk Standard Config
                  </h3>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Base Price (₹/L)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={settings.cow_base_rate}
                        onChange={(e) => handleSettingChange('cow_base_rate', e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-rose-500 text-center shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Standard FAT (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={settings.cow_standard_fat}
                        onChange={(e) => handleSettingChange('cow_standard_fat', e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-rose-500 text-center shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Standard SNF (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={settings.cow_standard_snf}
                        onChange={(e) => handleSettingChange('cow_standard_snf', e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-rose-500 text-center shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl space-y-4">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                    <span className="bg-indigo-50 p-1.5 rounded-lg border border-indigo-100">🐃</span>
                    Buffalo Milk Standard Config
                  </h3>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Base Price (₹/L)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={settings.buffalo_base_rate}
                        onChange={(e) => handleSettingChange('buffalo_base_rate', e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 focus:outline-none focus:border-rose-500 text-center shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Standard FAT (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={settings.buffalo_standard_fat}
                        onChange={(e) => handleSettingChange('buffalo_standard_fat', e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-805 focus:outline-none focus:border-rose-500 text-center shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Standard SNF (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={settings.buffalo_standard_snf}
                        onChange={(e) => handleSettingChange('buffalo_standard_snf', e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-805 focus:outline-none focus:border-rose-500 text-center shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl space-y-4 lg:col-span-2">
                  <h3 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100 flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-rose-600" />
                    Deviation Pricing Coefficients
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-semibold">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">FAT Deviation Scale (₹ per 1%)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={settings.fat_deviation_rate}
                        onChange={(e) => handleSettingChange('fat_deviation_rate', e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-rose-500 shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">SNF Deviation Scale (₹ per 1%)</label>
                      <input
                        type="number"
                        step="0.1"
                        required
                        value={settings.snf_deviation_rate}
                        onChange={(e) => handleSettingChange('snf_deviation_rate', e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-rose-500 shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-md shadow-rose-500/10 transition flex items-center gap-2"
                    >
                      <Settings className="w-4.5 h-4.5" /> Save Pricing Matrix
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {activeAdminTab === 'quality' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Lab Bounds & Safety Parameters</h2>
                <p className="text-xs text-slate-500 font-semibold">Configure thresholds for chemical panel verification, temperature logs, and acidity metrics.</p>
              </div>

              <form onSubmit={saveSettings} className="glass-panel p-6 rounded-2xl space-y-6 max-w-3xl">
                <h3 className="text-sm font-bold text-slate-900 pb-2.5 border-b border-slate-100 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-rose-600" />
                  Quality Safety Limits
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-semibold">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Minimum Acidity (pH)</label>
                    <input
                      type="number"
                      step="0.05"
                      required
                      value={settings.ph_min}
                      onChange={(e) => handleSettingChange('ph_min', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-rose-500 text-center shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Maximum Acidity (pH)</label>
                    <input
                      type="number"
                      step="0.05"
                      required
                      value={settings.ph_max}
                      onChange={(e) => handleSettingChange('ph_max', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-rose-500 text-center shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Minimum MBRT (Hours)</label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={settings.mbrt_min}
                      onChange={(e) => handleSettingChange('mbrt_min', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-rose-500 text-center shadow-sm"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <div className="max-w-md font-semibold">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Cold Chain Warning Limit (°C)</label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={settings.temp_warning_threshold}
                      onChange={(e) => handleSettingChange('temp_warning_threshold', e.target.value)}
                      className="w-40 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-rose-500 text-center shadow-sm"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-md shadow-rose-500/10 transition flex items-center gap-2"
                  >
                    <Settings className="w-4.5 h-4.5" /> Save Quality Thresholds
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeAdminTab === 'operators' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">System Operator Accounts & Roles</h2>
                <p className="text-xs text-slate-500 font-semibold">View logged-in operators, suspend credentials, or enroll new dairy operators.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="glass-panel p-6 rounded-2xl h-fit">
                  <h3 className="text-sm font-bold text-slate-900 pb-2.5 border-b border-slate-100 mb-4 flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-rose-600" />
                    Enroll Access Operator
                  </h3>

                  <form onSubmit={handleAddOperator} className="space-y-4 font-semibold">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Roy Jenkins"
                        value={newOpName}
                        onChange={(e) => setNewOpName(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:border-rose-500 shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Operator ID / Username</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. roy_qc"
                        value={newOpUsername}
                        onChange={(e) => setNewOpUsername(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:border-rose-500 shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Assigned Role</label>
                      <select
                        value={newOpRole}
                        onChange={(e) => setNewOpRole(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:border-rose-500 shadow-sm"
                      >
                        <option value="QC Inspector">QC Inspector</option>
                        <option value="Lab Technician">Lab Technician</option>
                        <option value="Logistics Manager">Logistics Manager</option>
                        <option value="Accounts Auditor">Accounts Auditor</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-md transition"
                    >
                      Authorize Operator
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-2 glass-panel rounded-2xl overflow-hidden flex flex-col justify-between">
                  <div className="p-6">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <Activity className="w-5 h-5 text-rose-600" />
                      Active Access Registry
                    </h3>
                  </div>

                  <div className="overflow-x-auto flex-1 mt-2 border-t border-slate-100">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                          <th className="px-6 py-4">Operator Name</th>
                          <th className="px-6 py-4">Username</th>
                          <th className="px-6 py-4">Assigned Role</th>
                          <th className="px-6 py-4 text-center">Status</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                        {operators.map((op) => (
                          <tr key={op.id} className="hover:bg-slate-50/50 transition">
                            <td className="px-6 py-4 font-bold text-slate-900">{op.name}</td>
                            <td className="px-6 py-4 text-slate-500">@{op.username}</td>
                            <td className="px-6 py-4 font-bold text-rose-600">{op.role}</td>
                            <td className="px-6 py-4 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                                op.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
                              }`}>
                                {op.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button
                                disabled={op.username === 'admin'}
                                onClick={() => toggleOperatorStatus(op.id)}
                                className={`px-2.5 py-1 rounded text-[10px] font-bold border transition ${
                                  op.status === 'Active' 
                                    ? 'text-rose-600 border-rose-200 hover:bg-rose-50' 
                                    : 'text-emerald-600 border-emerald-200 hover:bg-emerald-50'
                                }`}
                              >
                                {op.status === 'Active' ? 'Suspend' : 'Activate'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeAdminTab === 'database' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Database Diagnostics & Maintenance</h2>
                <p className="text-xs text-slate-500 font-semibold">Perform maintenance tasks, wipe SQLite database files, or restore mock configurations.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
                <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                      <RefreshCw className="w-5 h-5 text-rose-600" />
                      Restore Seed Mock Parameters
                    </h3>
                    <p className="text-slate-500 text-xs mt-2.5 leading-relaxed font-semibold">
                      This operation rebuilds the database tables and populates them with standard, system-ready mock datasets. Useful if you want to demonstrate operational workflows (procurements, routes, laboratory panels) to stakeholders.
                    </p>
                  </div>
                  
                  <button
                    disabled={isResetting}
                    onClick={handleResetDatabase}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition duration-300 flex items-center justify-center gap-2 disabled:bg-slate-100 disabled:text-slate-400"
                  >
                    {isResetting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" /> Processing Reset...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-4 h-4" /> Reseed Database
                      </>
                    )}
                  </button>
                </div>

                <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between border-rose-350 space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-2.5 border-b border-slate-100">
                      <Trash2 className="w-5 h-5 text-rose-600" />
                      Hard Reset Database (Wipe All Records)
                    </h3>
                    <p className="text-rose-600 text-xs mt-2.5 leading-relaxed font-semibold">
                      WARNING: This is a destructive operation. Running this command will clear all farmer details, subscriptions, ledger entries, and transaction history. There is no confirmation rollback.
                    </p>
                  </div>

                  <button
                    disabled={isResetting}
                    onClick={handleResetDatabase}
                    className="w-full py-3.5 bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-600 font-bold rounded-xl transition duration-300 flex items-center justify-center gap-2 disabled:opacity-30"
                  >
                    <Trash2 className="w-4 h-4" /> Purge System Tables
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className={`px-5 py-3 rounded-xl shadow-xl text-xs font-bold text-white border flex items-center gap-2 ${
            toast.type === 'error' ? 'bg-rose-600 border-rose-500' :
            toast.type === 'warning' ? 'bg-amber-600 border-amber-500' : 'bg-blue-600 border-blue-500'
          }`}>
            <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminApp;
