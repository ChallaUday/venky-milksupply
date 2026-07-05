import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Dashboard from './Dashboard';
import Procurement from './Procurement';
import Subscriptions from './Subscriptions';
import Logistics from './Logistics';
import QualityControl from './QualityControl';
import Finance from './Finance';
import Farmers from './Farmers';

import { 
  initialFarmers, 
  initialCustomers, 
  initialProcurements, 
  initialDeliveries, 
  initialQualityLogs, 
  initialTransactions 
} from '../mockData';

const LactoFlowApp = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [farmers, setFarmers] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [procurements, setProcurements] = useState([]);
  const [deliveries, setDeliveries] = useState([]);
  const [qualityLogs, setQualityLogs] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState(null);
  
  const [isOffline, setIsOffline] = useState(false);
  const [toast, setToast] = useState(null);

  // Show a notification
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Load Initial Data
  useEffect(() => {
    const loadData = async () => {
      try {
        // Try fetching from Express Backend
        const farmersRes = await fetch('/api/farmers');
        if (!farmersRes.ok) throw new Error('Backend offline');
        
        const farmersData = await farmersRes.json();
        setFarmers(farmersData);

        const customersRes = await fetch('/api/customers');
        const customersData = await customersRes.json();
        setCustomers(customersData);

        const procurementsRes = await fetch('/api/procurements');
        const procurementsData = await procurementsRes.json();
        setProcurements(procurementsData);

        const deliveriesRes = await fetch('/api/deliveries');
        const deliveriesData = await deliveriesRes.json();
        setDeliveries(deliveriesData);

        const qualityRes = await fetch('/api/quality');
        const qualityData = await qualityRes.json();
        setQualityLogs(qualityData);

        const transRes = await fetch('/api/finance/transactions');
        const transData = await transRes.json();
        setTransactions(transData);

        const statsRes = await fetch('/api/dashboard/stats');
        const statsData = await statsRes.json();
        setStats(statsData);

        setIsOffline(false);
      } catch (err) {
        console.warn('Backend not detected. Booting in local storage fallback mode.');
        setIsOffline(true);
        
        // LocalStorage fallback
        const localFarmers = localStorage.getItem('lf_farmers');
        const localCustomers = localStorage.getItem('lf_customers');
        const localProcurements = localStorage.getItem('lf_procurements');
        const localDeliveries = localStorage.getItem('lf_deliveries');
        const localQuality = localStorage.getItem('lf_quality');
        const localTransactions = localStorage.getItem('lf_transactions');

        if (localFarmers) setFarmers(JSON.parse(localFarmers));
        else {
          localStorage.setItem('lf_farmers', JSON.stringify(initialFarmers));
          setFarmers(initialFarmers);
        }

        if (localCustomers) setCustomers(JSON.parse(localCustomers));
        else {
          localStorage.setItem('lf_customers', JSON.stringify(initialCustomers));
          setCustomers(initialCustomers);
        }

        if (localProcurements) setProcurements(JSON.parse(localProcurements));
        else {
          localStorage.setItem('lf_procurements', JSON.stringify(initialProcurements));
          setProcurements(initialProcurements);
        }

        if (localDeliveries) setDeliveries(JSON.parse(localDeliveries));
        else {
          localStorage.setItem('lf_deliveries', JSON.stringify(initialDeliveries));
          setDeliveries(initialDeliveries);
        }

        if (localQuality) setQualityLogs(JSON.parse(localQuality));
        else {
          localStorage.setItem('lf_quality', JSON.stringify(initialQualityLogs));
          setQualityLogs(initialQualityLogs);
        }

        if (localTransactions) setTransactions(JSON.parse(localTransactions));
        else {
          localStorage.setItem('lf_transactions', JSON.stringify(initialTransactions));
          setTransactions(initialTransactions);
        }
      }
    };

    loadData();
  }, []);

  // Update stats whenever operations occur (for local storage mode)
  useEffect(() => {
    if (isOffline && farmers.length > 0) {
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

      const activeFarmers = farmers.filter(f => f.status === 'Active').length;
      const activeCustomers = customers.filter(c => c.status === 'Active').length;

      const todayColl = procurements.filter(p => p.date === today);
      const yesterdayColl = procurements.filter(p => p.date === yesterday);

      const todayQty = todayColl.reduce((sum, p) => sum + p.quantity, 0);
      const yesterdayQty = yesterdayColl.reduce((sum, p) => sum + p.quantity, 0);

      const avgFat = todayColl.length ? todayColl.reduce((sum, p) => sum + p.fat, 0) / todayColl.length : 0;
      const avgSnf = todayColl.length ? todayColl.reduce((sum, p) => sum + p.snf, 0) / todayColl.length : 0;

      const growth = yesterdayQty ? ((todayQty - yesterdayQty) / yesterdayQty) * 100 : 0;

      const routeDeliveries = deliveries.filter(d => d.date === today);
      const totalRoutes = routeDeliveries.length;
      const completedRoutes = routeDeliveries.filter(d => d.status === 'Delivered' || d.status === 'Modified').length;
      const rate = totalRoutes ? (completedRoutes / totalRoutes) * 100 : 0;

      const rev = transactions.filter(t => t.type === 'Credit').reduce((sum, t) => sum + t.amount, 0);
      const pay = transactions.filter(t => t.type === 'Debit').reduce((sum, t) => sum + t.amount, 0);

      // Simulate a 7-day trend
      const trends = [
        { date: '06-29', procured: 130, delivered: 125 },
        { date: '06-30', procured: 145, delivered: 140 },
        { date: '07-01', procured: 120, delivered: 115 },
        { date: '07-02', procured: 150, delivered: 142 },
        { date: '07-03', procured: 135, delivered: 130 },
        { date: '07-04', procured: 140, delivered: 135 },
        { date: '07-05', procured: todayQty || 151, delivered: routeDeliveries.reduce((sum, d) => sum + (d.status === 'Pending' ? d.scheduled_qty : d.quantity_delivered), 0) || 145 }
      ];

      setStats({
        farmers: activeFarmers,
        customers: activeCustomers,
        todayCollection: {
          quantity: Number(todayQty.toFixed(1)) || 151,
          avgFat: Number(avgFat.toFixed(2)) || 5.2,
          avgSnf: Number(avgSnf.toFixed(2)) || 8.8,
          growth: Number(growth.toFixed(1)) || 8.2
        },
        deliveries: {
          total: totalRoutes || 4,
          completed: completedRoutes || 3,
          rate: Math.round(rate) || 75
        },
        finances: {
          revenue: rev,
          payouts: pay,
          netProfit: rev - pay
        },
        coldStorageTemp: 3.8,
        trends
      });
    }
  }, [farmers, customers, procurements, deliveries, transactions, isOffline]);

  // Operations: Farmers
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
        showToast('Farmer registered successfully');
      } catch (err) {
        showToast('API error adding farmer', 'error');
      }
    } else {
      const entry = { ...newFarmer, id: Date.now(), joined_date: new Date().toISOString().split('T')[0], status: 'Active' };
      const updated = [...farmers, entry];
      setFarmers(updated);
      localStorage.setItem('lf_farmers', JSON.stringify(updated));
      showToast('Farmer registered offline');
    }
  };

  const updateFarmerStatus = async (id, status) => {
    if (!isOffline) {
      try {
        await fetch(`/api/farmers/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...farmers.find(f => f.id === id), status })
        });
        setFarmers(prev => prev.map(f => f.id === id ? { ...f, status } : f));
        showToast(`Farmer set to ${status}`);
      } catch (err) {
        showToast('API status update failed', 'error');
      }
    } else {
      const updated = farmers.map(f => f.id === id ? { ...f, status } : f);
      setFarmers(updated);
      localStorage.setItem('lf_farmers', JSON.stringify(updated));
      showToast(`Farmer status updated offline to ${status}`);
    }
  };

  // Operations: Customers
  const addCustomer = async (newCust) => {
    if (!isOffline) {
      try {
        const res = await fetch('/api/customers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newCust)
        });
        const data = await res.json();
        setCustomers(prev => [...prev, data]);
        showToast('Subscriber added successfully');
      } catch (err) {
        showToast('API error adding customer', 'error');
      }
    } else {
      const entry = { ...newCust, id: Date.now(), joined_date: new Date().toISOString().split('T')[0], status: 'Active' };
      const updated = [...customers, entry];
      setCustomers(updated);
      localStorage.setItem('lf_customers', JSON.stringify(updated));
      showToast('Subscriber registered offline');
    }
  };

  const updateCustomerStatus = async (id, status) => {
    if (!isOffline) {
      try {
        await fetch(`/api/customers/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...customers.find(c => c.id === id), status })
        });
        setCustomers(prev => prev.map(c => c.id === id ? { ...c, status } : c));
        showToast(`Subscriber set to ${status}`);
      } catch (err) {
        showToast('API customer update failed', 'error');
      }
    } else {
      const updated = customers.map(c => c.id === id ? { ...c, status } : c);
      setCustomers(updated);
      localStorage.setItem('lf_customers', JSON.stringify(updated));
      showToast(`Subscriber status updated offline to ${status}`);
    }
  };

  // Operations: Milk Collection
  const addProcurement = async (newProc) => {
    if (!isOffline) {
      try {
        const res = await fetch('/api/procurements', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newProc)
        });
        const data = await res.json();
        setProcurements(prev => [{ ...data, farmer_name: newProc.farmer_name, cattle_type: newProc.cattle_type }, ...prev]);
        showToast(`Logged ${newProc.quantity}L from ${newProc.farmer_name}`);
      } catch (err) {
        showToast('API logging failed', 'error');
      }
    } else {
      const entry = { ...newProc, id: Date.now(), date: new Date().toISOString().split('T')[0], status: 'Pending' };
      const updated = [entry, ...procurements];
      setProcurements(updated);
      localStorage.setItem('lf_procurements', JSON.stringify(updated));
      showToast(`Logged ${newProc.quantity}L offline`);
    }
  };

  // Operations: Deliveries
  const generateDeliveries = async () => {
    if (!isOffline) {
      try {
        const res = await fetch('/api/deliveries/generate', { method: 'POST' });
        const data = await res.json();
        showToast(data.message);
        const delRes = await fetch('/api/deliveries');
        const delData = await delRes.json();
        setDeliveries(delData);
      } catch (err) {
        showToast('API dispatch generation failed', 'error');
      }
    } else {
      const today = new Date().toISOString().split('T')[0];
      const todayCount = deliveries.filter(d => d.date === today).length;
      
      if (todayCount > 0) {
        showToast('Deliveries already initialized for today', 'warning');
        return;
      }

      const activeCusts = customers.filter(c => c.status === 'Active');
      const newDelivs = activeCusts.map((c, index) => ({
        id: Date.now() + index,
        customer_id: c.id,
        customer_name: c.name,
        route: c.route,
        milk_type: c.milk_type,
        scheduled_qty: c.daily_qty,
        quantity_delivered: c.daily_qty,
        date: today,
        shift: 'Morning',
        status: 'Pending',
        notes: '',
        temp_log: null
      }));

      const updated = [...newDelivs, ...deliveries];
      setDeliveries(updated);
      localStorage.setItem('lf_deliveries', JSON.stringify(updated));
      showToast(`Initialized ${newDelivs.length} routes offline`);
    }
  };

  const updateDeliveryStatus = async (id, status, qty, notes, temp) => {
    if (!isOffline) {
      try {
        await fetch(`/api/deliveries/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status, quantity_delivered: qty, notes, temp_log: temp })
        });
        
        setDeliveries(prev => prev.map(d => d.id === id ? { ...d, status, quantity_delivered: qty, notes, temp_log: temp } : d));
        showToast(`Delivery status: ${status}`);
        
        const transRes = await fetch('/api/finance/transactions');
        const transData = await transRes.json();
        setTransactions(transData);
      } catch (err) {
        showToast('API delivery update failed', 'error');
      }
    } else {
      const updated = deliveries.map(d => d.id === id ? { ...d, status, quantity_delivered: qty, notes, temp_log: temp } : d);
      setDeliveries(updated);
      localStorage.setItem('lf_deliveries', JSON.stringify(updated));

      if (status === 'Delivered' || status === 'Modified') {
        const d = deliveries.find(item => item.id === id);
        const rates = { 'Cow': 55.0, 'Buffalo': 75.0, 'Skimmed': 48.0, 'Whole': 70.0 };
        const rate = rates[d.milk_type] || 55.0;
        const transactionValue = qty * rate;

        const newTxn = {
          id: Date.now(),
          party_type: 'Customer',
          party_name: d.customer_name,
          party_id: d.customer_id,
          type: 'Credit',
          amount: transactionValue,
          date: new Date().toISOString().split('T')[0],
          payment_method: 'UPI',
          status: 'Paid'
        };
        const updatedTxns = [newTxn, ...transactions];
        setTransactions(updatedTxns);
        localStorage.setItem('lf_transactions', JSON.stringify(updatedTxns));
      }

      showToast(`Logged delivery drop-off offline`);
    }
  };

  // Operations: Quality Logs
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
        showToast('API saving report failed', 'error');
      }
    } else {
      const entry = { ...newLog, id: Date.now(), date: new Date().toISOString().split('T')[0] };
      const updated = [entry, ...qualityLogs];
      setQualityLogs(updated);
      localStorage.setItem('lf_quality', JSON.stringify(updated));
      showToast('Quality report logged offline');
    }
  };

  // Operations: Payouts
  const addPayout = async (payoutDetails) => {
    if (!isOffline) {
      try {
        const res = await fetch('/api/finance/payout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payoutDetails)
        });
        const data = await res.json();
        showToast(`Released payout: $${payoutDetails.amount}`);
        
        const transRes = await fetch('/api/finance/transactions');
        const transData = await transRes.json();
        setTransactions(transData);

        const procRes = await fetch('/api/procurements');
        const procData = await procRes.json();
        setProcurements(procData);
      } catch (err) {
        showToast('API payout dispatch failed', 'error');
      }
    } else {
      const updatedProcurements = procurements.map(p => 
        p.farmer_id === payoutDetails.farmer_id && p.status === 'Pending' 
          ? { ...p, status: 'Paid' } 
          : p
      );
      setProcurements(updatedProcurements);
      localStorage.setItem('lf_procurements', JSON.stringify(updatedProcurements));

      const newTxn = {
        id: Date.now(),
        party_type: 'Farmer',
        party_name: payoutDetails.farmer_name,
        party_id: payoutDetails.farmer_id,
        type: 'Debit',
        amount: payoutDetails.amount,
        date: new Date().toISOString().split('T')[0],
        payment_method: payoutDetails.payment_method,
        status: 'Paid'
      };
      
      const updatedTxns = [newTxn, ...transactions];
      setTransactions(updatedTxns);
      localStorage.setItem('lf_transactions', JSON.stringify(updatedTxns));
      
      showToast(`Dispatched $${payoutDetails.amount.toFixed(2)} offline`);
    }
  };

  // Render view tab
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={stats} />;
      case 'procurement':
        return <Procurement farmers={farmers} procurements={procurements} addProcurement={addProcurement} />;
      case 'farmers':
        return <Farmers farmers={farmers} addFarmer={addFarmer} updateFarmerStatus={updateFarmerStatus} />;
      case 'subscriptions':
        return <Subscriptions customers={customers} addCustomer={addCustomer} updateCustomerStatus={updateCustomerStatus} />;
      case 'logistics':
        return <Logistics deliveries={deliveries} updateDeliveryStatus={updateDeliveryStatus} generateDeliveries={generateDeliveries} />;
      case 'quality':
        return <QualityControl qualityLogs={qualityLogs} addQualityLog={addQualityLog} />;
      case 'finance':
        return <Finance transactions={transactions} farmers={farmers} procurements={procurements} addPayout={addPayout} />;
      default:
        return <Dashboard stats={stats} />;
    }
  };

  return (
    <div className="flex bg-[#F8FAFC] text-slate-800 min-h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 p-8 overflow-y-auto max-h-screen">
        {/* Connection Mode Indicator */}
        {isOffline && (
          <div className="mb-4 bg-amber-50 border border-amber-200 text-amber-700 px-4 py-2.5 rounded-xl flex items-center justify-between text-xs font-bold shadow-sm">
            <span>Offline local sandbox mode active. Data is stored locally in your browser. Start Express server to enable SQLite sync.</span>
            <span className="bg-amber-500 text-white px-2 py-0.5 rounded text-[10px] font-extrabold">LOCAL STORAGE</span>
          </div>
        )}

        {renderContent()}
      </main>

      {/* Toast Notification Panel */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className={`px-5 py-3 rounded-xl shadow-xl text-xs font-bold text-white border flex items-center gap-2 ${
            toast.type === 'error' ? 'bg-rose-600 border-rose-500' :
            toast.type === 'warning' ? 'bg-amber-600 border-amber-500' : 'bg-blue-600 border-blue-500'
          }`}>
            <span>🥛</span>
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
};

export default LactoFlowApp;
