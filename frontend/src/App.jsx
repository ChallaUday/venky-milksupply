import React, { useState, useEffect } from 'react';
import Home from './pages/showcase/Home';
import About from './pages/showcase/About';
import Services from './pages/showcase/Services'; // Explore Tech Specs page
import Products from './pages/showcase/Products';
import SubscriptionPlans from './pages/showcase/SubscriptionPlans';
import DeliveryAreas from './pages/showcase/DeliveryAreas';
import Blog from './pages/showcase/Blog';
import FAQ from './pages/showcase/FAQ';
import Contact from './pages/showcase/Contact';
import Login from './pages/Login';
import Register from './pages/Register';

// Dashboards
import CustomerDashboard from './pages/CustomerDashboard';
import VendorDashboard from './pages/VendorDashboard';
import DeliveryDashboard from './pages/DeliveryDashboard';
import AdminApp from './pages/admin/AdminApp';

import { LogOut, User, Activity, AlertCircle, Settings, Clock } from 'lucide-react';

const App = () => {
  const [path, setPath] = useState(window.location.pathname);
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState(null);
  const [liveTime, setLiveTime] = useState(new Date().toLocaleTimeString());
  const [liveTemp, setLiveTemp] = useState(3.8);

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('milkflow_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const handleLocationChange = () => {
      setPath(window.location.pathname);
    };
    
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Live ticking clock & mock telemetry stream
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveTime(new Date().toLocaleTimeString());
      // Fluctuate temperature slightly
      setLiveTemp(prev => {
        const delta = (Math.random() - 0.5) * 0.2;
        const nextTemp = prev + delta;
        return Number(Math.max(3.5, Math.min(4.5, nextTemp)).toFixed(2));
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const navigate = (to) => {
    window.history.pushState({}, '', to);
    setPath(to);
    window.scrollTo(0, 0);
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('milkflow_token');
    localStorage.removeItem('milkflow_user');
    setUser(null);
    showToast('Logged out successfully');
    navigate('/');
  };

  // Quick switch role (Dev helper widget)
  const quickSwitchRole = (role) => {
    const mockUsers = {
      'Admin': { id: 'admin', name: 'Admin Root', email: 'admin@milkflow.com', role: 'Admin', walletBalance: 0 },
      'Customer': { id: 'cust1', name: 'Sunita Rao', email: 'customer@milkflow.com', role: 'Customer', walletBalance: 250.00 },
      'Vendor': { id: 'vendor1', name: 'Suresh Patil', email: 'vendor@milkflow.com', role: 'Vendor', walletBalance: 0 },
      'Delivery Partner': { id: 'deliv1', name: 'Sandeep Singh', email: 'delivery@milkflow.com', role: 'Delivery Partner', walletBalance: 0 }
    };
    const selected = mockUsers[role];
    localStorage.setItem('milkflow_user', JSON.stringify(selected));
    setUser(selected);
    showToast(`Switched workspace to: ${role}`);
    navigate('/dashboard');
  };

  const isPanelDashboard = path === '/dashboard';

  return (
    <div className="bg-[#F8FAFC] text-slate-800 min-h-screen flex flex-col justify-between select-none">
      
      {/* Dev Environment Helper Banner */}
      <div className="bg-blue-600 text-white px-6 py-2 text-[10px] font-extrabold flex flex-wrap items-center justify-between gap-3 shadow-md z-50">
        <span className="flex items-center gap-1.5 uppercase tracking-wider">
          <Activity className="w-4 h-4 animate-status-pulse text-sky-200" />
          MilkFlow Smart Sandbox Node (Active)
        </span>
        <div className="flex items-center gap-2">
          <span className="uppercase tracking-widest text-[9px] text-sky-200">Demonstration Role Switcher:</span>
          {['Customer', 'Vendor', 'Delivery Partner', 'Admin'].map(r => (
            <button
              key={r}
              onClick={() => quickSwitchRole(r)}
              className="px-2.5 py-1 bg-white/10 hover:bg-white/20 border border-white/20 rounded font-bold transition text-[9px] uppercase tracking-wider"
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Premium Sticky Navigation Navbar (Only show outside panel dashboards) */}
      {!isPanelDashboard && (
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center text-xs font-bold shadow-sm">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/')}>
            <span className="text-xl">🥛</span>
            <span className="font-extrabold text-sm text-slate-900 tracking-widest">MILK<span className="text-blue-600">FLOW</span></span>
          </div>
          
          <nav className="hidden lg:flex items-center gap-6 text-slate-500">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About' },
              { to: '/products', label: 'Products' },
              { to: '/plans', label: 'Plans' },
              { to: '/areas', label: 'Delivery Zones' },
              { to: '/blog', label: 'Blog' },
              { to: '/faq', label: 'FAQ' },
              { to: '/contact', label: 'Contact' }
            ].map(lnk => (
              <button 
                key={lnk.to}
                onClick={() => navigate(lnk.to)} 
                className={`transition font-bold hover:text-slate-900 ${path === lnk.to ? 'text-blue-600' : ''}`}
              >
                {lnk.label}
              </button>
            ))}
          </nav>
          
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <button 
                  onClick={() => navigate('/dashboard')} 
                  className="px-3.5 py-1.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-600 text-[10px] font-bold uppercase rounded-lg tracking-wider transition flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5" /> Dashboard
                </button>
                <button 
                  onClick={handleLogout} 
                  className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-250 text-rose-600 text-[10px] font-bold uppercase rounded-lg tracking-wider transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => navigate('/login')} 
                  className="px-3.5 py-1.5 bg-transparent border border-slate-200 hover:bg-slate-50 text-slate-700 text-[10px] font-bold uppercase rounded-lg tracking-wider transition"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => navigate('/register')} 
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold uppercase rounded-lg tracking-wider transition shadow-sm"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </header>
      )}

      {/* Main View Router */}
      <main className="flex-1 bg-[#F8FAFC]">
        {path === '/' && <Home navigate={navigate} />}
        {path === '/about' && <About navigate={navigate} />}
        {path === '/services' && <Services />}
        {path === '/products' && <Products onSubscribe={(p) => { navigate('/login'); showToast('Please log in to subscribe'); }} />}
        {path === '/plans' && <SubscriptionPlans onSelectPlan={(p) => { navigate('/login'); showToast('Please log in to select plan'); }} />}
        {path === '/areas' && <DeliveryAreas />}
        {path === '/blog' && <Blog />}
        {path === '/faq' && <FAQ />}
        {path === '/contact' && <Contact />}
        {path === '/login' && <Login navigate={navigate} onLoginSuccess={(u) => setUser(u)} />}
        {path === '/register' && <Register navigate={navigate} onRegisterSuccess={(u) => setUser(u)} />}
        
        {path === '/dashboard' && (
          user ? (
            user.role === 'Admin' ? <AdminApp navigate={navigate} /> :
            user.role === 'Vendor' ? <VendorDashboard user={user} showToast={showToast} /> :
            user.role === 'Delivery Partner' ? <DeliveryDashboard user={user} showToast={showToast} /> :
            <CustomerDashboard user={user} showToast={showToast} />
          ) : (
            <Login navigate={navigate} onLoginSuccess={(u) => setUser(u)} />
          )
        )}

        {/* Fallback to Home if unknown path */}
        {path !== '/' && path !== '/about' && path !== '/services' && path !== '/products' && path !== '/plans' && path !== '/areas' && path !== '/blog' && path !== '/faq' && path !== '/contact' && path !== '/login' && path !== '/register' && path !== '/dashboard' && (
          <Home navigate={navigate} />
        )}
      </main>

      {/* Premium Footer (Only show outside panel dashboards) */}
      {!isPanelDashboard && (
        <footer className="border-t border-slate-200 bg-white/60 px-6 py-5 flex flex-col md:flex-row justify-between items-center text-slate-400 text-[10px] font-semibold gap-3 shadow-inner">
          <div className="flex items-center gap-1.5 text-slate-500">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span>© 2026 MilkFlow Smart Cooperative Vendor Network. All rights reserved.</span>
          </div>

          {/* Real-time ticking indicators */}
          <div className="flex items-center gap-4 text-[10px] text-slate-500 font-bold">
            <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              Live Time: <span className="text-slate-800">{liveTime}</span>
            </span>
            <span className="flex items-center gap-1 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 text-blue-700">
              <span>❄️</span>
              Cold Chain: <span className="text-blue-900">{liveTemp}°C</span>
            </span>
            <span className="flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 text-emerald-700">
              <span>⚡</span>
              Node: <span className="text-emerald-950">Active</span>
            </span>
          </div>
        </footer>
      )}

      {/* Toast Notification Panel */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className={`px-5 py-3 rounded-xl shadow-xl text-xs font-bold text-white border flex items-center gap-2 ${
            toast.type === 'error' ? 'bg-rose-600 border-rose-500' :
            toast.type === 'warning' ? 'bg-amber-600 border-amber-500' : 'bg-blue-600 border-blue-500'
          }`}>
            <span>🥛</span>
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
