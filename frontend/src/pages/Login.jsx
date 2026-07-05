import React, { useState } from 'react';
import { Lock, Mail, Key, UserPlus } from 'lucide-react';

const Login = ({ navigate, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Authentication failed');

      localStorage.setItem('milkflow_token', data.token);
      localStorage.setItem('milkflow_user', JSON.stringify(data.user));
      onLoginSuccess(data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
      // Fallback sandbox logins for offline use:
      if (email === 'admin@milkflow.com' && password === 'lactoflow2026') {
        const mockUser = { id: 'admin', name: 'Admin Root', email, role: 'Admin', walletBalance: 0 };
        localStorage.setItem('milkflow_user', JSON.stringify(mockUser));
        onLoginSuccess(mockUser);
        navigate('/dashboard');
      } else if (email === 'customer@milkflow.com' && password === 'lactoflow2026') {
        const mockUser = { id: 'cust1', name: 'Sunita Rao', email, role: 'Customer', walletBalance: 250 };
        localStorage.setItem('milkflow_user', JSON.stringify(mockUser));
        onLoginSuccess(mockUser);
        navigate('/dashboard');
      } else if (email === 'vendor@milkflow.com' && password === 'lactoflow2026') {
        const mockUser = { id: 'vendor1', name: 'Suresh Patil', email, role: 'Vendor', walletBalance: 0 };
        localStorage.setItem('milkflow_user', JSON.stringify(mockUser));
        onLoginSuccess(mockUser);
        navigate('/dashboard');
      } else if (email === 'delivery@milkflow.com' && password === 'lactoflow2026') {
        const mockUser = { id: 'deliv1', name: 'Sandeep Singh', email, role: 'Delivery Partner', walletBalance: 0 };
        localStorage.setItem('milkflow_user', JSON.stringify(mockUser));
        onLoginSuccess(mockUser);
        navigate('/dashboard');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-[#F8FAFC] p-4 text-xs font-semibold text-slate-800 animate-fade-in">
      <div className="w-full max-w-md glass-panel p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-50 rounded-full blur-3xl"></div>

        <div className="flex flex-col items-center mb-8 relative z-10">
          <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl mb-3 shadow-sm">
            <Lock className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="font-extrabold text-2xl text-slate-900 tracking-tight">Welcome to MilkFlow</h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Sign in to your Dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          {error && (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 p-3 rounded-xl text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-white border border-slate-200 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-blue-500 shadow-sm text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Password</label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white border border-slate-200 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-blue-500 shadow-sm text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition flex items-center justify-center gap-2"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 text-center relative z-10 text-[10px] text-slate-400">
          <span>New to MilkFlow? </span>
          <button onClick={() => navigate('/register')} className="text-blue-600 font-extrabold hover:underline">Create Account</button>
        </div>

        <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200 relative z-10 text-[9px] text-slate-500 space-y-1">
          <p className="font-bold text-[10px] text-slate-700">Developer Sandbox Logins (password: lactoflow2026):</p>
          <p>• Admin: <span className="font-bold">admin@milkflow.com</span></p>
          <p>• Customer: <span className="font-bold">customer@milkflow.com</span></p>
          <p>• Vendor: <span className="font-bold">vendor@milkflow.com</span></p>
          <p>• Delivery: <span className="font-bold">delivery@milkflow.com</span></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
