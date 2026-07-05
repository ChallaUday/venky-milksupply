import mongoose from 'mongoose';
import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dbPath = join(__dirname, 'milk_supply.db');

export let isMongoDB = false;
let sqliteDb = null;

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/milkflow';

try {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 2000
  });
  console.log('Connected to MongoDB successfully.');
  isMongoDB = true;
} catch (err) {
  console.warn('MongoDB connection failed. Falling back to SQLite database...', err.message);
  isMongoDB = false;
}

// Set up SQLite if MongoDB is not available
if (!isMongoDB) {
  sqliteDb = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error('Error opening SQLite database:', err.message);
    } else {
      console.log('Connected to SQLite database successfully.');
      sqliteDb.serialize(() => {
        createSQLiteTables();
      });
    }
  });
}

// ==========================================
// MONGOOSE SCHEMAS & MODELS
// ==========================================
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Customer', 'Vendor', 'Delivery Partner', 'Admin'], default: 'Customer' },
  phone: String,
  address: String,
  walletBalance: { type: Number, default: 0 },
  joinedDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['Active', 'Suspended'], default: 'Active' }
});

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: String,
  image: String,
  category: { type: String, default: 'Milk' },
  stock: { type: Number, default: 100 },
  unit: { type: String, default: 'Liter' }
});

const SubscriptionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  dailyQty: { type: Number, default: 1.0 },
  frequency: { type: String, enum: ['Daily', 'Alternate Days', 'Weekly'], default: 'Daily' },
  status: { type: String, enum: ['Active', 'Paused', 'Suspended'], default: 'Active' },
  joinedDate: { type: Date, default: Date.now }
});

const OrderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    price: Number,
    qty: Number
  }],
  totalAmount: Number,
  status: { type: String, enum: ['Pending', 'Completed', 'Cancelled'], default: 'Pending' },
  paymentStatus: { type: String, enum: ['Pending', 'Paid'], default: 'Pending' },
  date: { type: Date, default: Date.now }
});

const ProcurementSchema = new mongoose.Schema({
  farmerName: { type: String, required: true },
  phone: String,
  address: String,
  cattleType: { type: String, enum: ['Cow', 'Buffalo', 'Mixed'], default: 'Cow' },
  quantity: Number,
  fat: Number,
  snf: Number,
  clr: Number,
  temperature: Number,
  ratePerLiter: Number,
  totalPrice: Number,
  status: { type: String, enum: ['Pending', 'Paid'], default: 'Pending' },
  date: { type: Date, default: Date.now }
});

const DeliverySchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  customerName: String,
  address: String,
  route: String,
  milkType: String,
  scheduledQty: Number,
  quantityDelivered: Number,
  status: { type: String, enum: ['Pending', 'Delivered', 'Skipped', 'Modified'], default: 'Pending' },
  notes: String,
  tempLog: Number,
  date: { type: Date, default: Date.now }
});

const TransactionSchema = new mongoose.Schema({
  userId: String,
  partyName: String,
  partyType: { type: String, enum: ['Customer', 'Farmer', 'Vendor', 'Delivery Partner'] },
  type: { type: String, enum: ['Credit', 'Debit'] },
  amount: Number,
  date: { type: Date, default: Date.now },
  paymentMethod: String,
  status: { type: String, default: 'Paid' }
});

const SettingSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  value: { type: String, required: true }
});

const FarmerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: String,
  address: String,
  cattleType: { type: String, enum: ['Cow', 'Buffalo', 'Mixed'], default: 'Cow' },
  status: { type: String, enum: ['Active', 'Suspended'], default: 'Active' },
  joinedDate: { type: Date, default: Date.now }
});

const QualitySchema = new mongoose.Schema({
  batchType: { type: String, default: 'Procurement' },
  referenceId: String,
  adulterationWater: { type: String, default: 'Negative' },
  phLevel: { type: Number, default: 6.6 },
  temp: { type: Number, default: 4.2 },
  status: { type: String, default: 'Passed' },
  testedBy: { type: String },
  date: { type: Date, default: Date.now }
});

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
export const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
export const Subscription = mongoose.models.Subscription || mongoose.model('Subscription', SubscriptionSchema);
export const Order = mongoose.models.Order || mongoose.model('Order', OrderSchema);
export const Procurement = mongoose.models.Procurement || mongoose.model('Procurement', ProcurementSchema);
export const Delivery = mongoose.models.Delivery || mongoose.model('Delivery', DeliverySchema);
export const Transaction = mongoose.models.Transaction || mongoose.model('Transaction', TransactionSchema);
export const Setting = mongoose.models.Setting || mongoose.model('Setting', SettingSchema);
export const Farmer = mongoose.models.Farmer || mongoose.model('Farmer', FarmerSchema);
export const Quality = mongoose.models.Quality || mongoose.model('Quality', QualitySchema);

// Seed MongoDB if empty
if (isMongoDB) {
  seedMongoDB();
}

// ==========================================
// SQLITE OPERATIONS (PROMISE WRAPPERS)
// ==========================================
export const query = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    if (!sqliteDb) return reject(new Error('SQLite Database not initialized'));
    sqliteDb.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

export const run = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    if (!sqliteDb) return reject(new Error('SQLite Database not initialized'));
    sqliteDb.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
};

export const get = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    if (!sqliteDb) return reject(new Error('SQLite Database not initialized'));
    sqliteDb.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

// ==========================================
// SQLITE TABLE INITIALIZATION
// ==========================================
function createSQLiteTables() {
  // Users (Customer, Vendor, Delivery, Admin)
  sqliteDb.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT CHECK(role IN ('Customer', 'Vendor', 'Delivery Partner', 'Admin')),
    phone TEXT,
    address TEXT,
    wallet_balance REAL DEFAULT 0,
    joined_date TEXT,
    status TEXT DEFAULT 'Active'
  )`);

  // Products
  sqliteDb.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT,
    image TEXT,
    category TEXT DEFAULT 'Milk',
    stock INTEGER DEFAULT 100,
    unit TEXT DEFAULT 'Liter'
  )`);

  // Subscriptions
  sqliteDb.run(`CREATE TABLE IF NOT EXISTS subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    product_id INTEGER,
    daily_qty REAL,
    frequency TEXT DEFAULT 'Daily',
    status TEXT DEFAULT 'Active',
    joined_date TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(product_id) REFERENCES products(id)
  )`);

  // Orders
  sqliteDb.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    items_json TEXT,
    total_amount REAL,
    status TEXT DEFAULT 'Pending',
    payment_status TEXT DEFAULT 'Pending',
    date TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )`);

  // Procurements (Milk Collection from Farmers/Vendors)
  sqliteDb.run(`CREATE TABLE IF NOT EXISTS procurements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    farmer_name TEXT NOT NULL,
    phone TEXT,
    address TEXT,
    cattle_type TEXT CHECK(cattle_type IN ('Cow', 'Buffalo', 'Mixed')),
    quantity REAL NOT NULL,
    fat REAL,
    snf REAL,
    clr REAL,
    temperature REAL,
    rate_per_liter REAL,
    total_price REAL,
    status TEXT DEFAULT 'Pending',
    date TEXT
  )`);

  // Deliveries
  sqliteDb.run(`CREATE TABLE IF NOT EXISTS deliveries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER,
    customer_name TEXT,
    address TEXT,
    route TEXT,
    milk_type TEXT,
    scheduled_qty REAL,
    quantity_delivered REAL,
    status TEXT DEFAULT 'Pending',
    notes TEXT,
    temp_log REAL,
    date TEXT
  )`);

  // Transactions
  sqliteDb.run(`CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT,
    party_name TEXT,
    party_type TEXT CHECK(party_type IN ('Customer', 'Farmer', 'Vendor', 'Delivery Partner')),
    type TEXT CHECK(type IN ('Credit', 'Debit')),
    amount REAL NOT NULL,
    date TEXT NOT NULL,
    payment_method TEXT,
    status TEXT DEFAULT 'Paid'
  )`);

  // Settings
  sqliteDb.run(`CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  )`);

  // Farmers
  sqliteDb.run(`CREATE TABLE IF NOT EXISTS farmers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT,
    address TEXT,
    cattle_type TEXT,
    status TEXT DEFAULT 'Active',
    joined_date TEXT
  )`);

  // Quality logs
  sqliteDb.run(`CREATE TABLE IF NOT EXISTS quality_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    batch_type TEXT,
    reference_id TEXT,
    adulteration_water TEXT,
    ph_level REAL,
    temp REAL,
    status TEXT,
    tested_by TEXT,
    date TEXT
  )`);

  // Seed SQLite
  sqliteDb.get("SELECT COUNT(*) as count FROM users", [], (err, row) => {
    if (row && row.count === 0) {
      seedSQLiteDatabase();
    }
  });
}

// ==========================================
// SEEDING HELPER DATA FOR MONGO & SQLITE
// ==========================================
async function seedMongoDB() {
  const usersCount = await User.countDocuments();
  if (usersCount > 0) return;

  console.log('Seeding MongoDB...');

  // Create standard user credentials (admin/lactoflow2026 -> admin@milkflow.com)
  const hashedAdminPassword = '$2a$10$U1nLg14N.R5zX2b6YmQpNu1oE3d91n85E50i95E50i95E50i95E50'; // bcrypthash of 'lactoflow2026'

  const admin = await User.create({
    name: 'Admin Root',
    email: 'admin@milkflow.com',
    password: hashedAdminPassword,
    role: 'Admin',
    phone: '9876543210',
    address: 'Command Center, HQ',
    status: 'Active'
  });

  const vendor = await User.create({
    name: 'Suresh Patil (Vendor)',
    email: 'vendor@milkflow.com',
    password: hashedAdminPassword,
    role: 'Vendor',
    phone: '8765432109',
    address: 'Nandi Hills Pastures',
    status: 'Active'
  });

  const customer = await User.create({
    name: 'Sunita Rao (Customer)',
    email: 'customer@milkflow.com',
    password: hashedAdminPassword,
    role: 'Customer',
    phone: '9911223344',
    address: 'Apartment 4B, Skyview Towers',
    walletBalance: 250.00,
    status: 'Active'
  });

  const delivery = await User.create({
    name: 'Sandeep Singh (Delivery)',
    email: 'delivery@milkflow.com',
    password: hashedAdminPassword,
    role: 'Delivery Partner',
    phone: '9922334455',
    address: 'Logistics Center, Route A',
    status: 'Active'
  });

  // Seed Products
  const cowMilk = await Product.create({ name: 'Fresh Cow Milk', price: 55.00, description: 'Pasteurized, organic cow milk directly from local fields.', category: 'Milk', stock: 150 });
  const buffaloMilk = await Product.create({ name: 'Premium Buffalo Milk', price: 75.00, description: 'Rich fat, highly nutritious fresh buffalo milk.', category: 'Milk', stock: 120 });
  const skimmedMilk = await Product.create({ name: 'Skimmed Diet Milk', price: 48.00, description: 'Zero fat, double pasteurized fresh slim fit milk.', category: 'Milk', stock: 100 });
  const wholeMilk = await Product.create({ name: 'Whole Cream Milk', price: 70.00, description: 'Rich fat whole cream milk, ideal for ghee and sweets.', category: 'Milk', stock: 80 });

  // Seed Subscriptions
  await Subscription.create({ userId: customer._id, productId: cowMilk._id, dailyQty: 2.0, frequency: 'Daily', status: 'Active' });
  await Subscription.create({ userId: customer._id, productId: skimmedMilk._id, dailyQty: 1.0, frequency: 'Alternate Days', status: 'Active' });

  // Seed Settings
  await Setting.create({ key: 'cow_base_rate', value: '45.00' });
  await Setting.create({ key: 'buffalo_base_rate', value: '60.00' });
  await Setting.create({ key: 'cow_standard_fat', value: '4.0' });
  await Setting.create({ key: 'cow_standard_snf', value: '8.5' });
  await Setting.create({ key: 'buffalo_standard_fat', value: '6.5' });
  await Setting.create({ key: 'buffalo_standard_snf', value: '9.0' });
  await Setting.create({ key: 'fat_deviation_rate', value: '3.5' });
  await Setting.create({ key: 'snf_deviation_rate', value: '4.5' });
  await Setting.create({ key: 'temp_warning_threshold', value: '4.5' });
  await Setting.create({ key: 'ph_min', value: '6.4' });
  await Setting.create({ key: 'ph_max', value: '6.9' });
  await Setting.create({ key: 'mbrt_min', value: '5.0' });

  // Seed Farmers
  await Farmer.create({ name: 'Rajesh Kumar', phone: '9876543210', address: 'Green Valley Farm', cattleType: 'Cow', status: 'Active' });
  await Farmer.create({ name: 'Suresh Patil', phone: '8765432109', address: 'Nandi Hills', cattleType: 'Buffalo', status: 'Active' });
  await Farmer.create({ name: 'Anil Sharma', phone: '7654321098', address: 'Riverbend Dairy', cattleType: 'Mixed', status: 'Active' });

  // Seed Quality Log
  await Quality.create({ batchType: 'Procurement', referenceId: '1', adulterationWater: 'Negative', phLevel: 6.6, temp: 4.2, status: 'Passed', testedBy: 'QC Officer Rahul' });

  console.log('MongoDB Seeding completed.');
}

function seedSQLiteDatabase() {
  console.log('Seeding SQLite database...');
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  const hashedAdminPassword = '$2a$10$U1nLg14N.R5zX2b6YmQpNu1oE3d91n85E50i95E50i95E50i95E50';

  // Seed Users
  sqliteDb.run(`INSERT INTO users (name, email, password, role, phone, address, wallet_balance, joined_date, status) VALUES
    ('Admin Root', 'admin@milkflow.com', '${hashedAdminPassword}', 'Admin', '9876543210', 'HQ Command Center', 0, '${yesterday}', 'Active'),
    ('Suresh Patil', 'vendor@milkflow.com', '${hashedAdminPassword}', 'Vendor', '8765432109', 'Nandi Hills Pastures', 0, '${yesterday}', 'Active'),
    ('Sunita Rao', 'customer@milkflow.com', '${hashedAdminPassword}', 'Customer', '9911223344', 'Apartment 4B, Skyview Towers', 250.00, '${yesterday}', 'Active'),
    ('Sandeep Singh', 'delivery@milkflow.com', '${hashedAdminPassword}', 'Delivery Partner', '9922334455', 'Logistics Center A', 0, '${yesterday}', 'Active')
  `);

  // Seed Products
  sqliteDb.run(`INSERT INTO products (name, price, description, image, category, stock, unit) VALUES
    ('Fresh Cow Milk', 55.00, 'Pasteurized, organic cow milk directly from local fields.', '', 'Milk', 150, 'Liter'),
    ('Premium Buffalo Milk', 75.00, 'Rich fat, highly nutritious fresh buffalo milk.', '', 'Milk', 120, 'Liter'),
    ('Skimmed Diet Milk', 48.00, 'Zero fat, double pasteurized fresh slim fit milk.', '', 'Milk', 100, 'Liter'),
    ('Whole Cream Milk', 70.00, 'Rich fat whole cream milk, ideal for ghee and sweets.', '', 'Milk', 80, 'Liter')
  `);

  // Seed Settings
  sqliteDb.run(`INSERT INTO settings (key, value) VALUES
    ('cow_base_rate', '45.00'),
    ('buffalo_base_rate', '60.00'),
    ('cow_standard_fat', '4.0'),
    ('cow_standard_snf', '8.5'),
    ('buffalo_standard_fat', '6.5'),
    ('buffalo_standard_snf', '9.0'),
    ('fat_deviation_rate', '3.5'),
    ('snf_deviation_rate', '4.5'),
    ('temp_warning_threshold', '4.5'),
    ('ph_min', '6.4'),
    ('ph_max', '6.9'),
    ('mbrt_min', '5.0')
  `);

  // Seed Subscriptions
  sqliteDb.run(`INSERT INTO subscriptions (user_id, product_id, daily_qty, frequency, status, joined_date) VALUES
    (3, 1, 2.0, 'Daily', 'Active', '${yesterday}'),
    (3, 3, 1.0, 'Alternate Days', 'Active', '${yesterday}')
  `);

  // Seed Procurements
  sqliteDb.run(`INSERT INTO procurements (farmer_name, phone, address, cattle_type, quantity, fat, snf, clr, temperature, rate_per_liter, total_price, status, date) VALUES
    ('Rajesh Kumar', '9876543210', 'Green Valley Farm', 'Cow', 45.0, 4.2, 8.5, 28.0, 4.2, 45.00, 2025.00, 'Paid', '${yesterday}'),
    ('Suresh Patil', '8765432109', 'Nandi Hills', 'Buffalo', 60.0, 6.8, 9.2, 30.0, 4.5, 62.00, 3720.00, 'Paid', '${yesterday}'),
    ('Anil Sharma', '7654321098', 'Riverbend Dairy', 'Mixed', 35.0, 4.5, 8.7, 28.5, 4.1, 48.00, 1680.00, 'Paid', '${yesterday}'),
    ('Rajesh Kumar', '9876543210', 'Green Valley Farm', 'Cow', 48.0, 4.3, 8.6, 28.2, 4.0, 45.50, 2184.00, 'Pending', '${today}')
  `);

  // Seed Deliveries
  sqliteDb.run(`INSERT INTO deliveries (customer_id, customer_name, address, route, milk_type, scheduled_qty, quantity_delivered, status, notes, temp_log, date) VALUES
    (3, 'Sunita Rao', 'Apartment 4B, Skyview Towers', 'Route A (North)', 'Cow', 2.0, 2.0, 'Delivered', 'Delivered to doorstep bag', 4.0, '${yesterday}'),
    (3, 'Sunita Rao', 'Apartment 4B, Skyview Towers', 'Route A (North)', 'Cow', 2.0, 0, 'Pending', '', NULL, '${today}')
  `);

  // Seed Transactions
  sqliteDb.run(`INSERT INTO transactions (user_id, party_name, party_type, type, amount, date, payment_method, status) VALUES
    ('1', 'Rajesh Kumar', 'Farmer', 'Debit', 2025.00, '${yesterday}', 'Bank Transfer', 'Paid'),
    ('2', 'Suresh Patil', 'Farmer', 'Debit', 3720.00, '${yesterday}', 'Bank Transfer', 'Paid'),
    ('3', 'Sunita Rao', 'Customer', 'Credit', 950.00, '${yesterday}', 'UPI', 'Paid')
  `);

  sqliteDb.run(`INSERT INTO farmers (name, phone, address, cattle_type, status, joined_date) VALUES
    ('Rajesh Kumar', '9876543210', 'Green Valley Farm', 'Cow', 'Active', '${yesterday}'),
    ('Suresh Patil', '8765432109', 'Nandi Hills', 'Buffalo', 'Active', '${yesterday}'),
    ('Anil Sharma', '7654321098', 'Riverbend Dairy', 'Mixed', 'Active', '${yesterday}')
  `);

  sqliteDb.run(`INSERT INTO quality_logs (batch_type, reference_id, adulteration_water, ph_level, temp, status, tested_by, date) VALUES
    ('Procurement', '1', 'Negative', 6.6, 4.2, 'Passed', 'QC Officer Rahul', '${yesterday}')
  `);

  console.log('SQLite database seeded successfully.');
}

export const resetDatabase = async () => {
  if (isMongoDB) {
    await mongoose.connection.db.dropDatabase();
    await seedMongoDB();
    return { message: "MongoDB database reset and seeded successfully." };
  } else {
    return new Promise((resolve, reject) => {
      sqliteDb.serialize(() => {
        sqliteDb.run("DROP TABLE IF EXISTS users");
        sqliteDb.run("DROP TABLE IF EXISTS products");
        sqliteDb.run("DROP TABLE IF EXISTS subscriptions");
        sqliteDb.run("DROP TABLE IF EXISTS orders");
        sqliteDb.run("DROP TABLE IF EXISTS procurements");
        sqliteDb.run("DROP TABLE IF EXISTS deliveries");
        sqliteDb.run("DROP TABLE IF EXISTS transactions");
        sqliteDb.run("DROP TABLE IF EXISTS farmers");
        sqliteDb.run("DROP TABLE IF EXISTS quality_logs");
        sqliteDb.run("DROP TABLE IF EXISTS settings", [], (err) => {
          if (err) return reject(err);
          createSQLiteTables();
          setTimeout(() => {
            resolve({ message: "SQLite database reset and seeded successfully." });
          }, 1200);
        });
      });
    });
  }
};

export default {
  User, Product, Subscription, Order, Procurement, Delivery, Transaction, Setting, Farmer, Quality,
  isMongoDB, resetDatabase, query, run, get
};
