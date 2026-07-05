import React, { useState } from 'react';
import { DollarSign, ArrowUpRight, ArrowDownRight, Wallet, CreditCard, Sparkles } from 'lucide-react';

const Finance = ({ transactions, farmers, procurements, addPayout }) => {
  const [farmerId, setFarmerId] = useState('');
  const [payMethod, setPayMethod] = useState('UPI');

  // Calculations
  const revenue = transactions.filter(t => t.type === 'Credit').reduce((sum, t) => sum + t.amount, 0);
  const payouts = transactions.filter(t => t.type === 'Debit').reduce((sum, t) => sum + t.amount, 0);
  const netMargin = revenue - payouts;

  // Find pending payout amount for selected farmer
  const getPendingBalance = (fId) => {
    if (!fId) return 0;
    const farmerProcurements = procurements.filter(p => p.farmer_id === parseInt(fId) && p.status === 'Pending');
    return farmerProcurements.reduce((sum, p) => sum + p.total_price, 0);
  };

  const selectedFarmerBalance = getPendingBalance(farmerId);

  const handlePayoutSubmit = (e) => {
    e.preventDefault();
    if (!farmerId || selectedFarmerBalance <= 0) return;

    addPayout({
      farmer_id: parseInt(farmerId),
      farmer_name: farmers.find(f => f.id === parseInt(farmerId)).name,
      amount: selectedFarmerBalance,
      payment_method: payMethod
    });

    setFarmerId('');
  };

  return (
    <div className="space-y-6 animate-fade-in text-xs font-semibold text-slate-800">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Finance, Payouts & Invoicing</h2>
        <p className="text-xs text-slate-500 font-semibold">Review cash balances, process supplier payments, and analyze profit sheets.</p>
      </div>

      {/* Finance KPI cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl flex justify-between items-center transition-all duration-300 glow-card-emerald">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Gross Sales Revenue</span>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1.5">₹{revenue.toFixed(2)}</h3>
            <span className="text-emerald-600 flex items-center gap-0.5 text-[10px] font-bold mt-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> Customer Invoices
            </span>
          </div>
          <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100 shadow-sm">
            <ArrowUpRight className="w-6 h-6 text-emerald-600" />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex justify-between items-center transition-all duration-300 glow-card-rose">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Farmer Payroll Expense</span>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1.5">₹{payouts.toFixed(2)}</h3>
            <span className="text-rose-600 flex items-center gap-0.5 text-[10px] font-bold mt-1">
              <ArrowDownRight className="w-3.5 h-3.5" /> Supplier Collections
            </span>
          </div>
          <div className="bg-rose-50 p-3 rounded-xl border border-rose-100 shadow-sm">
            <ArrowDownRight className="w-6 h-6 text-rose-600" />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex justify-between items-center transition-all duration-300 glow-card-blue">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Net Operator Profit</span>
            <h3 className="text-2xl font-extrabold text-slate-900 mt-1.5">₹{netMargin.toFixed(2)}</h3>
            <span className="text-blue-600 flex items-center gap-0.5 text-[10px] font-bold mt-1">
              <Sparkles className="w-3.5 h-3.5" /> Retention Margin
            </span>
          </div>
          <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 shadow-sm">
            <Wallet className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payout Dispatch Form */}
        <div className="glass-panel p-6 rounded-2xl h-fit">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-blue-650 text-blue-600" />
            Dispatch Farmer Payout
          </h3>

          <form onSubmit={handlePayoutSubmit} className="space-y-4 font-semibold">
            {/* Select Farmer */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Select Farmer</label>
              <select
                required
                value={farmerId}
                onChange={(e) => setFarmerId(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
              >
                <option value="">-- Select Farmer --</option>
                {farmers.map(f => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>

            {/* Calculations Card */}
            {farmerId && (
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-550 text-slate-500">Pending collections:</span>
                  <span className="text-slate-900 font-extrabold">
                    {procurements.filter(p => p.farmer_id === parseInt(farmerId) && p.status === 'Pending').length} Batches
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm pt-2.5 border-t border-slate-200 font-extrabold text-slate-900">
                  <span>Amount Due:</span>
                  <span className="text-amber-600">₹{selectedFarmerBalance.toFixed(2)}</span>
                </div>
              </div>
            )}

            {/* Payment Method */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Transfer Protocol</label>
              <select
                value={payMethod}
                onChange={(e) => setPayMethod(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-blue-500 shadow-sm"
              >
                <option value="UPI">UPI / Instant Transfer</option>
                <option value="Bank Transfer">Bank Transfer (NEFT/RTGS)</option>
                <option value="Cash">Cash Ledger</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={!farmerId || selectedFarmerBalance <= 0}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 disabled:border-transparent text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/10 transition duration-300 flex items-center justify-center gap-2"
            >
              <span>₹</span> Release Payout
            </button>
          </form>
        </div>

        {/* Financial Transactions list */}
        <div className="lg:col-span-2 glass-panel rounded-2xl flex flex-col justify-between overflow-hidden">
          <div className="p-6">
            <h3 className="text-base font-bold text-slate-900 mb-1.5 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-slate-400" />
              General Ledger Entry
            </h3>
            <p className="text-xs text-slate-500 font-semibold">Statement of customer incoming credits and farmer outgoing debits.</p>
          </div>

          <div className="overflow-x-auto flex-1 mt-4 border-t border-slate-100">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Transaction ID</th>
                  <th className="px-6 py-4">Entity Name</th>
                  <th className="px-6 py-4 text-center">Type</th>
                  <th className="px-6 py-4 text-right">Amount</th>
                  <th className="px-6 py-4 text-center">Date</th>
                  <th className="px-6 py-4 text-center">Payment Protocol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {transactions.map((trans) => (
                  <tr key={trans.id} className="hover:bg-slate-50/50 transition duration-150">
                    <td className="px-6 py-4 font-bold text-slate-900">#TXN-{trans.id + 1209}</td>
                    <td className="px-6 py-4 font-bold text-slate-900">
                      {trans.party_name}
                      <span className="text-[10px] text-slate-400 font-bold block mt-0.5">{trans.party_type}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                        trans.type === 'Credit' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
                      }`}>
                        {trans.type === 'Credit' ? 'Income' : 'Payout'}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-right font-extrabold ${trans.type === 'Credit' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {trans.type === 'Credit' ? '+' : '-'}₹{trans.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-slate-400">{trans.date}</td>
                    <td className="px-6 py-4 text-center text-slate-500 font-bold">{trans.payment_method}</td>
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

export default Finance;
