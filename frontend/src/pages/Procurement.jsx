import React, { useState } from 'react';
import { calculateMilkRate } from '../mockData';
import { Droplet, Plus, Calendar } from 'lucide-react';

const Procurement = ({ farmers, procurements, addProcurement }) => {
  const [farmerId, setFarmerId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [fat, setFat] = useState('4.0');
  const [snf, setSnf] = useState('8.5');
  const [clr, setClr] = useState('28');
  const [temp, setTemp] = useState('4.0');
  const [shift, setShift] = useState('Morning');

  const selectedFarmer = farmers.find(f => f.id === parseInt(farmerId));
  const currentRate = selectedFarmer ? calculateMilkRate(selectedFarmer.cattle_type, parseFloat(fat), parseFloat(snf)) : 0;
  const currentTotal = currentRate * parseFloat(quantity || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!farmerId || !quantity) return;

    addProcurement({
      farmer_id: parseInt(farmerId),
      farmer_name: selectedFarmer.name,
      cattle_type: selectedFarmer.cattle_type,
      quantity: parseFloat(quantity),
      fat: parseFloat(fat),
      snf: parseFloat(snf),
      clr: parseFloat(clr),
      temperature: parseFloat(temp),
      shift,
      rate_per_liter: currentRate,
      total_price: Number(currentTotal.toFixed(2))
    });

    // Reset Form
    setQuantity('');
    setFat('4.0');
    setSnf('8.5');
    setClr('28');
    setTemp('4.0');
  };

  return (
    <div className="space-y-6 animate-fade-in text-xs font-semibold text-slate-800">
      {/* Tab Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Milk Collection Logs</h2>
        <p className="text-xs text-slate-500 font-semibold">Log dairy procurement from local farmers with dynamic FAT/SNF pricing algorithms.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Logger Form */}
        <div className="glass-panel p-6 rounded-2xl h-fit">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-blue-600" />
            Log Collection Batch
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Farmer Select */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Select Farmer</label>
              <select
                required
                value={farmerId}
                onChange={(e) => {
                  setFarmerId(e.target.value);
                  const fObj = farmers.find(f => f.id === parseInt(e.target.value));
                  if (fObj) {
                    setFat(fObj.cattle_type === 'Cow' ? '4.0' : '6.5');
                    setSnf(fObj.cattle_type === 'Cow' ? '8.5' : '9.0');
                  }
                }}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 font-semibold shadow-sm"
              >
                <option value="">-- Choose Farmer --</option>
                {farmers.filter(f => f.status === 'Active').map(f => (
                  <option key={f.id} value={f.id}>{f.name} ({f.cattle_type})</option>
                ))}
              </select>
            </div>

            {/* Quantity and Shift */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Liters (L)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  placeholder="0.0"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 font-semibold shadow-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Shift</label>
                <select
                  value={shift}
                  onChange={(e) => setShift(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 font-semibold shadow-sm"
                >
                  <option value="Morning">Morning</option>
                  <option value="Evening">Evening</option>
                </select>
              </div>
            </div>

            {/* Fat and SNF Sliders */}
            <div className="space-y-3 pt-2">
              <div>
                <div className="flex justify-between text-[10px] font-bold uppercase mb-1">
                  <span className="text-slate-500">FAT Percentage</span>
                  <span className="text-amber-600 font-extrabold">{fat}%</span>
                </div>
                <input
                  type="range"
                  min="3.0"
                  max="10.0"
                  step="0.1"
                  value={fat}
                  onChange={(e) => setFat(e.target.value)}
                  className="w-full accent-amber-500 h-1 bg-slate-200 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-bold uppercase mb-1">
                  <span className="text-slate-500">SNF Percentage</span>
                  <span className="text-indigo-600 font-extrabold">{snf}%</span>
                </div>
                <input
                  type="range"
                  min="7.0"
                  max="11.0"
                  step="0.1"
                  value={snf}
                  onChange={(e) => setSnf(e.target.value)}
                  className="w-full accent-indigo-500 h-1 bg-slate-200 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* CLR and Temperature */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">CLR (Lactometer)</label>
                <input
                  type="number"
                  min="20"
                  max="40"
                  value={clr}
                  onChange={(e) => setClr(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 font-semibold shadow-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Temperature (°C)</label>
                <input
                  type="number"
                  step="0.1"
                  value={temp}
                  onChange={(e) => setTemp(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 font-semibold shadow-sm"
                />
              </div>
            </div>

            {/* Dynamic Price Display */}
            {selectedFarmer && (
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500">Base Rate:</span>
                  <span className="text-slate-900 font-extrabold">₹{selectedFarmer.cattle_type === 'Cow' ? '45.00' : '60.00'}/L</span>
                </div>
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500">Quality Adjusted Rate:</span>
                  <span className="text-blue-600 font-extrabold">₹{currentRate.toFixed(2)}/L</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold pt-2 border-t border-slate-100">
                  <span className="text-slate-900">Total Payout:</span>
                  <span className="text-emerald-600">₹{currentTotal.toFixed(2)}</span>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={!farmerId || !quantity}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 disabled:border-transparent text-white rounded-xl text-sm font-bold shadow-md shadow-blue-500/10 transition duration-300 flex items-center justify-center gap-2"
            >
              <Droplet className="w-4 h-4" /> Save Procurement Log
            </button>
          </form>
        </div>

        {/* Procurement Table Ledger */}
        <div className="lg:col-span-2 glass-panel rounded-2xl flex flex-col justify-between overflow-hidden">
          <div className="p-6 pb-2">
            <h3 className="text-base font-bold text-slate-900 mb-1.5 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-slate-400" />
              Collection Ledger
            </h3>
            <p className="text-xs text-slate-500 font-semibold">List of all recent milk collections from local farmers.</p>
          </div>

          <div className="overflow-x-auto flex-1 mt-4">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Farmer</th>
                  <th className="px-6 py-4">Shift/Date</th>
                  <th className="px-6 py-4 text-right">Quantity</th>
                  <th className="px-6 py-4 text-center">Quality (FAT/SNF)</th>
                  <th className="px-6 py-4 text-right">Rate/L</th>
                  <th className="px-6 py-4 text-right">Total Price</th>
                  <th className="px-6 py-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {procurements.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50 transition duration-150">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{log.farmer_name}</div>
                      <div className="text-[10px] text-slate-400 font-bold">{log.cattle_type} Milk</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{log.shift}</div>
                      <div className="text-[10px] text-slate-400 font-bold">{log.date}</div>
                    </td>
                    <td className="px-6 py-4 text-right font-extrabold text-slate-900">{log.quantity} L</td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-1.5">
                        <span className="px-1.5 py-0.5 rounded bg-amber-50 border border-amber-100 text-amber-600 text-[10px] font-bold">F: {log.fat}%</span>
                        <span className="px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-bold">S: {log.snf}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-500">₹{log.rate_per_liter.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-extrabold text-emerald-600">₹{log.total_price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        log.status === 'Paid' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center text-xs font-bold text-slate-500">
            <span>Showing {procurements.length} logs</span>
            <span>Total Liters: <strong className="text-slate-900 font-bold">{procurements.reduce((acc, curr) => acc + curr.quantity, 0).toFixed(1)} L</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Procurement;
