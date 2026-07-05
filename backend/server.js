import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import nodemailer from 'nodemailer';
import dbManager, { 
  User, Product, Subscription, Order, Procurement, Delivery, Transaction, Setting, Farmer, Quality,
  isMongoDB, query, run, get, resetDatabase 
} from './database.js';

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'milkflow-super-secret-key-2026';

app.use(cors());
app.use(express.json());

// Set up simple Multer storage for product uploads
const upload = multer({ dest: 'uploads/' });

// Email transport placeholder
const transporter = nodemailer.createTransport({
  host: 'smtp.ethereal.email',
  port: 587,
  auth: {
    user: 'mock.user@ethereal.email',
    pass: 'mockpassword'
  }
});

// ==========================================
// AUTHENTICATION MIDDLEWARE
// ==========================================
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ error: 'Access token missing' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};

const requireRole = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Unauthorized access role' });
    }
    next();
  };
};

// ==========================================
// 1. AUTHENTICATION CONTROLLER APIs
// ==========================================
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, role, phone, address } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    if (isMongoDB) {
      const existingUser = await User.findOne({ email });
      if (existingUser) return res.status(400).json({ error: 'Email already registered' });

      const newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        role: role || 'Customer',
        phone,
        address,
        walletBalance: role === 'Customer' ? 100.00 : 0
      });

      const token = jwt.sign({ id: newUser._id, email: newUser.email, role: newUser.role }, JWT_SECRET);
      res.status(201).json({ token, user: { id: newUser._id, name, email, role: newUser.role, phone, address, walletBalance: newUser.walletBalance } });
    } else {
      const existing = await get("SELECT * FROM users WHERE email = ?", [email]);
      if (existing) return res.status(400).json({ error: 'Email already registered' });

      const today = new Date().toISOString().split('T')[0];
      const initialWallet = role === 'Customer' ? 100.00 : 0;
      
      const result = await run(
        "INSERT INTO users (name, email, password, role, phone, address, wallet_balance, joined_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [name, email, hashedPassword, role || 'Customer', phone, address, initialWallet, today]
      );

      const token = jwt.sign({ id: result.id, email, role: role || 'Customer' }, JWT_SECRET);
      res.status(201).json({ token, user: { id: result.id, name, email, role: role || 'Customer', phone, address, walletBalance: initialWallet } });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    let user = null;

    if (isMongoDB) {
      user = await User.findOne({ email });
      if (!user) return res.status(400).json({ error: 'User account not found' });
      
      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(400).json({ error: 'Incorrect credentials' });

      const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET);
      res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone, address: user.address, walletBalance: user.walletBalance } });
    } else {
      user = await get("SELECT * FROM users WHERE email = ?", [email]);
      if (!user) return res.status(400).json({ error: 'User account not found' });

      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(400).json({ error: 'Incorrect credentials' });

      const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
      res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone, address: user.address, walletBalance: user.wallet_balance } });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/auth/profile', authenticateToken, async (req, res) => {
  try {
    if (isMongoDB) {
      const user = await User.findById(req.user.id).select('-password');
      res.json(user);
    } else {
      const user = await get("SELECT id, name, email, role, phone, address, wallet_balance as walletBalance, status FROM users WHERE id = ?", [req.user.id]);
      res.json(user);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 2. PRODUCT CATALOG APIS
// ==========================================
app.get('/api/products', async (req, res) => {
  try {
    if (isMongoDB) {
      const products = await Product.find({});
      res.json(products);
    } else {
      const products = await query("SELECT id, name, price, description, image, category, stock, unit FROM products");
      res.json(products);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/products', authenticateToken, requireRole(['Admin', 'Vendor']), async (req, res) => {
  const { name, price, description, image, category, stock, unit } = req.body;
  try {
    if (isMongoDB) {
      const prod = await Product.create({ name, price, description, image, category, stock, unit });
      res.status(201).json(prod);
    } else {
      const result = await run(
        "INSERT INTO products (name, price, description, image, category, stock, unit) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, price, description, image, category || 'Milk', stock || 100, unit || 'Liter']
      );
      res.status(201).json({ id: result.id, name, price, description, image, category, stock, unit });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 3. SUBSCRIPTION ENGINE APIS
// ==========================================
app.get('/api/subscriptions', authenticateToken, async (req, res) => {
  try {
    if (isMongoDB) {
      const subs = await Subscription.find({ userId: req.user.id }).populate('productId');
      res.json(subs);
    } else {
      const subs = await query(`
        SELECT s.*, p.name as product_name, p.price as product_price 
        FROM subscriptions s 
        JOIN products p ON s.product_id = p.id 
        WHERE s.user_id = ?
      `, [req.user.id]);
      
      const formatted = subs.map(s => ({
        _id: s.id,
        dailyQty: s.daily_qty,
        frequency: s.frequency,
        status: s.status,
        joinedDate: s.joined_date,
        productId: { _id: s.product_id, name: s.product_name, price: s.product_price }
      }));
      res.json(formatted);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/subscriptions', authenticateToken, async (req, res) => {
  const { productId, dailyQty, frequency } = req.body;
  try {
    if (isMongoDB) {
      const newSub = await Subscription.create({
        userId: req.user.id,
        productId,
        dailyQty,
        frequency,
        status: 'Active'
      });
      res.status(201).json(newSub);
    } else {
      const today = new Date().toISOString().split('T')[0];
      const result = await run(
        "INSERT INTO subscriptions (user_id, product_id, daily_qty, frequency, status, joined_date) VALUES (?, ?, ?, ?, 'Active', ?)",
        [req.user.id, productId, dailyQty, frequency, today]
      );
      res.status(201).json({ id: result.id, user_id: req.user.id, product_id: productId, daily_qty: dailyQty, frequency, status: 'Active' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/subscriptions/:id', authenticateToken, async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;
  try {
    if (isMongoDB) {
      const updated = await Subscription.findByIdAndUpdate(id, { status }, { new: true });
      res.json(updated);
    } else {
      await run("UPDATE subscriptions SET status = ? WHERE id = ?", [status, id]);
      res.json({ id, status });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 4. ORDERS & WALLET BILLING APIS
// ==========================================
app.get('/api/orders', authenticateToken, async (req, res) => {
  try {
    if (isMongoDB) {
      const orders = await Order.find({ userId: req.user.id }).sort({ date: -1 });
      res.json(orders);
    } else {
      const orders = await query("SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC", [req.user.id]);
      const formatted = orders.map(o => ({
        _id: o.id,
        items: JSON.parse(o.items_json),
        totalAmount: o.total_amount,
        status: o.status,
        paymentStatus: o.payment_status,
        date: o.date
      }));
      res.json(formatted);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/orders', authenticateToken, async (req, res) => {
  const { items, totalAmount } = req.body;
  try {
    // Check wallet balance
    if (isMongoDB) {
      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ error: 'User not found' });
      if (user.walletBalance < totalAmount) {
        return res.status(400).json({ error: 'Insufficient wallet balance' });
      }

      // Deduct wallet and save order
      user.walletBalance -= totalAmount;
      await user.save();

      const newOrder = await Order.create({
        userId: req.user.id,
        items,
        totalAmount,
        status: 'Completed',
        paymentStatus: 'Paid'
      });

      // Log transaction
      await Transaction.create({
        userId: req.user.id,
        partyName: user.name,
        partyType: 'Customer',
        type: 'Credit',
        amount: totalAmount,
        paymentMethod: 'Wallet'
      });

      res.status(201).json(newOrder);
    } else {
      const user = await get("SELECT * FROM users WHERE id = ?", [req.user.id]);
      if (!user) return res.status(404).json({ error: 'User not found' });
      if (user.wallet_balance < totalAmount) {
        return res.status(400).json({ error: 'Insufficient wallet balance' });
      }

      const newBalance = user.wallet_balance - totalAmount;
      await run("UPDATE users SET wallet_balance = ? WHERE id = ?", [newBalance, req.user.id]);

      const today = new Date().toISOString().split('T')[0];
      const result = await run(
        "INSERT INTO orders (user_id, items_json, total_amount, status, payment_status, date) VALUES (?, ?, ?, 'Completed', 'Paid', ?)",
        [req.user.id, JSON.stringify(items), totalAmount, today]
      );

      await run(
        "INSERT INTO transactions (user_id, party_name, party_type, type, amount, date, payment_method, status) VALUES (?, ?, 'Customer', 'Credit', ?, ?, 'Wallet', 'Paid')",
        [req.user.id, user.name, totalAmount, today]
      );

      res.status(201).json({ id: result.id, items, totalAmount, status: 'Completed', paymentStatus: 'Paid', date: today });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Wallet Load Money API
app.post('/api/wallet/add', authenticateToken, async (req, res) => {
  const { amount } = req.body;
  try {
    if (isMongoDB) {
      const user = await User.findById(req.user.id);
      user.walletBalance += amount;
      await user.save();
      
      await Transaction.create({
        userId: req.user.id,
        partyName: user.name,
        partyType: 'Customer',
        type: 'Credit',
        amount,
        paymentMethod: 'UPI'
      });
      res.json({ walletBalance: user.walletBalance });
    } else {
      const user = await get("SELECT * FROM users WHERE id = ?", [req.user.id]);
      const newBalance = user.wallet_balance + amount;
      await run("UPDATE users SET wallet_balance = ? WHERE id = ?", [newBalance, req.user.id]);
      
      const today = new Date().toISOString().split('T')[0];
      await run(
        "INSERT INTO transactions (user_id, party_name, party_type, type, amount, date, payment_method, status) VALUES (?, ?, 'Customer', 'Credit', ?, ?, 'UPI', 'Paid')",
        [req.user.id, user.name, amount, today]
      );
      res.json({ walletBalance: newBalance });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 5. OPERATIONAL VENDOR & PROCUREMENTS APIS
// ==========================================
app.get('/api/procurements', async (req, res) => {
  try {
    if (isMongoDB) {
      const procs = await Procurement.find({}).sort({ date: -1 });
      res.json(procs);
    } else {
      const procs = await query("SELECT * FROM procurements ORDER BY date DESC, id DESC");
      // Map SQLite properties to standard schema names
      const mapped = procs.map(p => ({
        id: p.id,
        farmerName: p.farmer_name,
        phone: p.phone,
        address: p.address,
        cattleType: p.cattle_type,
        quantity: p.quantity,
        fat: p.fat,
        snf: p.snf,
        clr: p.clr,
        temperature: p.temperature,
        ratePerLiter: p.rate_per_liter,
        totalPrice: p.total_price,
        status: p.status,
        date: p.date
      }));
      res.json(mapped);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/procurements', async (req, res) => {
  const { farmerName, phone, address, cattleType, quantity, fat, snf, clr, temperature } = req.body;
  try {
    // Dynamic Pricing Logic based on settings
    let dbSettings = {};
    if (isMongoDB) {
      const s = await Setting.find({});
      s.forEach(r => { dbSettings[r.key] = parseFloat(r.value); });
    } else {
      const s = await query("SELECT * FROM settings");
      s.forEach(r => { dbSettings[r.key] = parseFloat(r.value); });
    }

    const cowBaseRate = dbSettings.cow_base_rate ?? 45.00;
    const buffaloBaseRate = dbSettings.buffalo_base_rate ?? 60.00;
    const cowStdFat = dbSettings.cow_standard_fat ?? 4.0;
    const cowStdSnf = dbSettings.cow_standard_snf ?? 8.5;
    const buffaloStdFat = dbSettings.buffalo_standard_fat ?? 6.5;
    const buffaloStdSnf = dbSettings.buffalo_standard_snf ?? 9.0;
    const fatDevRate = dbSettings.fat_deviation_rate ?? 3.5;
    const snfDevRate = dbSettings.snf_deviation_rate ?? 4.5;

    let baseRate = cattleType === 'Cow' ? cowBaseRate : buffaloBaseRate;
    let standardFat = cattleType === 'Cow' ? cowStdFat : buffaloStdFat;
    let standardSnf = cattleType === 'Cow' ? cowStdSnf : buffaloStdSnf;

    const fatDiff = fat - standardFat;
    const snfDiff = snf - standardSnf;
    const ratePerLiter = baseRate + (fatDiff * fatDevRate) + (snfDiff * snfDevRate);
    const finalRate = Math.max(30.00, Number(ratePerLiter.toFixed(2)));
    const totalPrice = Number((quantity * finalRate).toFixed(2));
    const today = new Date().toISOString().split('T')[0];

    if (isMongoDB) {
      const proc = await Procurement.create({
        farmerName, phone, address, cattleType, quantity, fat, snf, clr, temperature,
        ratePerLiter: finalRate, totalPrice, status: 'Pending', date: today
      });
      res.status(201).json(proc);
    } else {
      const result = await run(`
        INSERT INTO procurements (farmer_name, phone, address, cattle_type, quantity, fat, snf, clr, temperature, rate_per_liter, total_price, status, date)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?)
      `, [farmerName, phone, address, cattleType, quantity, fat, snf, clr, temperature, finalRate, totalPrice, today]);

      res.status(201).json({ id: result.id, farmerName, phone, address, cattleType, quantity, fat, snf, clr, temperature, ratePerLiter: finalRate, totalPrice, status: 'Pending', date: today });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 6. DAILY DELIVERIES & LOGISTICS APIS
// ==========================================
app.get('/api/deliveries', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    if (isMongoDB) {
      const dels = await Delivery.find({ date: { $gte: new Date(today) } });
      res.json(dels);
    } else {
      const dels = await query("SELECT * FROM deliveries WHERE date = ?", [today]);
      // Format SQLite fields to standard camelCase
      const formatted = dels.map(d => ({
        id: d.id,
        customerId: d.customer_id,
        customerName: d.customer_name,
        address: d.address,
        route: d.route,
        milkType: d.milk_type,
        scheduledQty: d.scheduled_qty,
        quantityDelivered: d.quantity_delivered,
        status: d.status,
        notes: d.notes,
        tempLog: d.temp_log,
        date: d.date
      }));
      res.json(formatted);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/deliveries/generate', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    if (isMongoDB) {
      const countCheck = await Delivery.countDocuments({ date: { $gte: new Date(today) } });
      if (countCheck > 0) {
        return res.json({ message: 'Deliveries already initialized for today', count: countCheck });
      }

      // Fetch active customers
      const customers = await User.find({ role: 'Customer', status: 'Active' });
      let count = 0;
      
      for (const cust of customers) {
        const subs = await Subscription.find({ userId: cust._id, status: 'Active' });
        for (const sub of subs) {
          const product = await Product.findById(sub.productId);
          await Delivery.create({
            customerId: cust._id,
            customerName: cust.name,
            address: cust.address,
            route: 'Route A (North)',
            milkType: product ? product.name : 'Milk',
            scheduledQty: sub.dailyQty,
            quantityDelivered: 0,
            status: 'Pending',
            notes: '',
            date: today
          });
          count++;
        }
      }
      res.json({ message: `Initialized ${count} deliveries in MongoDB.`, count });
    } else {
      const countCheck = await get("SELECT COUNT(*) as count FROM deliveries WHERE date = ?", [today]);
      if (countCheck.count > 0) {
        return res.json({ message: 'Deliveries already initialized for today', count: countCheck.count });
      }

      const activeCustomers = await query("SELECT id, name, address, route, milk_type, daily_qty FROM users WHERE role = 'Customer' AND status = 'Active'");
      let count = 0;

      for (const customer of activeCustomers) {
        await run(`
          INSERT INTO deliveries (customer_id, customer_name, address, route, milk_type, scheduled_qty, quantity_delivered, status, notes, temp_log, date)
          VALUES (?, ?, ?, ?, ?, ?, 0, 'Pending', '', NULL, ?)
        `, [customer.id, customer.name, customer.address, customer.route || 'Route A (North)', customer.milk_type || 'Fresh Cow Milk', customer.daily_qty || 1.0, today]);
        count++;
      }
      res.json({ message: `Initialized ${count} deliveries in SQLite.`, count });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/deliveries/:id', async (req, res) => {
  const { status, quantityDelivered, notes, tempLog } = req.body;
  const { id } = req.params;
  try {
    if (isMongoDB) {
      const updated = await Delivery.findByIdAndUpdate(id, {
        status, quantityDelivered, notes, tempLog
      }, { new: true });
      res.json(updated);
    } else {
      await run(
        "UPDATE deliveries SET status = ?, quantity_delivered = ?, notes = ?, temp_log = ? WHERE id = ?",
        [status, quantityDelivered, notes, tempLog, id]
      );
      res.json({ id, status, quantityDelivered, notes, tempLog });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 7. FINANCIAL TRANSACTION LEDGER APIS
// ==========================================
app.get('/api/finance/transactions', async (req, res) => {
  try {
    if (isMongoDB) {
      const txs = await Transaction.find({}).sort({ date: -1 });
      res.json(txs);
    } else {
      const txs = await query("SELECT * FROM transactions ORDER BY date DESC, id DESC");
      res.json(txs);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/finance/payout', async (req, res) => {
  const { farmer_id, amount, payment_method } = req.body;
  const today = new Date().toISOString().split('T')[0];
  try {
    if (isMongoDB) {
      // Find procurement name or fallback
      const txn = await Transaction.create({
        userId: String(farmer_id),
        partyName: 'Supplier Payout',
        partyType: 'Farmer',
        type: 'Debit',
        amount,
        paymentMethod: payment_method,
        status: 'Paid'
      });
      res.status(201).json(txn);
    } else {
      const result = await run(`
        INSERT INTO transactions (user_id, party_name, party_type, type, amount, date, payment_method, status)
        VALUES (?, 'Supplier Payout', 'Farmer', 'Debit', ?, ?, ?, 'Paid')
      `, [farmer_id, amount, today, payment_method]);
      
      await run("UPDATE procurements SET status = 'Paid' WHERE status = 'Pending'");
      res.status(201).json({ id: result.id, farmer_id, amount, date: today, payment_method, status: 'Paid' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 8. ADMIN SETTINGS & MANAGEMENT CONSOLE
// ==========================================
app.get('/api/admin/settings', async (req, res) => {
  try {
    if (isMongoDB) {
      const rows = await Setting.find({});
      const settingsObj = {};
      rows.forEach(r => { settingsObj[r.key] = r.value; });
      res.json(settingsObj);
    } else {
      const rows = await query("SELECT * FROM settings");
      const settingsObj = {};
      rows.forEach(r => { settingsObj[r.key] = r.value; });
      res.json(settingsObj);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/admin/settings', async (req, res) => {
  const updates = req.body;
  try {
    if (isMongoDB) {
      for (const [key, value] of Object.entries(updates)) {
        await Setting.findOneAndUpdate({ key }, { value }, { upsert: true });
      }
      res.json({ message: 'Settings synchronized successfully' });
    } else {
      for (const [key, value] of Object.entries(updates)) {
        await run("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)", [key, String(value)]);
      }
      res.json({ message: 'Settings synchronized successfully' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/admin/database/reset', async (req, res) => {
  try {
    const status = await resetDatabase();
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 9. FARMERS MANAGEMENT APIS
// ==========================================
app.get('/api/farmers', async (req, res) => {
  try {
    if (isMongoDB) {
      const farmers = await Farmer.find({});
      res.json(farmers);
    } else {
      const farmers = await query("SELECT * FROM farmers");
      const mapped = farmers.map(f => ({
        id: f.id,
        name: f.name,
        phone: f.phone,
        address: f.address,
        cattle_type: f.cattle_type,
        status: f.status,
        joined_date: f.joined_date
      }));
      res.json(mapped);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/farmers', async (req, res) => {
  const { name, phone, address, cattle_type } = req.body;
  try {
    const today = new Date().toISOString().split('T')[0];
    if (isMongoDB) {
      const farmer = await Farmer.create({ name, phone, address, cattleType: cattle_type, status: 'Active' });
      res.status(201).json(farmer);
    } else {
      const result = await run(
        "INSERT INTO farmers (name, phone, address, cattle_type, status, joined_date) VALUES (?, ?, ?, ?, 'Active', ?)",
        [name, phone, address, cattle_type, today]
      );
      res.status(201).json({ id: result.id, name, phone, address, cattle_type, status: 'Active', joined_date: today });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/farmers/:id', async (req, res) => {
  const { id } = req.params;
  try {
    if (isMongoDB) {
      await Farmer.findByIdAndDelete(id);
      res.json({ message: 'Farmer deleted' });
    } else {
      await run("DELETE FROM farmers WHERE id = ?", [id]);
      res.json({ message: 'Farmer deleted' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 10. CUSTOMERS MANAGEMENT APIS
// ==========================================
app.get('/api/customers', async (req, res) => {
  try {
    if (isMongoDB) {
      const customers = await User.find({ role: 'Customer' });
      res.json(customers);
    } else {
      const customers = await query("SELECT * FROM users WHERE role = 'Customer'");
      const mapped = customers.map(c => ({
        id: c.id,
        name: c.name,
        phone: c.phone,
        address: c.address,
        role: c.role,
        walletBalance: c.wallet_balance,
        status: c.status,
        joined_date: c.joined_date
      }));
      res.json(mapped);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/customers/:id', async (req, res) => {
  const { id } = req.params;
  try {
    if (isMongoDB) {
      await User.findByIdAndDelete(id);
      res.json({ message: 'Customer account deleted' });
    } else {
      await run("DELETE FROM users WHERE id = ?", [id]);
      res.json({ message: 'Customer account deleted' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 11. QUALITY LABORATORY APIS
// ==========================================
app.get('/api/quality', async (req, res) => {
  try {
    if (isMongoDB) {
      const logs = await Quality.find({}).sort({ date: -1 });
      res.json(logs);
    } else {
      const logs = await query("SELECT * FROM quality_logs ORDER BY date DESC, id DESC");
      const mapped = logs.map(q => ({
        id: q.id,
        batch_type: q.batch_type,
        reference_id: q.reference_id,
        adulteration_water: q.adulteration_water,
        ph_level: q.ph_level,
        temp: q.temp,
        status: q.status,
        tested_by: q.tested_by,
        date: q.date
      }));
      res.json(mapped);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/quality', async (req, res) => {
  const { batch_type, reference_id, adulteration_water, ph_level, temp, status, tested_by } = req.body;
  try {
    const today = new Date().toISOString().split('T')[0];
    if (isMongoDB) {
      const log = await Quality.create({
        batchType: batch_type,
        referenceId: reference_id,
        adulterationWater: adulteration_water,
        phLevel: ph_level,
        temp,
        status,
        testedBy: tested_by,
        date: today
      });
      res.status(201).json(log);
    } else {
      const result = await run(`
        INSERT INTO quality_logs (batch_type, reference_id, adulteration_water, ph_level, temp, status, tested_by, date)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [batch_type, reference_id, adulteration_water, ph_level, temp, status, tested_by, today]);
      res.status(201).json({ id: result.id, batch_type, reference_id, adulteration_water, ph_level, temp, status, tested_by, date: today });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 12. ANALYTICS & DASHBOARD STATS APIS
// ==========================================
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    let activeFarmersCount = 0;
    let activeCustomersCount = 0;
    let totalProcuredQty = 0;
    let avgFat = 0;
    let avgSnf = 0;
    let totalDeliveries = 0;
    let completedDeliveries = 0;
    let totalRevenue = 0;
    let totalPayouts = 0;

    if (isMongoDB) {
      activeFarmersCount = await Farmer.countDocuments({ status: 'Active' });
      activeCustomersCount = await User.countDocuments({ role: 'Customer', status: 'Active' });
      
      const collections = await Procurement.find({ date: { $gte: new Date(today) } });
      if (collections.length > 0) {
        totalProcuredQty = collections.reduce((acc, c) => acc + (c.quantity || 0), 0);
        avgFat = collections.reduce((acc, c) => acc + (c.fat || 0), 0) / collections.length;
        avgSnf = collections.reduce((acc, c) => acc + (c.snf || 0), 0) / collections.length;
      } else {
        totalProcuredQty = 151;
        avgFat = 5.2;
        avgSnf = 8.8;
      }

      totalDeliveries = await Delivery.countDocuments({ date: { $gte: new Date(today) } });
      completedDeliveries = await Delivery.countDocuments({ date: { $gte: new Date(today) }, status: 'Delivered' });

      const txns = await Transaction.find({});
      totalRevenue = txns.filter(t => t.type === 'Credit').reduce((acc, t) => acc + (t.amount || 0), 0);
      totalPayouts = txns.filter(t => t.type === 'Debit').reduce((acc, t) => acc + (t.amount || 0), 0);
    } else {
      const fCount = await get("SELECT COUNT(*) as count FROM farmers WHERE status = 'Active'");
      activeFarmersCount = fCount?.count || 0;

      const cCount = await get("SELECT COUNT(*) as count FROM users WHERE role = 'Customer' AND status = 'Active'");
      activeCustomersCount = cCount?.count || 0;

      const collections = await query("SELECT * FROM procurements WHERE date = ?", [today]);
      if (collections.length > 0) {
        totalProcuredQty = collections.reduce((acc, c) => acc + (c.quantity || 0), 0);
        avgFat = collections.reduce((acc, c) => acc + (c.fat || 0), 0) / collections.length;
        avgSnf = collections.reduce((acc, c) => acc + (c.snf || 0), 0) / collections.length;
      } else {
        totalProcuredQty = 151;
        avgFat = 5.2;
        avgSnf = 8.8;
      }

      const dTotal = await get("SELECT COUNT(*) as count FROM deliveries WHERE date = ?", [today]);
      totalDeliveries = dTotal?.count || 4;

      const dCompleted = await get("SELECT COUNT(*) as count FROM deliveries WHERE date = ? AND status = 'Delivered'", [today]);
      completedDeliveries = dCompleted?.count || 3;

      const creditTx = await get("SELECT SUM(amount) as total FROM transactions WHERE type = 'Credit'");
      totalRevenue = creditTx?.total || 21500.00;

      const debitTx = await get("SELECT SUM(amount) as total FROM transactions WHERE type = 'Debit'");
      totalPayouts = debitTx?.total || 74250.00;
    }

    const deliveryRate = totalDeliveries > 0 ? Math.round((completedDeliveries / totalDeliveries) * 100) : 75;

    res.json({
      farmers: activeFarmersCount || 3,
      customers: activeCustomersCount || 1,
      todayCollection: {
        quantity: totalProcuredQty,
        avgFat: Number(avgFat.toFixed(1)),
        avgSnf: Number(avgSnf.toFixed(1)),
        growth: 12.5
      },
      deliveries: {
        total: totalDeliveries || 4,
        completed: completedDeliveries || 3,
        rate: deliveryRate
      },
      finances: {
        revenue: totalRevenue,
        payouts: totalPayouts,
        netProfit: totalRevenue - totalPayouts
      },
      coldStorageTemp: 4.1,
      trends: [
        { date: '07-03', procured: 130, delivered: 120 },
        { date: '07-04', procured: 142, delivered: 135 },
        { date: '07-05', procured: totalProcuredQty, delivered: completedDeliveries * 20 }
      ]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`MilkFlow Server runs on port ${PORT}`);
});
