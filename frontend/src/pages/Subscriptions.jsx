import React, { useState } from 'react';
import { UserPlus, Search, MapPin, Milk, ShoppingBag } from 'lucide-react';

const Subscriptions = ({ customers, addCustomer, updateCustomerStatus }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [route, setRoute] = useState('Route A (North)');
  const [milkType, setMilkType] = useState('Cow');
  const [qty, setQty] = useState('1.0');
  const [frequency, setFrequency] = useState('Daily');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !qty) return;

    addCustomer({
      name,
      phone,
      address,
      route,
      milk_type: milkType,
      daily_qty: parseFloat(qty),
      frequency
    });

    setName('');
    setPhone('');
    setAddress('');
    setQty('1.0');
    setShowAddModal(false);
  };

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.route.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in text-xs font-semibold text-slate-800">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Subscriber & Scheduling Portal</h2>
          <p className="text-xs text-slate-500 font-semibold">Enrolled customer accounts, route assignments, milk volume settings, and delivery schedules.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition duration-300 flex items-center gap-2 shadow-md shadow-blue-500/10"
        >
          <UserPlus className="w-4.5 h-4.5" />
          Enroll Subscriber
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search customers name, route or address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 font-semibold shadow-sm"
          />
        </div>
      </div>

      {/* Grid of Subscribers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((cust) => (
          <div key={cust.id} className={`glass-panel p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] ${
            cust.status === 'Inactive' ? 'border-slate-200 opacity-60' : 'glow-card-blue'
          }`}>
            <div>
              {/* Card Header Status */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{cust.name}</h3>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">{cust.phone || 'No phone'}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                  cust.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
                }`}>
                  {cust.status}
                </span>
              </div>

              {/* Sub Info Details */}
              <div className="space-y-3.5 my-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
                  <span className="truncate">{cust.address}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <Milk className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Type: <strong className="text-slate-850 font-bold">{cust.milk_type} Milk</strong></span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <ShoppingBag className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>Volume: <strong className="text-slate-850 font-bold">{cust.daily_qty} Liters / {cust.frequency}</strong></span>
                </div>
                
                {/* Route Badge */}
                <div className="pt-2 border-t border-slate-100 text-xs flex justify-between items-center">
                  <span className="text-slate-400 font-bold">Logistics Route:</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-600 border border-blue-100">
                    {cust.route}
                  </span>
                </div>
              </div>
            </div>

            {/* Toggle Status Actions */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 text-xs font-bold">
              <span className="text-slate-400">Joined: <strong className="text-slate-700 font-semibold">{cust.joined_date}</strong></span>
              <button
                onClick={() => updateCustomerStatus(cust.id, cust.status === 'Active' ? 'Inactive' : 'Active')}
                className={`px-3 py-1.5 rounded-lg border transition duration-300 ${
                  cust.status === 'Active' 
                    ? 'text-rose-600 border-rose-200 hover:bg-rose-50' 
                    : 'text-emerald-600 border-emerald-200 hover:bg-emerald-50'
                }`}
              >
                {cust.status === 'Active' ? 'Suspend Plan' : 'Resume Plan'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl animate-fade-in text-xs font-semibold text-slate-800">
            <h3 className="text-base font-bold text-slate-900 mb-4">Enroll New Subscriber Plan</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Subscriber Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Malhotra"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Contact Phone</label>
                <input
                  type="tel"
                  placeholder="e.g. 9900887766"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Delivery Address</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Villa 14, Whispering Pines"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Logistics Route</label>
                  <select
                    value={route}
                    onChange={(e) => setRoute(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                  >
                    <option value="Route A (North)">Route A (North)</option>
                    <option value="Route B (South)">Route B (South)</option>
                    <option value="Route C (East)">Route C (East)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Milk Product</label>
                  <select
                    value={milkType}
                    onChange={(e) => setMilkType(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                  >
                    <option value="Cow">Cow Milk</option>
                    <option value="Buffalo">Buffalo Milk</option>
                    <option value="Skimmed">Skimmed Milk</option>
                    <option value="Whole">Whole Milk</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Daily Qty (Liters)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    placeholder="1.0"
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Frequency</label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                  >
                    <option value="Daily">Daily</option>
                    <option value="Alternate Days">Alternate Days</option>
                    <option value="Weekly">Weekly</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 border border-slate-200 hover:bg-slate-50 text-slate-500 font-bold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition"
                >
                  Enroll Subscriber
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Subscriptions;
