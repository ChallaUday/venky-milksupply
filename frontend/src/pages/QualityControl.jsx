import React, { useState } from 'react';
import { ShieldCheck, AlertOctagon } from 'lucide-react';

const QualityControl = ({ qualityLogs, addQualityLog }) => {
  const [batchType, setBatchType] = useState('Procurement');
  const [refId, setRefId] = useState('');
  const [water, setWater] = useState('Negative');
  const [starch, setStarch] = useState('Negative');
  const [urea, setUrea] = useState('Negative');
  const [ph, setPh] = useState('6.6');
  const [mbrt, setMbrt] = useState('7.5');
  const [temp, setTemp] = useState('4.0');
  const [tester, setTester] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Auto status determination based on lab bounds
    let status = 'Passed';
    if (water === 'Positive' || starch === 'Positive' || urea === 'Positive') {
      status = 'Failed';
    } else if (parseFloat(ph) < 6.4 || parseFloat(ph) > 6.9 || parseFloat(mbrt) < 5.0 || parseFloat(temp) > 5.0) {
      status = 'Warning';
    }

    addQualityLog({
      batch_type: batchType,
      reference_id: refId ? parseInt(refId) : null,
      adulteration_water: water,
      adulteration_starch: starch,
      adulteration_urea: urea,
      ph_level: parseFloat(ph),
      mbrt_hours: parseFloat(mbrt),
      temperature: parseFloat(temp),
      status,
      tested_by: tester || 'Lab Tech'
    });

    // Reset Form
    setRefId('');
    setWater('Negative');
    setStarch('Negative');
    setUrea('Negative');
    setPh('6.6');
    setMbrt('7.5');
    setTemp('4.0');
    setTester('');
  };

  return (
    <div className="space-y-6 animate-fade-in text-xs font-semibold text-slate-800">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Quality Lab & Food Safety</h2>
        <p className="text-xs text-slate-500 font-semibold">Log adulteration chemical panels, check acidity levels, and enforce temperature validation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quality Lab Logger Form */}
        <div className="glass-panel p-6 rounded-2xl h-fit">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            File Laboratory Report
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 font-semibold">
            {/* Batch & Reference */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Batch Level</label>
                <select
                  value={batchType}
                  onChange={(e) => setBatchType(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                >
                  <option value="Procurement">Procurement</option>
                  <option value="Bulk Storage">Bulk Storage</option>
                  <option value="Pasteurized">Pasteurized</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Reference ID</label>
                <input
                  type="number"
                  placeholder="Optional"
                  value={refId}
                  onChange={(e) => setRefId(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-805 focus:outline-none focus:border-blue-500 shadow-sm"
                />
              </div>
            </div>

            {/* Adulteration Tests */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Adulteration Strips</span>
              
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-600">Added Water Test:</span>
                <select
                  value={water}
                  onChange={(e) => setWater(e.target.value)}
                  className={`bg-white border rounded-lg px-2 py-1 focus:outline-none shadow-sm ${water === 'Positive' ? 'border-rose-500 text-rose-600 font-bold' : 'border-slate-200 text-slate-700'}`}
                >
                  <option value="Negative">Negative (Pure)</option>
                  <option value="Positive">Positive (Diluted)</option>
                </select>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-600">Added Starch Test:</span>
                <select
                  value={starch}
                  onChange={(e) => setStarch(e.target.value)}
                  className={`bg-white border rounded-lg px-2 py-1 focus:outline-none shadow-sm ${starch === 'Positive' ? 'border-rose-500 text-rose-600 font-bold' : 'border-slate-200 text-slate-700'}`}
                >
                  <option value="Negative">Negative (Pure)</option>
                  <option value="Positive">Positive (Starch detected)</option>
                </select>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-600">Urea / Chemical Test:</span>
                <select
                  value={urea}
                  onChange={(e) => setUrea(e.target.value)}
                  className={`bg-white border rounded-lg px-2 py-1 focus:outline-none shadow-sm ${urea === 'Positive' ? 'border-rose-500 text-rose-600 font-bold' : 'border-slate-200 text-slate-700'}`}
                >
                  <option value="Negative">Negative (Pure)</option>
                  <option value="Positive">Positive (Synthetic Urea)</option>
                </select>
              </div>
            </div>

            {/* Chemical Values */}
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Acidity (pH)</label>
                <input
                  type="number"
                  step="0.05"
                  required
                  value={ph}
                  onChange={(e) => setPh(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500 text-center shadow-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">MBRT (Hours)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={mbrt}
                  onChange={(e) => setMbrt(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500 text-center shadow-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Temp (°C)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={temp}
                  onChange={(e) => setTemp(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-2 text-xs text-slate-805 focus:outline-none focus:border-blue-500 text-center shadow-sm"
                />
              </div>
            </div>

            {/* Tester Identification */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Tested By</label>
              <input
                type="text"
                placeholder="e.g. Inspector Roy"
                value={tester}
                onChange={(e) => setTester(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/10 transition duration-300 flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" /> Save Lab Certificate
            </button>
          </form>
        </div>

        {/* Quality Audit Trail Table */}
        <div className="lg:col-span-2 glass-panel rounded-2xl flex flex-col justify-between overflow-hidden">
          <div className="p-6">
            <h3 className="text-base font-bold text-slate-900 mb-1.5 flex items-center gap-2">
              <AlertOctagon className="w-5 h-5 text-slate-400" />
              Safety Quality Registry
            </h3>
            <p className="text-xs text-slate-500 font-semibold">Chronological history of lab tests. Any failed logs trigger active recall procedures.</p>
          </div>

          <div className="overflow-x-auto flex-1 mt-4 border-t border-slate-100">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Batch ID / Type</th>
                  <th className="px-6 py-4 text-center">Date</th>
                  <th className="px-6 py-4 text-center">Chemical Panels (Adulterations)</th>
                  <th className="px-6 py-4 text-center">PH</th>
                  <th className="px-6 py-4 text-center">MBRT</th>
                  <th className="px-6 py-4 text-center">Temp</th>
                  <th className="px-6 py-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {qualityLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50 transition duration-150">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">Batch #{log.id}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{log.batch_type} {log.reference_id ? `(Ref: #${log.reference_id})` : ''}</div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-slate-400">{log.date}</td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex flex-col gap-1 items-center">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase border ${
                          log.adulteration_water === 'Negative' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
                        }`}>
                          Water: {log.adulteration_water}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase border ${
                          log.adulteration_starch === 'Negative' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
                        }`}>
                          Starch: {log.adulteration_starch}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-slate-900">{log.ph_level}</td>
                    <td className="px-6 py-4 text-center font-bold text-slate-900">{log.mbrt_hours} hrs</td>
                    <td className="px-6 py-4 text-center font-bold text-slate-900">{log.temperature}°C</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                        log.status === 'Passed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                        log.status === 'Warning' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                        'bg-rose-50 text-rose-600 border-rose-100'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QualityControl;
