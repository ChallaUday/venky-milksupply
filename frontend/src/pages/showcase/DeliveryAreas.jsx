import React from 'react';
import { MapPin, Shield, Check } from 'lucide-react';

const DeliveryAreas = () => {
  const sectors = [
    { name: 'West Hyderabad (IT Corridor)', time: '5:00 AM - 7:00 AM', status: 'High Coverage', areas: ['Gachibowli', 'Madhapur', 'Kondapur', 'Hitec City', 'Jubilee Hills', 'Banjara Hills'] },
    { name: 'North-West Hyderabad', time: '5:30 AM - 7:30 AM', status: 'Full Coverage', areas: ['Kukatpally', 'Miyapur', 'Nizampet', 'Hafeezpet', 'Chandanagar', 'Lingampally'] },
    { name: 'Central & Secunderabad', time: '6:00 AM - 8:00 AM', status: 'High Coverage', areas: ['Begumpet', 'Somajiguda', 'Ameerpet', 'Secunderabad Main', 'Marredpally', 'Sainikpuri'] },
    { name: 'East & South Hyderabad', time: '6:30 AM - 8:30 AM', status: 'Expanding Coverage', areas: ['Uppal', 'LB Nagar', 'Nadergul', 'Malakpet', 'Himayatnagar', 'Mehdipatnam'] }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-12 animate-fade-in">
      <div className="text-center space-y-4">
        <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">Hyderabad Operations</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Active Delivery Areas</h1>
        <p className="text-slate-500 font-semibold text-sm max-w-xl mx-auto">
          We deliver fresh milk daily across major apartments, villas, and residential sectors of Hyderabad.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sectors.map((sec, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-3xl space-y-4 flex flex-col justify-between hover:border-blue-500/20 transition duration-300">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1 text-slate-900 font-extrabold text-sm"><MapPin className="w-5 h-5 text-blue-600" /> {sec.name}</span>
                <span className="bg-emerald-50 text-emerald-600 text-[9px] font-bold uppercase px-2.5 py-1 rounded-full border border-emerald-100">{sec.status}</span>
              </div>
              <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">Delivery Timings: {sec.time}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 font-semibold text-xs text-slate-700">
              {sec.areas.map((a, aIdx) => (
                <div key={aIdx} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                  <span>{a}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeliveryAreas;
