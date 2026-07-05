import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, ClipboardList, Users, ShieldAlert, 
  DollarSign, Sliders, RefreshCw, Activity, Plus, CheckCircle2,
  Trash2, AlertTriangle, Key, ArrowLeft, PlusCircle, Star
} from 'lucide-react';
import Dashboard from './Dashboard';
import Procurement from './Procurement';
import Farmers from './Farmers';
import QualityControl from './QualityControl';
import Finance from './Finance';

const VendorDashboard = ({ user, showToast }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOffline, setIsOffline] = useState(false);
  
  // Dashboard Analytics States
  const [stats, setStats] = useState({
    farmers: 4,
    customers: 5,
    todayCollection: { quantity: 151, avgFat: 5.2, avgSnf: 8.8, growth: 12.5 },
    deliveries: { total: 4, completed: 3, rate: 75 },
    finances: { revenue: 21500.00, payouts: 74250.00, netProfit: -52750.00 },
    coldStorageTemp: 4.1,
    trends: [
      { date: '06-29', procured: 130, delivered: 120 },
      { date: '06-30', procured: 142, delivered: 135 },
      { date: '07-01', procured: 151, delivered: 145 }
    ]
  });

  // Procurement & Farmers Lists
  const [farmers, setFarmers] = useState([]);
  const [procurements, setProcurements] = useState([]);
  const [qualityLogs, setQualityLogs] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // Product Catalog Manager State
  const [catalogProducts, setCatalogProducts] = useState([]);
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Milk');
  const [newProdStock, setNewProdStock] = useState('100');

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const statsRes = await fetch('/api/dashboard/stats');
      const statsData = await statsRes.json();
      setStats(statsData);

      const fRes = await fetch('/api/farmers');
      const fData = await fRes.json();
      setFarmers(fData);

      const pRes = await fetch('/api/procurements');
      const pData = await pRes.json();
      setProcurements(pData);

      const qRes = await fetch('/api/quality');
      const qData = await qRes.json();
      setQualityLogs(qData);

      const tRes = await fetch('/api/finance/transactions');
      const tData = await tRes.json();
      setTransactions(tData);

      const prodRes = await fetch('/api/products');
      const prodData = await prodRes.json();
      setCatalogProducts(prodData);
    } catch (err) {
      console.warn('API connection failed. Loading sandboxed vendor details from storage.');
      setIsOffline(true);
      
      // Sandbox fallback data:
      const localFarmers = localStorage.getItem('lf_farmers');
      if (localFarmers) setFarmers(JSON.parse(localFarmers));
      else {
        const dummyF = [
          { id: 1, name: 'Rajesh Kumar', phone: '9876543210', address: 'Green Valley Farm', cattle_type: 'Cow', status: 'Active', joined_date: '2026-01-10' },
          { id: 2, name: 'Suresh Patil', phone: '8765432109', address: 'Nandi Hills', cattle_type: 'Buffalo', status: 'Active', joined_date: '2026-02-15' }
        ];
        setFarmers(dummyF);
        localStorage.setItem('lf_farmers', JSON.stringify(dummyF));
      }

      const localProc = localStorage.getItem('lf_procurements');
      if (localProc) setProcurements(JSON.parse(localProc));
      else {
        const dummyP = [
          { id: 101, farmer_name: 'Rajesh Kumar', date: '2026-07-04', shift: 'Morning', quantity: 45.0, fat: 4.2, snf: 8.5, rate_per_liter: 45.00, total_price: 2025.00, status: 'Paid' },
          { id: 102, farmer_name: 'Suresh Patil', date: '2026-07-04', shift: 'Morning', quantity: 60.0, fat: 6.8, snf: 9.2, rate_per_liter: 62.00, total_price: 3720.00, status: 'Paid' }
        ];
        setProcurements(dummyP);
        localStorage.setItem('lf_procurements', JSON.stringify(dummyP));
      }

      const localQuality = localStorage.getItem('lf_quality');
      if (localQuality) setQualityLogs(JSON.parse(localQuality));
      else {
        const dummyQ = [
          { id: 1, batch_type: 'Procurement', reference_id: 1, date: '2026-07-04', adulteration_water: 'Negative', ph_level: 6.6, temp: 4.2, status: 'Passed', tested_by: 'QC Officer Rahul' }
        ];
        setQualityLogs(dummyQ);
        localStorage.setItem('lf_quality', JSON.stringify(dummyQ));
      }

      const localTxns = localStorage.getItem('lf_transactions');
      if (localTxns) setTransactions(JSON.parse(localTxns));
      else {
        const dummyT = [
          { id: 1, party_name: 'Rajesh Kumar', party_type: 'Farmer', type: 'Debit', amount: 2025.00, date: '2026-07-04', payment_method: 'Bank Transfer' }
        ];
        setTransactions(dummyT);
        localStorage.setItem('lf_transactions', JSON.stringify(dummyT));
      }

      const dummyProds = [
        { _id: '1', name: 'A2 Desi Cow Milk', price: 65.00, description: 'Pasteurized organic cow milk', category: 'Milk', stock: 150 },
        { _id: '2', name: 'Rich Buffalo Milk', price: 80.00, description: 'Rich fat buffalo milk', category: 'Milk', stock: 120 }
      ];
      setCatalogProducts(dummyProds);
    }
  };

  // Add Farmer
  const addFarmer = async (newFarmer) => {
    if (!isOffline) {
      try {
        const res = await fetch('/api/farmers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newFarmer)
        });
        const data = await res.json();
        setFarmers(prev => [...prev, data]);
        showToast('Farmer profile registered successfully');
      } catch (err) {
        showToast('API registration failed', 'error');
      }
    } else {
      const entry = { ...newFarmer, id: Date.now(), joined_date: new Date().toISOString().split('T')[0], status: 'Active' };
      const updated = [...farmers, entry];
      setFarmers(updated);
      localStorage.setItem('lf_farmers', JSON.stringify(updated));
      showToast('Farmer profile registered offline');
    }
  };

  // Add Procurement
  const addProcurement = async (newProc) => {
    if (!isOffline) {
      try {
        const res = await fetch('/api/procurements', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newProc)
        });
        const data = await res.json();
        setProcurements(prev => [data, ...prev]);
        showToast('Milk collection logged to database');
        fetchInitialData();
      } catch (err) {
        showToast('API collection logging failed', 'error');
      }
    } else {
      const farmer = farmers.find(f => f.id === parseInt(newProc.farmer_id));
      const entry = {
        id: Date.now(),
        farmer_name: farmer ? farmer.name : 'Unknown Farmer',
        date: new Date().toISOString().split('T')[0],
        shift: newProc.shift,
        quantity: parseFloat(newProc.quantity),
        fat: parseFloat(newProc.fat),
        snf: parseFloat(newProc.snf),
        rate_per_liter: 45.00,
        total_price: parseFloat(newProc.quantity) * 45.00,
        status: 'Pending'
      };
      const updated = [entry, ...procurements];
      setProcurements(updated);
      localStorage.setItem('lf_procurements', JSON.stringify(updated));
      showToast('Procurement logged offline');
    }
  };

  // Add Lab Quality Record
  const addQualityLog = async (newLog) => {
    if (!isOffline) {
      try {
        const res = await fetch('/api/quality', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newLog)
        });
        const data = await res.json();
        setQualityLogs(prev => [data, ...prev]);
        showToast('Quality laboratory report recorded');
      } catch (err) {
        showToast('API quality report failed', 'error');
      }
    } else {
      const entry = { ...newLog, id: Date.now(), date: new Date().toISOString().split('T')[0] };
      const updated = [entry, ...qualityLogs];
      setQualityLogs(updated);
      localStorage.setItem('lf_quality', JSON.stringify(updated));
      showToast('Quality report logged offline');
    }
  };

  // Add Payout
  const addPayout = async (payoutDetails) => {
    if (!isOffline) {
      try {
        const res = await fetch('/api/finance/payout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payoutDetails)
        });
        showToast(`Released payout: ₹${payoutDetails.amount}`);
        fetchInitialData();
      } catch (err) {
        showToast('API payout failed', 'error');
      }
    } else {
      const updatedProcurements = procurements.map(p => 
        p.farmer_name === payoutDetails.farmer_name && p.status === 'Pending' 
          ? { ...p, status: 'Paid' } 
          : p
      );
      setProcurements(updatedProcurements);
      localStorage.setItem('lf_procurements', JSON.stringify(updatedProcurements));

      const newTxn = {
        id: Date.now(),
        party_type: 'Farmer',
        party_name: payoutDetails.farmer_name,
        type: 'Debit',
        amount: payoutDetails.amount,
        date: new Date().toISOString().split('T')[0],
        payment_method: payoutDetails.payment_method,
        status: 'Paid'
      };
      
      const updatedTxns = [newTxn, ...transactions];
      setTransactions(updatedTxns);
      localStorage.setItem('lf_transactions', JSON.stringify(updatedTxns));
      showToast(`Dispatched ₹${payoutDetails.amount} offline`);
    }
  };

  // Add Product to Catalog
  const handleAddProduct = async (e) => {
    e.preventDefault();
    const priceVal = parseFloat(newProdPrice);
    const stockVal = parseInt(newProdStock);
    if (!newProdName || isNaN(priceVal)) return;

    try {
      const token = localStorage.getItem('milkflow_token');
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: newProdName,
          price: priceVal,
          description: newProdDesc,
          category: newProdCategory,
          stock: stockVal,
          image: newProdCategory === 'Milk' ? '🥛' : '🧀'
        })
      });
      if (res.ok) {
        showToast(`Catalog product registered: ${newProdName}`);
        setNewProdName('');
        setNewProdPrice('');
        setNewProdDesc('');
        fetchInitialData();
      }
    } catch (err) {
      const localP = {
        _id: Date.now().toString(),
        name: newProdName,
        price: priceVal,
        description: newProdDesc,
        category: newProdCategory,
        stock: stockVal,
        image: '🥛'
      };
      setCatalogProducts(prev => [...prev, localP]);
      showToast(`Registered catalog product ${newProdName} offline`);
      setNewProdName('');
      setNewProdPrice('');
      setNewProdDesc('');
    }
  };

  return (
    <div className="flex bg-[#F8FAFC] text-slate-800 min-h-screen">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between h-screen sticky top-0">
        <div>
          <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-200">
            <div className="bg-blue-50 p-2.5 rounded-xl border border-blue-100 shadow-sm">
              <Activity className="w-6 h-6 text-blue-600 animate-status-pulse" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-slate-900 tracking-wider">MILK<span className="text-blue-600">FLOW</span></h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Vendor Workspace</p>
            </div>
          </div>

          <nav className="px-4 py-6 space-y-1">
            {[
              { id: 'dashboard', label: 'Vendor Dashboard', icon: LayoutDashboard },
              { id: 'procurement', label: 'Procurements (FAT/SNF)', icon: ClipboardList },
              { id: 'farmers', label: 'Farmers Registry', icon: Users },
              { id: 'catalog', label: 'Product Catalog', icon: PlusCircle },
              { id: 'quality', label: 'Lab Quality logs', icon: ShieldAlert },
              { id: 'finance', label: 'Finance & Payouts', icon: DollarSign }
            ].map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 group ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 m-4 bg-slate-50 rounded-xl border border-slate-200 text-[10px] font-bold text-slate-500 text-center">
          Logged in as Vendor: {user.name}
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto max-h-screen">
        {isOffline && (
          <div className="mb-6 bg-amber-50 border border-amber-200 text-amber-700 px-4 py-2.5 rounded-xl flex items-center justify-between text-xs font-bold shadow-sm">
            <span>Offline sandbox operations active. Data changes persist in LocalStorage.</span>
            <span className="bg-amber-500 text-white px-2 py-0.5 rounded text-[10px] font-extrabold">LOCAL STORAGE</span>
          </div>
        )}

        <div className="text-xs font-semibold text-slate-800">
          {activeTab === 'dashboard' && <Dashboard stats={stats} />}
          
          {activeTab === 'procurement' && (
            <Procurement farmers={farmers} procurements={procurements} addProcurement={addProcurement} />
          )}

          {activeTab === 'farmers' && (
            <Farmers farmers={farmers} addFarmer={addFarmer} />
          )}

          {activeTab === 'catalog' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Product Catalog Management</h2>
                <p className="text-slate-500 text-xs mt-1">Enroll new products, define sales rates, and configure inventory stock limits.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <form onSubmit={handleAddProduct} className="glass-panel p-6 rounded-3xl space-y-4 h-fit">
                  <h3 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100 mb-2">Register Catalog Product</h3>
                  
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Product Name</label>
                    <input
                      type="text"
                      required
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      placeholder="e.g. Organic Cow Ghee"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Price (₹/L)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(e.target.value)}
                        placeholder="65.00"
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Category</label>
                      <select
                        value={newProdCategory}
                        onChange={(e) => setNewProdCategory(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm focus:outline-none"
                      >
                        <option value="Milk">Fresh Milk</option>
                        <option value="Cheese">Cheese</option>
                        <option value="Ghee">Ghee / Butter</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Stock Level (Liters/Units)</label>
                    <input
                      type="number"
                      required
                      value={newProdStock}
                      onChange={(e) => setNewProdStock(e.target.value)}
                      placeholder="100"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Description</label>
                    <textarea
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      placeholder="Product descriptions..."
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition"
                  >
                    Enroll Product
                  </button>
                </form>

                <div className="lg:col-span-2 glass-panel rounded-3xl p-6 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">Active Products List</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {catalogProducts.map(p => (
                      <div key={p._id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{p.image || '🥛'}</span>
                          <div>
                            <h4 className="font-extrabold text-slate-900">{p.name}</h4>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{p.category} • In Stock: {p.stock}</p>
                          </div>
                        </div>
                        <span className="font-extrabold text-slate-900">₹{p.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'quality' && (
            <QualityControl qualityLogs={qualityLogs} addQualityLog={addQualityLog} />
          )}

          {activeTab === 'finance' && (
            <Finance transactions={transactions} farmers={farmers} procurements={procurements} addPayout={addPayout} />
          )}
        </div>
      </main>
    </div>
  );
};

export default VendorDashboard;
