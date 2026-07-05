import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Thermometer, Droplet, CheckCircle, 
  AlertTriangle, DollarSign, ArrowUpRight, ArrowDownRight 
} from 'lucide-react';

const Dashboard = ({ stats }) => {
  const data = stats || {
    farmers: 4,
    customers: 5,
    todayCollection: { quantity: 151.0, avgFat: 5.2, avgSnf: 8.8, growth: 8.2 },
    deliveries: { total: 4, completed: 3, rate: 75 },
    finances: { revenue: 21500.0, payouts: 16800.0, netProfit: 4700.0 },
    coldStorageTemp: 3.8,
    trends: [
      { date: '06-29', procured: 130, delivered: 125 },
      { date: '06-30', procured: 145, delivered: 140 },
      { date: '07-01', procured: 120, delivered: 115 },
      { date: '07-02', procured: 150, delivered: 142 },
      { date: '07-03', procured: 135, delivered: 130 },
      { date: '07-04', procured: 140, delivered: 135 },
      { date: '07-05', procured: 151, delivered: 145 }
    ]
  };

  const alertLevel = data.coldStorageTemp > 4.5 ? 'critical' : data.coldStorageTemp > 4.0 ? 'warning' : 'optimal';

  return (
    <div className="space-y-6 animate-fade-in text-xs font-semibold text-slate-800">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Vendor Terminal</h2>
          <p className="text-xs text-slate-500 font-semibold">Real-time procurement, logistics, and quality monitoring dashboard.</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">LIVE SYNC ACTIVE</span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Procurement */}
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group transition-all duration-300 glow-card-blue">
          <div className="absolute top-0 right-0 p-6 opacity-[0.02] group-hover:opacity-[0.06] group-hover:scale-110 transition-all duration-300">
            <Droplet className="w-24 h-24 text-blue-500" />
          </div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Milk Collected Today</span>
            <div className="bg-blue-50 p-2 rounded-lg border border-blue-100">
              <Droplet className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{data.todayCollection.quantity}</span>
            <span className="text-xs font-bold text-slate-400">Liters</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold">
            {data.todayCollection.growth >= 0 ? (
              <span className="text-emerald-600 flex items-center gap-0.5 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                <TrendingUp className="w-3.5 h-3.5" /> +{data.todayCollection.growth}%
              </span>
            ) : (
              <span className="text-rose-600 flex items-center gap-0.5 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-100">
                <TrendingDown className="w-3.5 h-3.5" /> {data.todayCollection.growth}%
              </span>
            )}
            <span className="text-slate-400">vs yesterday</span>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between text-[11px] text-slate-500">
            <span>Avg FAT: <strong className="text-slate-900 font-bold">{data.todayCollection.avgFat}%</strong></span>
            <span>Avg SNF: <strong className="text-slate-900 font-bold">{data.todayCollection.avgSnf}%</strong></span>
          </div>
        </div>

        {/* Card 2: Delivery */}
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group transition-all duration-300 glow-card-emerald">
          <div className="absolute top-0 right-0 p-6 opacity-[0.02] group-hover:opacity-[0.06] group-hover:scale-110 transition-all duration-300">
            <CheckCircle className="w-24 h-24 text-emerald-500" />
          </div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Deliveries Completed</span>
            <div className="bg-emerald-50 p-2 rounded-lg border border-emerald-100">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{data.deliveries.completed}</span>
            <span className="text-xs font-bold text-slate-400">/ {data.deliveries.total} Routes</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div 
              className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${data.deliveries.rate}%` }}
            ></div>
          </div>
          <div className="mt-3 flex justify-between items-center text-[10px] font-bold">
            <span className="text-emerald-600">{data.deliveries.rate}% Dispatch Success</span>
            <span className="text-slate-400">Active Daily</span>
          </div>
        </div>

        {/* Card 3: Finances */}
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group transition-all duration-300 glow-card-amber">
          <div className="absolute top-0 right-0 p-6 opacity-[0.02] group-hover:opacity-[0.06] group-hover:scale-110 transition-all duration-300">
            <DollarSign className="w-24 h-24 text-amber-500" />
          </div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Net Revenue Pool</span>
            <div className="bg-amber-50 p-2 rounded-lg border border-amber-100">
              <DollarSign className="w-5 h-5 text-amber-600" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-3xl font-extrabold text-slate-900 tracking-tight">₹{data.finances.netProfit.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 pt-4 border-t border-slate-100">
            <span className="flex items-center text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded border border-emerald-100"><ArrowUpRight className="w-3.5 h-3.5" /> ₹{data.finances.revenue.toLocaleString('en-IN')} Sales</span>
            <span className="flex items-center text-rose-600 bg-rose-50 px-1 py-0.5 rounded border border-rose-100"><ArrowDownRight className="w-3.5 h-3.5" /> ₹{data.finances.payouts.toLocaleString('en-IN')} Payout</span>
          </div>
        </div>

        {/* Card 4: Cold Storage Temperature */}
        <div className={`glass-panel p-6 rounded-2xl relative overflow-hidden group transition-all duration-300 ${
          alertLevel === 'critical' ? 'border-rose-300 bg-rose-50/50 shadow-sm' : 
          alertLevel === 'warning' ? 'border-amber-300 bg-amber-50/50 shadow-sm' : 'glow-card-blue'
        }`}>
          <div className="absolute top-0 right-0 p-6 opacity-[0.02] group-hover:opacity-[0.06] group-hover:scale-110 transition-all duration-300">
            <Thermometer className="w-24 h-24 text-blue-500" />
          </div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Cold Chain Chamber</span>
            <div className={`p-2 rounded-lg border ${
              alertLevel === 'critical' ? 'bg-rose-100 border-rose-200' : 
              alertLevel === 'warning' ? 'bg-amber-100 border-amber-200' : 'bg-blue-50 border-blue-100'
            }`}>
              <Thermometer className={`w-5 h-5 ${
                alertLevel === 'critical' ? 'text-rose-600 animate-pulse' : 
                alertLevel === 'warning' ? 'text-amber-600' : 'text-blue-600'
              }`} />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{data.coldStorageTemp}°C</span>
          </div>
          <div className="mt-3 flex justify-between items-center text-[10px] font-bold">
            <span className={`px-2 py-0.5 rounded text-[10px] ${
              alertLevel === 'critical' ? 'bg-rose-200 text-rose-800' : 
              alertLevel === 'warning' ? 'bg-amber-200 text-amber-800' : 'bg-emerald-100 text-emerald-800'
            }`}>
              {alertLevel === 'critical' ? 'TEMP DANGER CRITICAL' : 
               alertLevel === 'warning' ? 'ELEVATED WARNING' : 'OPTIMAL PRESERVATION'}
            </span>
            <span className="text-slate-400">Chamber #1</span>
          </div>
        </div>

      </div>

      {/* Charts & Graphs Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart 1: Milk Cycle Trend */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Milk Cycle Trend</h3>
              <p className="text-xs text-slate-400 mt-0.5">Milk supply (procured) vs distribution (delivered) daily liters.</p>
            </div>
            <div className="flex gap-4 text-[10px] font-bold">
              <span className="flex items-center gap-1.5 text-blue-600"><span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span> Procured</span>
              <span className="flex items-center gap-1.5 text-emerald-600"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span> Delivered</span>
            </div>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.trends} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" />
                <XAxis dataKey="date" stroke="#94A3B8" style={{ fontSize: 11, fontWeight: 'bold' }} />
                <YAxis stroke="#94A3B8" style={{ fontSize: 11, fontWeight: 'bold' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11 }} 
                  labelStyle={{ color: '#64748B', fontWeight: 'bold' }}
                />
                <Line type="monotone" dataKey="procured" stroke="#2563EB" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="delivered" stroke="#10B981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Quality Index (Fat & SNF Ratio) */}
        <div className="glass-panel p-6 rounded-2xl">
          <div className="mb-6">
            <h3 className="font-bold text-slate-900 text-base">Fat & SNF Quality Index</h3>
            <p className="text-xs text-slate-400 mt-0.5">Purity index and density trends for recent batches.</p>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.trends} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorFat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D97706" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#D97706" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSNF" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" />
                <XAxis dataKey="date" stroke="#94A3B8" style={{ fontSize: 11, fontWeight: 'bold' }} />
                <YAxis stroke="#94A3B8" style={{ fontSize: 11, fontWeight: 'bold' }} />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: 12, fontSize: 11 }} />
                <Area type="monotone" dataKey="procured" name="FAT Quality" stroke="#D97706" fillOpacity={1} fill="url(#colorFat)" />
                <Area type="monotone" dataKey="delivered" name="SNF Ratio" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorSNF)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Bottom Section: Operations Alerts & Live Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alerts panel */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" /> 
                System Warnings & Alerts
              </h3>
              <span className="text-[10px] font-bold bg-amber-50 text-amber-600 px-2 py-0.5 rounded border border-amber-200">2 ATTENTIONS REQUIRED</span>
            </div>
            
            <div className="space-y-3">
              {/* Alert 1 */}
              <div className="flex gap-3.5 p-3.5 rounded-xl bg-amber-50/50 border border-amber-200 text-xs font-semibold">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Route B Temperature Warning</h4>
                  <p className="text-slate-500 text-[11px] mt-1 font-semibold">Delivery vehicle #2 reports inside temperature of 5.1°C (Optimal: &lt;4.5°C). Dispatcher contacted.</p>
                  <span className="text-[10px] text-slate-400 block mt-1.5">15 minutes ago</span>
                </div>
              </div>

              {/* Alert 2 */}
              <div className="flex gap-3.5 p-3.5 rounded-xl bg-rose-50/50 border border-rose-200 text-xs font-semibold">
                <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Farmer Rajesh Kumar - Low SNF Grade Logged</h4>
                  <p className="text-slate-500 text-[11px] mt-1 font-semibold">Morning batch logged SNF of 7.9% which is lower than the accepted Cow milk threshold of 8.5%.</p>
                  <span className="text-[10px] text-slate-400 block mt-1.5">2 hours ago</span>
                </div>
              </div>
            </div>
          </div>
          <button className="w-full mt-4 text-center py-2.5 bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 rounded-xl transition border border-slate-200">
            Acknowledge & Clear Resolved Alerts
          </button>
        </div>

        {/* Live logs */}
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="font-bold text-slate-900 text-base mb-4">Operations Console Log</h3>
          <div className="space-y-4 max-h-[250px] overflow-y-auto text-xs font-mono pr-2">
            <div className="flex justify-between text-slate-500 border-b border-slate-100 pb-2">
              <span>[14:15:30] Logged 48.0L Cow milk from Farmer Rajesh Kumar (FAT: 4.3%, SNF: 8.6%)</span>
              <span className="text-emerald-600 font-bold">SUCCESS</span>
            </div>
            <div className="flex justify-between text-slate-500 border-b border-slate-100 pb-2">
              <span>[13:45:00] Cold chain container #1 core temperature reading at 3.8°C</span>
              <span className="text-blue-600 font-bold">INFO</span>
            </div>
            <div className="flex justify-between text-slate-500 border-b border-slate-100 pb-2">
              <span>[12:20:10] Dispatched Route C (East) to Delivery Agent Sandeep (Liters: 45.0)</span>
              <span className="text-indigo-600 font-bold">DISPATCHED</span>
            </div>
            <div className="flex justify-between text-slate-500 border-b border-slate-100 pb-2">
              <span>[11:05:00] Logged lab test: pH level 6.6, Adulteration negative for batch #12</span>
              <span className="text-emerald-600 font-bold">PASS</span>
            </div>
            <div className="flex justify-between text-slate-500 border-b border-slate-100 pb-2">
              <span>[09:12:00] Generated payout slip #F-2940 for Farmer Suresh Patil: ₹3,720.00</span>
              <span className="text-amber-600 font-bold">PAID</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
