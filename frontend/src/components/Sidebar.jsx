import React from 'react';
import { 
  LayoutDashboard, 
  ClipboardList, 
  Users, 
  Truck, 
  ShieldAlert, 
  DollarSign, 
  UserCheck 
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'procurement', label: 'Milk Collection', icon: ClipboardList },
    { id: 'farmers', label: 'Farmers', icon: UserCheck },
    { id: 'subscriptions', label: 'Subscriptions', icon: Users },
    { id: 'logistics', label: 'Delivery & Routes', icon: Truck },
    { id: 'quality', label: 'Quality Lab (QC)', icon: ShieldAlert },
    { id: 'finance', label: 'Finance & Payouts', icon: DollarSign },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between h-screen sticky top-0">
      <div>
        {/* Logo Section (Clickable back to Showcase) */}
        <div 
          onClick={() => {
            window.history.pushState({}, '', '/');
            window.dispatchEvent(new PopStateEvent('popstate'));
          }}
          className="flex items-center gap-3 px-6 py-6 border-b border-slate-200 cursor-pointer hover:bg-slate-50 transition duration-150"
          title="Back to Showcase Home"
        >
          <div className="bg-blue-50 p-2.5 rounded-xl border border-blue-100">
            <span className="text-2xl">🥛</span>
          </div>
          <div>
            <h1 className="font-extrabold text-lg text-slate-900 tracking-wider">LACTO<span className="text-blue-600">FLOW</span></h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Smart Dairy OS</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="px-4 py-6 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 group ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10 border border-blue-500/20'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-600'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer System Info */}
      <div className="p-4 m-4 bg-slate-50 rounded-xl border border-slate-200">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-xs font-bold text-slate-700">SYSTEM STABLE</span>
        </div>
        <p className="text-[10px] text-slate-400 font-medium mb-3">LactoFlow Node v1.0.4</p>
        
        <button
          onClick={() => {
            window.history.pushState({}, '', '/admin');
            window.dispatchEvent(new PopStateEvent('popstate'));
          }}
          className="w-full py-2 bg-rose-50 hover:bg-rose-100/70 border border-rose-200 text-rose-600 text-[10px] font-extrabold uppercase rounded-lg tracking-wider transition duration-150 flex items-center justify-center gap-1.5"
        >
          🔐 Admin Control Panel
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
