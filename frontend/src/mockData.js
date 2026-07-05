// Mock data for offline operations and initial seeding
export const initialFarmers = [
  { id: 1, name: 'Rajesh Kumar', phone: '9876543210', address: 'Green Valley Farm, Sec 4', cattle_type: 'Cow', bank_account: 'XX1234567890', joined_date: '2026-01-10', status: 'Active' },
  { id: 2, name: 'Suresh Patil', phone: '8765432109', address: 'Nandi Hills, Lane 2', cattle_type: 'Buffalo', bank_account: 'XX9876543210', joined_date: '2026-02-15', status: 'Active' },
  { id: 3, name: 'Anil Sharma', phone: '7654321098', address: 'Riverbend Dairy, Block C', cattle_type: 'Mixed', bank_account: 'XX4567890123', joined_date: '2026-03-01', status: 'Active' },
  { id: 4, name: 'Mahesh Patel', phone: '6543210987', address: 'Highland Pastures', cattle_type: 'Cow', bank_account: 'XX3210987654', joined_date: '2026-04-12', status: 'Active' }
];

export const initialCustomers = [
  { id: 1, name: 'Sunita Rao', phone: '9911223344', address: 'Apartment 4B, Skyview Towers', route: 'Route A (North)', milk_type: 'Cow', daily_qty: 2.0, frequency: 'Daily', joined_date: '2026-01-15', status: 'Active' },
  { id: 2, name: 'Vikram Malhotra', phone: '9922334455', address: 'Villa 12, Whispering Pines', route: 'Route B (South)', milk_type: 'Buffalo', daily_qty: 1.5, frequency: 'Daily', joined_date: '2026-02-20', status: 'Active' },
  { id: 3, name: 'Deepa Nair', phone: '9933445566', address: 'Flat 102, Orchid Residency', route: 'Route A (North)', milk_type: 'Skimmed', daily_qty: 1.0, frequency: 'Alternate Days', joined_date: '2026-03-05', status: 'Active' },
  { id: 4, name: 'Amit Verma', phone: '9944556677', address: 'House 56, Sector 12', route: 'Route C (East)', milk_type: 'Whole', daily_qty: 3.0, frequency: 'Daily', joined_date: '2026-04-01', status: 'Active' },
  { id: 5, name: 'Rohan Das', phone: '9955667788', address: 'Duplex 8, Green Meadows', route: 'Route B (South)', milk_type: 'Cow', daily_qty: 1.5, frequency: 'Daily', joined_date: '2026-04-20', status: 'Active' }
];

export const initialProcurements = [
  { id: 1, farmer_id: 1, farmer_name: 'Rajesh Kumar', cattle_type: 'Cow', date: '2026-07-04', shift: 'Morning', quantity: 45.0, fat: 4.2, snf: 8.5, clr: 28.0, temperature: 4.2, rate_per_liter: 45.00, total_price: 2025.00, status: 'Paid' },
  { id: 2, farmer_id: 2, farmer_name: 'Suresh Patil', cattle_type: 'Buffalo', date: '2026-07-04', shift: 'Morning', quantity: 60.0, fat: 6.8, snf: 9.2, clr: 30.0, temperature: 4.5, rate_per_liter: 62.00, total_price: 3720.00, status: 'Paid' },
  { id: 3, farmer_id: 3, farmer_name: 'Anil Sharma', cattle_type: 'Mixed', date: '2026-07-04', shift: 'Morning', quantity: 35.0, fat: 4.5, snf: 8.7, clr: 28.5, temperature: 4.1, rate_per_liter: 48.00, total_price: 1680.00, status: 'Paid' },
  { id: 4, farmer_id: 1, farmer_name: 'Rajesh Kumar', cattle_type: 'Cow', date: '2026-07-04', shift: 'Evening', quantity: 40.0, fat: 4.1, snf: 8.4, clr: 27.5, temperature: 4.3, rate_per_liter: 44.50, total_price: 1780.00, status: 'Pending' },
  { id: 5, farmer_id: 2, farmer_name: 'Suresh Patil', cattle_type: 'Buffalo', date: '2026-07-04', shift: 'Evening', quantity: 55.0, fat: 6.9, snf: 9.1, clr: 30.5, temperature: 4.6, rate_per_liter: 62.50, total_price: 3437.50, status: 'Pending' },
  { id: 6, farmer_id: 1, farmer_name: 'Rajesh Kumar', cattle_type: 'Cow', date: '2026-07-05', shift: 'Morning', quantity: 48.0, fat: 4.3, snf: 8.6, clr: 28.2, temperature: 4.0, rate_per_liter: 45.50, total_price: 2184.00, status: 'Pending' },
  { id: 7, farmer_id: 2, farmer_name: 'Suresh Patil', cattle_type: 'Buffalo', date: '2026-07-05', shift: 'Morning', quantity: 65.0, fat: 6.7, snf: 9.0, clr: 29.8, temperature: 4.4, rate_per_liter: 61.20, total_price: 3978.00, status: 'Pending' },
  { id: 8, farmer_id: 3, farmer_name: 'Anil Sharma', cattle_type: 'Mixed', date: '2026-07-05', shift: 'Morning', quantity: 38.0, fat: 4.6, snf: 8.8, clr: 29.0, temperature: 4.2, rate_per_liter: 49.00, total_price: 1862.00, status: 'Pending' }
];

export const initialDeliveries = [
  { id: 1, customer_id: 1, customer_name: 'Sunita Rao', route: 'Route A (North)', milk_type: 'Cow', scheduled_qty: 2.0, quantity_delivered: 2.0, date: '2026-07-04', shift: 'Morning', status: 'Delivered', notes: 'Delivered to doorstep bag', temp_log: 4.0 },
  { id: 2, customer_id: 2, customer_name: 'Vikram Malhotra', route: 'Route B (South)', milk_type: 'Buffalo', scheduled_qty: 1.5, quantity_delivered: 1.5, date: '2026-07-04', shift: 'Morning', status: 'Delivered', notes: 'Ring bell', temp_log: 4.2 },
  { id: 3, customer_id: 3, customer_name: 'Deepa Nair', route: 'Route A (North)', milk_type: 'Skimmed', scheduled_qty: 1.0, quantity_delivered: 0.0, date: '2026-07-04', shift: 'Morning', status: 'Skipped', notes: 'On vacation', temp_log: 4.1 },
  { id: 4, customer_id: 4, customer_name: 'Amit Verma', route: 'Route C (East)', milk_type: 'Whole', scheduled_qty: 3.0, quantity_delivered: 3.0, date: '2026-07-04', shift: 'Morning', status: 'Delivered', notes: 'Handed over directly', temp_log: 4.5 },
  { id: 5, customer_id: 5, customer_name: 'Rohan Das', route: 'Route B (South)', milk_type: 'Cow', scheduled_qty: 1.5, quantity_delivered: 1.0, date: '2026-07-04', shift: 'Morning', status: 'Modified', notes: 'Customer requested only 1L', temp_log: 4.3 },
  { id: 6, customer_id: 1, customer_name: 'Sunita Rao', route: 'Route A (North)', milk_type: 'Cow', scheduled_qty: 2.0, quantity_delivered: 2.0, date: '2026-07-05', shift: 'Morning', status: 'Delivered', notes: 'Delivered', temp_log: 3.9 },
  { id: 7, customer_id: 2, customer_name: 'Vikram Malhotra', route: 'Route B (South)', milk_type: 'Buffalo', scheduled_qty: 1.5, quantity_delivered: 1.5, date: '2026-07-05', shift: 'Morning', status: 'Pending', notes: '', temp_log: null },
  { id: 8, customer_id: 4, customer_name: 'Amit Verma', route: 'Route C (East)', milk_type: 'Whole', scheduled_qty: 3.0, quantity_delivered: 3.0, date: '2026-07-05', shift: 'Morning', status: 'Pending', notes: '', temp_log: null },
  { id: 9, customer_id: 5, customer_name: 'Rohan Das', route: 'Route B (South)', milk_type: 'Cow', scheduled_qty: 1.5, quantity_delivered: 1.5, date: '2026-07-05', shift: 'Morning', status: 'Pending', notes: '', temp_log: null }
];

export const initialQualityLogs = [
  { id: 1, batch_type: 'Procurement', reference_id: 1, date: '2026-07-04', adulteration_water: 'Negative', adulteration_starch: 'Negative', adulteration_urea: 'Negative', ph_level: 6.6, mbrt_hours: 7.5, temperature: 4.2, status: 'Passed', tested_by: 'QC Officer Rahul' },
  { id: 2, batch_type: 'Procurement', reference_id: 2, date: '2026-07-04', adulteration_water: 'Negative', adulteration_starch: 'Negative', adulteration_urea: 'Negative', ph_level: 6.7, mbrt_hours: 8.0, temperature: 4.5, status: 'Passed', tested_by: 'QC Officer Rahul' },
  { id: 3, batch_type: 'Bulk Storage', reference_id: null, date: '2026-07-05', adulteration_water: 'Negative', adulteration_starch: 'Negative', adulteration_urea: 'Negative', ph_level: 6.6, mbrt_hours: 7.2, temperature: 3.8, status: 'Passed', tested_by: 'Lab Lead Smitha' }
];

export const initialTransactions = [
  { id: 1, party_type: 'Farmer', party_name: 'Rajesh Kumar', party_id: 1, type: 'Debit', amount: 2025.00, date: '2026-07-04', payment_method: 'Bank Transfer', status: 'Paid' },
  { id: 2, party_type: 'Farmer', party_name: 'Suresh Patil', party_id: 2, type: 'Debit', amount: 3720.00, date: '2026-07-04', payment_method: 'Bank Transfer', status: 'Paid' },
  { id: 3, party_type: 'Farmer', party_name: 'Anil Sharma', party_id: 3, type: 'Debit', amount: 1680.00, date: '2026-07-04', payment_method: 'UPI', status: 'Paid' },
  { id: 4, party_type: 'Customer', party_name: 'Sunita Rao', party_id: 1, type: 'Credit', amount: 950.00, date: '2026-07-04', payment_method: 'UPI', status: 'Paid' },
  { id: 5, party_type: 'Customer', party_name: 'Vikram Malhotra', party_id: 2, type: 'Credit', amount: 1200.00, date: '2026-07-04', payment_method: 'Cash', status: 'Paid' }
];

export const calculateMilkRate = (cattleType, fat, snf) => {
  let baseRate = cattleType === 'Cow' ? 45.00 : 60.00;
  let standardFat = cattleType === 'Cow' ? 4.0 : 6.5;
  let standardSnf = cattleType === 'Cow' ? 8.5 : 9.0;
  let fatDevRate = 3.5;
  let snfDevRate = 4.5;

  try {
    const localSettings = localStorage.getItem('lf_admin_settings');
    if (localSettings) {
      const settings = JSON.parse(localSettings);
      baseRate = cattleType === 'Cow' ? parseFloat(settings.cow_base_rate || 45) : parseFloat(settings.buffalo_base_rate || 60);
      standardFat = cattleType === 'Cow' ? parseFloat(settings.cow_standard_fat || 4) : parseFloat(settings.buffalo_standard_fat || 6.5);
      standardSnf = cattleType === 'Cow' ? parseFloat(settings.cow_standard_snf || 8.5) : parseFloat(settings.buffalo_standard_snf || 9);
      fatDevRate = parseFloat(settings.fat_deviation_rate ?? 3.5);
      snfDevRate = parseFloat(settings.snf_deviation_rate ?? 4.5);
    }
  } catch (e) {
    console.error("Error reading local pricing settings", e);
  }

  const fatDiff = fat - standardFat;
  const snfDiff = snf - standardSnf;
  const ratePerLiter = baseRate + (fatDiff * fatDevRate) + (snfDiff * snfDevRate);
  return Math.max(30.00, Number(ratePerLiter.toFixed(2)));
};
