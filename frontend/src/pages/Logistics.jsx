import React, { useState } from 'react';
import { Truck, Check, X, Edit2, Play, User } from 'lucide-react';

const Logistics = ({ deliveries, updateDeliveryStatus, generateDeliveries }) => {
  const [editingId, setEditingId] = useState(null);
  const [editQty, setEditQty] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editTemp, setEditTemp] = useState('4.0');

  const routes = [
    { name: 'Route A (North)', agent: 'Sandeep Singh', vehicle: 'MH-12-FE-4502', status: 'In Transit' },
    { name: 'Route B (South)', agent: 'Devanand Rao', vehicle: 'MH-12-EF-9122', status: 'Completed' },
    { name: 'Route C (East)', agent: 'Kiran Patel', vehicle: 'MH-12-XY-1002', status: 'Pending Dispatch' },
  ];

  // Calculate route specific summaries
  const getRouteMetrics = (routeName) => {
    const routeDeliveries = deliveries.filter(d => d.route === routeName);
    const total = routeDeliveries.length;
    const completed = routeDeliveries.filter(d => d.status === 'Delivered' || d.status === 'Modified').length;
    const liters = routeDeliveries.reduce((sum, d) => sum + (d.status === 'Pending' ? d.scheduled_qty : d.quantity_delivered), 0);
    return { total, completed, liters };
  };

  const handleModifySubmit = (id) => {
    updateDeliveryStatus(id, 'Modified', parseFloat(editQty), editNotes, parseFloat(editTemp));
    setEditingId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in text-xs font-semibold text-slate-800">
      {/* Page Title */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Delivery Routes & Logistics</h2>
          <p className="text-xs text-slate-500 font-semibold">Track delivery agents, optimize dispatch routes, and log proof-of-delivery parameters.</p>
        </div>
        <button
          onClick={generateDeliveries}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition duration-300 flex items-center gap-2 shadow-md shadow-blue-500/10"
        >
          <Play className="w-4 h-4 fill-white text-white" />
          Initialize Today's Dispatch
        </button>
      </div>

      {/* Routes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {routes.map((route) => {
          const metrics = getRouteMetrics(route.name);
          return (
            <div key={route.name} className="glass-panel p-6 rounded-2xl relative overflow-hidden group transition-all duration-300 glow-card-blue">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">{route.name}</h3>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">{route.vehicle}</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                  route.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                  route.status === 'In Transit' ? 'bg-blue-50 text-blue-655 border border-blue-100 animate-pulse' : 'bg-slate-50 text-slate-500 border border-slate-200'
                }`}>
                  {route.status}
                </span>
              </div>

              {/* Driver Assignment details */}
              <div className="flex items-center gap-2 text-xs text-slate-700 font-bold mb-4 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                <User className="w-4 h-4 text-blue-500" />
                <span>Driver: <strong className="text-slate-900">{route.agent}</strong></span>
              </div>

              {/* Progress and Liters */}
              <div className="space-y-3 pt-2 border-t border-slate-100 text-xs">
                <div className="flex justify-between text-slate-400 font-bold">
                  <span>Progress:</span>
                  <span className="text-slate-950 font-bold">{metrics.completed} / {metrics.total} Deliveries</span>
                </div>
                <div className="flex justify-between text-slate-400 font-bold">
                  <span>Assigned Load:</span>
                  <span className="text-slate-950 font-bold">{metrics.liters.toFixed(1)} Liters</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Daily Dispatch Logging list */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="p-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Truck className="w-5 h-5 text-slate-400" />
            Agent Dispatcher Console
          </h3>
          <p className="text-xs text-slate-500 mt-1 font-semibold">Log drop-off metrics for customers. Ensures cold chain validation at point-of-sale.</p>
        </div>

        {deliveries.length === 0 ? (
          <div className="p-12 text-center text-slate-400 font-bold bg-slate-50 border-t border-slate-100">
            No active deliveries logged for today. Click "Initialize Today's Dispatch" to generate route manifests.
          </div>
        ) : (
          <div className="overflow-x-auto border-t border-slate-150">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Customer & Route</th>
                  <th className="px-6 py-4 text-center">Scheduled Load</th>
                  <th className="px-6 py-4 text-center">Delivered Load</th>
                  <th className="px-6 py-4 text-center">Cold Chain Log</th>
                  <th className="px-6 py-4">Delivery Notes</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {deliveries.map((delivery) => (
                  <tr key={delivery.id} className="hover:bg-slate-50/50 transition duration-150">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{delivery.customer_name}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{delivery.route}</div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-slate-900">{delivery.scheduled_qty} L</td>
                    <td className="px-6 py-4 text-center font-extrabold text-blue-600">
                      {editingId === delivery.id ? (
                        <input
                          type="number"
                          step="0.1"
                          value={editQty}
                          onChange={(e) => setEditQty(e.target.value)}
                          className="w-16 bg-white border border-slate-200 text-center rounded px-1.5 py-1 text-slate-800 focus:outline-none"
                        />
                      ) : (
                        `${delivery.status === 'Pending' ? '-' : delivery.quantity_delivered} L`
                      )}
                    </td>
                    <td className="px-6 py-4 text-center font-semibold text-slate-700">
                      {editingId === delivery.id ? (
                        <input
                          type="number"
                          step="0.1"
                          value={editTemp}
                          onChange={(e) => setEditTemp(e.target.value)}
                          className="w-14 bg-white border border-slate-200 text-center rounded px-1.5 py-1 text-slate-800 focus:outline-none"
                        />
                      ) : (
                        delivery.temp_log ? (
                          <span className={`flex items-center justify-center gap-1 font-bold ${delivery.temp_log > 4.5 ? 'text-rose-600' : 'text-emerald-600'}`}>
                            {delivery.temp_log}°C
                          </span>
                        ) : '-'
                      )}
                    </td>
                    <td className="px-6 py-4 max-w-[200px] truncate">
                      {editingId === delivery.id ? (
                        <input
                          type="text"
                          value={editNotes}
                          onChange={(e) => setEditNotes(e.target.value)}
                          placeholder="Add modification notes..."
                          className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-800 focus:outline-none"
                        />
                      ) : (
                        delivery.notes || <span className="text-slate-400 font-bold">No comments</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                        delivery.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        delivery.status === 'Skipped' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                        delivery.status === 'Modified' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                        'bg-blue-50 text-blue-600 border border-blue-100 animate-pulse'
                      }`}>
                        {delivery.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {editingId === delivery.id ? (
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleModifySubmit(delivery.id)}
                            className="bg-emerald-650 hover:bg-emerald-700 bg-emerald-600 p-1.5 rounded-lg text-white"
                            title="Confirm"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="bg-slate-100 hover:bg-slate-200 p-1.5 rounded-lg text-slate-500 border border-slate-200"
                            title="Cancel"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex justify-end gap-2">
                          <button
                            disabled={delivery.status !== 'Pending'}
                            onClick={() => updateDeliveryStatus(delivery.id, 'Delivered', delivery.scheduled_qty, 'Delivered successfully', 4.0)}
                            className="bg-emerald-50 hover:bg-emerald-100 disabled:bg-transparent border border-emerald-250 disabled:border-transparent text-emerald-600 disabled:text-slate-300 p-1.5 rounded-lg transition duration-150 shadow-sm"
                            title="Delivered"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            disabled={delivery.status !== 'Pending'}
                            onClick={() => {
                              setEditingId(delivery.id);
                              setEditQty(delivery.scheduled_qty.toString());
                              setEditNotes(delivery.notes);
                              setEditTemp('4.0');
                            }}
                            className="bg-amber-50 hover:bg-amber-100 disabled:bg-transparent border border-amber-250 disabled:border-transparent text-amber-600 disabled:text-slate-300 p-1.5 rounded-lg transition duration-150 shadow-sm"
                            title="Modify Qty"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            disabled={delivery.status !== 'Pending'}
                            onClick={() => updateDeliveryStatus(delivery.id, 'Skipped', 0, 'Customer skipped delivery', null)}
                            className="bg-rose-50 hover:bg-rose-100 disabled:bg-transparent border border-rose-250 disabled:border-transparent text-rose-600 disabled:text-slate-300 p-1.5 rounded-lg transition duration-150 shadow-sm"
                            title="Skip"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Logistics;
