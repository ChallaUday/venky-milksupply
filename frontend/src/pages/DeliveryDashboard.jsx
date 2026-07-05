import React, { useState, useEffect } from 'react';
import { Truck, Check, AlertTriangle, CloudLightning, MapPin, Calendar, Clock } from 'lucide-react';

const DeliveryDashboard = ({ user, showToast }) => {
  const [deliveries, setDeliveries] = useState([]);
  const [isOffline, setIsOffline] = useState(false);
  const [routeFilter, setRouteFilter] = useState('Route A (North)');

  useEffect(() => {
    fetchDeliveries();
  }, []);

  const fetchDeliveries = async () => {
    try {
      const res = await fetch('/api/deliveries');
      const data = await res.json();
      setDeliveries(data);
    } catch (err) {
      setIsOffline(true);
      // Sandbox fallback data:
      const localDels = localStorage.getItem('lf_deliveries');
      if (localDels) {
        setDeliveries(JSON.parse(localDels));
      } else {
        const dummy = [
          { id: 1, customerName: 'Sunita Rao', address: 'Apartment 4B, Skyview Towers', route: 'Route A (North)', milkType: 'Fresh Cow Milk', scheduledQty: 2.0, status: 'Pending', notes: '' },
          { id: 2, customerName: 'Deepa Nair', address: 'Flat 102, Orchid Residency', route: 'Route A (North)', milkType: 'Skimmed Diet Milk', scheduledQty: 1.0, status: 'Pending', notes: '' },
          { id: 3, customerName: 'Amit Verma', address: 'House 56, Sector 12', route: 'Route C (East)', milkType: 'Whole Cream Milk', scheduledQty: 3.0, status: 'Pending', notes: '' }
        ];
        setDeliveries(dummy);
        localStorage.setItem('lf_deliveries', JSON.stringify(dummy));
      }
    }
  };

  const handleUpdateStatus = async (id, status, notes = '', tempLog = 4.0) => {
    try {
      const res = await fetch(`/api/deliveries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, quantityDelivered: status === 'Delivered' ? 2.0 : 0, notes, tempLog })
      });
      if (res.ok) {
        showToast(`Delivery status updated: ${status}`);
        fetchDeliveries();
      }
    } catch (err) {
      const updated = deliveries.map(d => d.id === id ? { ...d, status, notes, tempLog } : d);
      setDeliveries(updated);
      localStorage.setItem('lf_deliveries', JSON.stringify(updated));
      showToast(`Status updated: ${status} offline`);
    }
  };

  const filtered = deliveries.filter(d => d.route === routeFilter);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 text-xs font-semibold text-slate-800 space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-3xl flex justify-between items-center relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl"></div>
        <div className="flex items-center gap-4 relative z-10">
          <div className="bg-blue-50 p-3.5 rounded-2xl border border-blue-100 shadow-sm text-blue-600">
            <Truck className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Delivery Manifest</h1>
            <p className="text-slate-500 font-semibold text-xs mt-1">Logged in partner: {user.name} • Route: {routeFilter}</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          {['Route A (North)', 'Route C (East)'].map(r => (
            <button
              key={r}
              onClick={() => setRouteFilter(r)}
              className={`px-4 py-2 border rounded-xl font-bold transition ${
                routeFilter === r 
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                  : 'bg-white border-slate-200 text-slate-655 hover:bg-slate-50 text-slate-600'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Deliveries list */}
      <div className="glass-panel rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-900">Today's Scheduled Doorstep Log</h3>
          <span className="text-[10px] bg-blue-50 text-blue-600 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            Active: {filtered.length} Drops
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-8 text-center text-slate-450 text-slate-400">
            No deliveries allocated to this route segment today.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map(del => (
              <div key={del.id} className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-slate-50/50 transition">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{del.customerName}</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">({del.milkType})</span>
                  </div>
                  
                  <div className="flex items-center gap-3.5 text-slate-550 text-slate-500 font-medium">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-blue-600" /> {del.address}</span>
                    <span className="flex items-center gap-1"><CloudLightning className="w-3.5 h-3.5 text-indigo-500" /> Quantity Scheduled: {del.scheduledQty} L</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {del.status === 'Pending' ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleUpdateStatus(del.id, 'Delivered', 'Delivered at doorstep bag', 3.8)}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-sm transition flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" /> Mark Delivered
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(del.id, 'Skipped', 'Client requested skip', 4.0)}
                        className="px-3.5 py-2 bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-600 font-bold rounded-xl transition"
                      >
                        Skip Drop
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-xl text-[10px] font-extrabold uppercase border ${
                        del.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
                      }`}>
                        {del.status}
                      </span>
                      {del.tempLog && (
                        <span className="text-[10px] text-slate-400 font-semibold bg-slate-100 px-2 py-1 rounded-lg">
                          Temp: {del.tempLog}°C
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryDashboard;
