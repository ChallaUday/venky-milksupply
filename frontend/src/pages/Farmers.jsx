import React, { useState } from 'react';
import { UserPlus, Search, ToggleLeft, ToggleRight, MapPin, Landmark } from 'lucide-react';

const Farmers = ({ farmers, addFarmer, updateFarmerStatus }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [cattleType, setCattleType] = useState('Cow');
  const [bankAcc, setBankAcc] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;

    addFarmer({
      name,
      phone,
      address,
      cattle_type: cattleType,
      bank_account: bankAcc
    });

    setName('');
    setPhone('');
    setAddress('');
    setBankAcc('');
    setShowAddModal(false);
  };

  const filteredFarmers = farmers.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in text-xs font-semibold text-slate-800">
      {/* Tab Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Farmer Management</h2>
          <p className="text-xs text-slate-500 font-semibold">Manage registered dairy suppliers, contact records, bank accounts, and cattle types.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition duration-300 flex items-center gap-2 shadow-md shadow-blue-500/10"
        >
          <UserPlus className="w-4.5 h-4.5" />
          Add Farmer
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search farmers name, phone or address..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 font-semibold shadow-sm"
          />
        </div>
      </div>

      {/* Grid of Farmers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFarmers.map((farmer) => (
          <div key={farmer.id} className={`glass-panel p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] ${
            farmer.status === 'Inactive' ? 'border-slate-200 opacity-60' : 'glow-card-blue'
          }`}>
            <div>
              {/* Card Header Status */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{farmer.name}</h3>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">{farmer.phone || 'No phone'}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                  farmer.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
                }`}>
                  {farmer.status}
                </span>
              </div>

              {/* Farmer Info Details */}
              <div className="space-y-3.5 my-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
                  <span className="truncate">{farmer.address}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <Landmark className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="truncate">Bank: {farmer.bank_account || 'N/A'}</span>
                </div>
                
                {/* Cattle Type Badge */}
                <div className="pt-2 border-t border-slate-100 text-xs flex justify-between items-center">
                  <span className="text-slate-400 font-bold">Cattle Classification:</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border ${
                    farmer.cattle_type === 'Cow' ? 'bg-amber-50 border-amber-100 text-amber-600' :
                    farmer.cattle_type === 'Buffalo' ? 'bg-indigo-50 border-indigo-100 text-indigo-600' :
                    'bg-purple-50 border-purple-100 text-purple-600'
                  }`}>
                    {farmer.cattle_type}
                  </span>
                </div>
              </div>
            </div>

            {/* Toggle Status Actions */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 text-xs font-bold">
              <span className="text-slate-400">Joined: <strong className="text-slate-700 font-semibold">{farmer.joined_date}</strong></span>
              <button
                onClick={() => updateFarmerStatus(farmer.id, farmer.status === 'Active' ? 'Inactive' : 'Active')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition duration-300 ${
                  farmer.status === 'Active' 
                    ? 'text-rose-600 border-rose-200 hover:bg-rose-50' 
                    : 'text-emerald-600 border-emerald-200 hover:bg-emerald-50'
                }`}
              >
                {farmer.status === 'Active' ? (
                  <>
                    <ToggleRight className="w-5 h-5 text-rose-600" />
                    Deactivate Account
                  </>
                ) : (
                  <>
                    <ToggleLeft className="w-5 h-5 text-emerald-600" />
                    Activate Account
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Farmer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl animate-fade-in text-xs font-semibold text-slate-800">
            <h3 className="text-base font-bold text-slate-900 mb-4">Register New Milk Supplier</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Farmer Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Gurmail Singh"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Contact Phone</label>
                <input
                  type="tel"
                  placeholder="e.g. 9888776655"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Farm Location / Address</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Village Naurang, Farm 12"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Cattle Classification</label>
                  <select
                    value={cattleType}
                    onChange={(e) => setCattleType(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                  >
                    <option value="Cow">Cow Herd</option>
                    <option value="Buffalo">Buffalo Herd</option>
                    <option value="Mixed">Mixed Herd</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Bank Payout Account</label>
                  <input
                    type="text"
                    placeholder="XX9876543210"
                    value={bankAcc}
                    onChange={(e) => setBankAcc(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-500 shadow-sm"
                  />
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
                  Register Partner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Farmers;
