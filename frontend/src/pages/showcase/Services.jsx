import React from 'react';
import { ClipboardList, ShieldAlert, Truck, DollarSign, Settings, Users } from 'lucide-react';

const Services = () => {
  const serviceList = [
    {
      title: 'Precision Milk Collection (Procurement)',
      description: 'Dynamic procurement logs utilizing standard FAT/SNF profiles. Includes support for morning/evening shifts and cattle-type calibration (Cow vs. Buffalo).',
      icon: ClipboardList,
      color: 'text-blue-600',
      bg: 'bg-blue-50 border border-blue-100/50'
    },
    {
      title: 'Chemical Safety QC Labs',
      description: 'Chemical panel sheets inspecting for starch, urea, and water dilutions. Automated test status determination prevents bad batches from entering bulk silos.',
      icon: ShieldAlert,
      color: 'text-rose-600',
      bg: 'bg-rose-50 border border-rose-100/50'
    },
    {
      title: 'Logistics Manifests & Dispatch',
      description: 'Route assignment, vehicle identification registries, and cold-chain temperature verification. Drivers register delivered liters with notes directly to operators.',
      icon: Truck,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50 border border-indigo-100/50'
    },
    {
      title: 'Farmer Payouts & General Ledger',
      description: 'Unified billing system. Operators trigger UPI or NEFT bank transfers based on pending milk collection balances, and log client incoming invoices.',
      icon: DollarSign,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50 border border-emerald-100/50'
    },
    {
      title: 'Access Control & Registry Audit',
      description: 'Authorize inspectors, technicians, and operators. Revoke permissions, log activity timestamps, and monitor user sessions securely.',
      icon: Users,
      color: 'text-purple-600',
      bg: 'bg-purple-50 border border-purple-100/50'
    },
    {
      title: 'Global System Configurations',
      description: 'Set base pricing parameters, temperature limits, and acidity warning thresholds that automatically synchronize across operator consoles.',
      icon: Settings,
      color: 'text-amber-600',
      bg: 'bg-amber-50 border border-amber-100/50'
    }
  ];

  return (
    <div className="relative text-slate-800 min-h-screen py-16 text-xs">
      <div className="max-w-6xl mx-auto px-6 space-y-12 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Platform Services & Capabilities</h2>
          <p className="text-sm text-slate-500 leading-relaxed font-semibold">
            MilkFlow connects every link of the dairy value chain—from remote collection points to urban delivery hubs—within a single high-performance dashboard.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceList.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="glass-panel p-8 rounded-3xl space-y-4 hover:scale-[1.01] transition-all duration-300">
                <div className={`w-12 h-12 ${service.bg} rounded-2xl flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${service.color}`} />
                </div>
                <h3 className="text-base font-bold text-slate-900">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed font-semibold">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;
