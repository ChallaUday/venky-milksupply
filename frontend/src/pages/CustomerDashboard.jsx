import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, Calendar, CreditCard, Clock, Bell, 
  Play, Pause, Plus, CheckCircle, Download, RefreshCw 
} from 'lucide-react';

const FALLBACK_PRODUCTS = [
  { _id: '1', name: 'A2 Desi Cow Milk', price: 65.00, description: 'Pasteurized organic milk', category: 'Milk', image: '🐄' },
  { _id: '2', name: 'Rich Buffalo Milk', price: 80.00, description: 'High fat buffalo milk', category: 'Milk', image: '🐃' },
  { _id: '3', name: 'Skimmed Diet Milk', price: 50.00, description: 'Zero fat diet milk', category: 'Milk', image: '🥛' }
];

const FALLBACK_SUBSCRIPTIONS = [
  { _id: 'sub1', dailyQty: 1.0, frequency: 'Daily', status: 'Active', productId: { _id: '1', name: 'A2 Desi Cow Milk', price: 65.00 } }
];

const FALLBACK_ORDERS = [
  { _id: 'ord1', totalAmount: 130.00, status: 'Completed', paymentStatus: 'Paid', date: '2026-07-04', items: [{ name: 'A2 Desi Cow Milk', price: 65.00, qty: 2 }] }
];

const normalizeArray = (value, fallback = []) => {
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object') {
    if (Array.isArray(value.data)) return value.data;
    if (Array.isArray(value.products)) return value.products;
    if (Array.isArray(value.subscriptions)) return value.subscriptions;
    if (Array.isArray(value.orders)) return value.orders;
    if (Array.isArray(value.items)) return value.items;
  }
  return fallback;
};

const CustomerDashboard = ({ user, showToast }) => {
  const [activeTab, setActiveTab] = useState('shop');
  const [products, setProducts] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [orders, setOrders] = useState([]);
  const [walletBalance, setWalletBalance] = useState(user.walletBalance || 0);
  const [loadAmount, setLoadAmount] = useState('500');
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Morning milk route dispatched at 5:30 AM', time: 'Today' },
    { id: 2, text: 'Wallet debited ₹55.00 for daily subscription delivery', time: 'Yesterday' },
    { id: 3, text: 'Welcome to MilkFlow Cooperative Network!', time: '3 days ago' }
  ]);

  useEffect(() => {
    fetchProducts();
    fetchSubscriptions();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Unable to fetch products');
      const data = await res.json();
      setProducts(normalizeArray(data, FALLBACK_PRODUCTS));
    } catch (err) {
      setProducts(FALLBACK_PRODUCTS);
    }
  };

  const fetchSubscriptions = async () => {
    try {
      const token = localStorage.getItem('milkflow_token');
      const res = await fetch('/api/subscriptions', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Unable to fetch subscriptions');
      const data = await res.json();
      setSubscriptions(normalizeArray(data, FALLBACK_SUBSCRIPTIONS));
    } catch (err) {
      setSubscriptions(FALLBACK_SUBSCRIPTIONS);
    }
  };

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('milkflow_token');
      const res = await fetch('/api/orders', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Unable to fetch orders');
      const data = await res.json();
      setOrders(normalizeArray(data, FALLBACK_ORDERS));
    } catch (err) {
      setOrders(FALLBACK_ORDERS);
    }
  };

  const handleSubscribe = async (productId, dailyQty = 1.0, frequency = 'Daily') => {
    try {
      const token = localStorage.getItem('milkflow_token');
      const res = await fetch('/api/subscriptions', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId, dailyQty, frequency })
      });
      if (res.ok) {
        showToast('Successfully subscribed!');
        fetchSubscriptions();
      } else {
        const d = await res.json();
        showToast(d.error || 'Subscription failed', 'error');
      }
    } catch (err) {
      // Offline fallback sub
      const prod = products.find(p => p._id === productId);
      const newSub = {
        _id: Date.now().toString(),
        dailyQty,
        frequency,
        status: 'Active',
        productId: prod
      };
      setSubscriptions(prev => [...prev, newSub]);
      showToast('Subscribed offline successfully');
    }
  };

  const handleToggleSub = async (subId, currentStatus) => {
    const nextStatus = currentStatus === 'Active' ? 'Paused' : 'Active';
    try {
      const token = localStorage.getItem('milkflow_token');
      const res = await fetch(`/api/subscriptions/${subId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        showToast(`Subscription status set to ${nextStatus}`);
        fetchSubscriptions();
      }
    } catch (err) {
      setSubscriptions(prev => prev.map(s => s._id === subId ? { ...s, status: nextStatus } : s));
      showToast(`Subscription set to ${nextStatus} offline`);
    }
  };

  const handleLoadWallet = async () => {
    const amountVal = parseFloat(loadAmount);
    if (isNaN(amountVal) || amountVal <= 0) return;

    try {
      const token = localStorage.getItem('milkflow_token');
      const res = await fetch('/api/wallet/add', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ amount: amountVal })
      });
      if (res.ok) {
        const d = await res.json();
        setWalletBalance(d.walletBalance);
        showToast(`Successfully loaded ₹${amountVal} to wallet`);
      }
    } catch (err) {
      const nextBal = walletBalance + amountVal;
      setWalletBalance(nextBal);
      showToast(`Loaded ₹${amountVal} to wallet offline`);
    }
  };

  const handleOneTimeOrder = async (product) => {
    const total = product.price;
    if (walletBalance < total) {
      showToast('Insufficient wallet balance. Please add money.', 'error');
      return;
    }

    try {
      const token = localStorage.getItem('milkflow_token');
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          items: [{ productId: product._id, name: product.name, price: product.price, qty: 1 }],
          totalAmount: total
        })
      });
      if (res.ok) {
        showToast('Order placed successfully!');
        setWalletBalance(prev => prev - total);
        fetchOrders();
      }
    } catch (err) {
      setWalletBalance(prev => prev - total);
      const newOrder = {
        _id: Date.now().toString(),
        totalAmount: total,
        status: 'Completed',
        paymentStatus: 'Paid',
        date: new Date().toISOString().split('T')[0],
        items: [{ name: product.name, price: product.price, qty: 1 }]
      };
      setOrders(prev => [newOrder, ...prev]);
      showToast('Placed one-time order offline');
    }
  };

  const downloadInvoice = (order) => {
    const items = Array.isArray(order?.items) ? order.items : [];
    const totalAmount = Number(order?.totalAmount ?? 0);
    const text = `
-------------------------------------------
          MILKFLOW COOPERATIVE INVOICE
-------------------------------------------
Order ID: ${order?._id || 'N/A'}
Date: ${order?.date || new Date().toISOString().split('T')[0]}
Customer: ${user?.name || 'Customer'}
Email: ${user?.email || 'N/A'}
-------------------------------------------
Items Purchased:
${items.map(item => `- ${item?.name || 'Milk Item'} x${item?.qty || 1} : ₹${((item?.price || 0) * (item?.qty || 1)).toFixed(2)}`).join('\n')}
-------------------------------------------
Total Paid: ₹${totalAmount.toFixed(2)}
Payment Status: PAID via Wallet
-------------------------------------------
Thank you for supporting regional dairy farmers!
    `;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invoice_${order._id}.txt`;
    a.click();
    showToast('Invoice download started');
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 text-xs font-semibold text-slate-800 space-y-6">
      {/* Welcome Banner */}
      <div className="glass-panel p-6 rounded-3xl flex justify-between items-center relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl"></div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Namaste, {user.name}!</h1>
          <p className="text-slate-500 font-semibold text-xs mt-1">Manage your subscriptions, daily deliveries, and wallet transactions.</p>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Wallet Balance</span>
          <span className="text-2xl font-extrabold text-blue-600">₹{walletBalance.toFixed(2)}</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-px">
        {[
          { id: 'shop', label: 'Shop Products', icon: ShoppingBag },
          { id: 'subs', label: 'My Subscriptions', icon: Calendar },
          { id: 'wallet', label: 'Wallet Panel', icon: CreditCard },
          { id: 'orders', label: 'Order History', icon: Clock },
          { id: 'notifs', label: 'Notifications', icon: Bell }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 border-b-2 font-bold transition ${
                isActive ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="space-y-6">
        {activeTab === 'shop' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map(product => (
              <div key={product._id} className="glass-panel p-6 rounded-3xl flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <span className="text-4xl block mb-3">{product.image || '🥛'}</span>
                  <h3 className="text-base font-extrabold text-slate-900 mb-1">{product.name}</h3>
                  <p className="text-slate-400 text-[10px] leading-relaxed mb-4">{product.description}</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-baseline">
                    <span className="text-slate-400 text-[10px]">Price per Liter</span>
                    <span className="text-base font-extrabold text-slate-900">₹{product.price.toFixed(2)}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSubscribe(product._id)}
                      className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition"
                    >
                      Subscribe Daily
                    </button>
                    <button
                      onClick={() => handleOneTimeOrder(product)}
                      className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition border border-slate-200"
                      title="Buy 1 Liter immediately"
                    >
                      Buy 1L
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'subs' && (
          <div className="glass-panel rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Active Delivery Schedules</h3>
            </div>
            
            {subscriptions.length === 0 ? (
              <div className="p-8 text-center text-slate-400 font-semibold">
                You do not have any active subscriptions. Browse products to get started.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {subscriptions.map(sub => (
                  <div key={sub._id} className="p-6 flex justify-between items-center hover:bg-slate-50/50 transition">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">🥛</span>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{sub.productId?.name || 'Fresh Milk'}</h4>
                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">{sub.frequency} schedule • {sub.dailyQty} Liter(s) daily</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className={`px-2.5 py-1 rounded text-[10px] font-extrabold uppercase border ${
                        sub.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                      }`}>
                        {sub.status}
                      </span>
                      <button
                        onClick={() => handleToggleSub(sub._id, sub.status)}
                        className={`px-3 py-1.5 rounded-xl border text-[10px] font-bold transition flex items-center gap-1.5 ${
                          sub.status === 'Active' 
                            ? 'bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100' 
                            : 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100'
                        }`}
                      >
                        {sub.status === 'Active' ? (
                          <>
                            <Pause className="w-3.5 h-3.5" /> Pause Delivery
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" /> Resume Delivery
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'wallet' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            <div className="glass-panel p-6 rounded-3xl space-y-6">
              <h3 className="text-sm font-bold text-slate-900">Load Funds to Wallet</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Load Amount (₹)</label>
                  <input
                    type="number"
                    value={loadAmount}
                    onChange={(e) => setLoadAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 font-extrabold"
                  />
                </div>
                <div className="flex gap-2">
                  {['100', '500', '1000'].map(val => (
                    <button
                      key={val}
                      onClick={() => setLoadAmount(val)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl font-bold transition text-slate-700"
                    >
                      +₹{val}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleLoadWallet}
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition"
                >
                  Load Wallet Funds
                </button>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">Wallet Policy</h3>
                <p className="text-slate-500 text-[10px] mt-3 leading-relaxed font-semibold">
                  Funds loaded into your MilkFlow wallet are debited automatically each day upon successful doorstep deliveries. 
                  You can pause your subscription up to 10:00 PM the night before to avoid dispatch charges.
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 text-blue-700 flex items-start gap-2.5 text-[10px] mt-4 font-semibold">
                <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Auto-refill enabled: we notify you when your account balance dips below ₹150.00.</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="glass-panel rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Purchase Receipts Log</h3>
            </div>
            
            {orders.length === 0 ? (
              <div className="p-8 text-center text-slate-400 font-semibold">
                No orders recorded yet. Place shop orders to populate history.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {orders.map(order => (
                  <div key={order._id} className="p-6 flex justify-between items-center hover:bg-slate-50/50 transition">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Order ID: {order._id}</h4>
                      <p className="text-slate-400 text-[10px] font-medium mt-1">
                        {order.items?.map(i => `${i.name} (x${i.qty})`).join(', ')} • {order.date || 'Today'}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-extrabold text-slate-900">₹{order.totalAmount.toFixed(2)}</span>
                      <button
                        onClick={() => downloadInvoice(order)}
                        className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition"
                        title="Download Invoice File"
                      >
                        <Download className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'notifs' && (
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2.5">Platform Activity Feed</h3>
            <div className="space-y-3 font-semibold text-slate-600">
              {notifications.map(n => (
                <div key={n.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex justify-between items-start gap-4">
                  <p>{n.text}</p>
                  <span className="text-[10px] text-slate-400 font-medium shrink-0">{n.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerDashboard;
