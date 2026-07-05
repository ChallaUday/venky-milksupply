import React from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';

const SubscriptionPlans = ({ onSelectPlan }) => {
  const plans = [
    {
      name: 'Rozana (Daily Morning)',
      price: '₹1,650',
      period: 'month',
      desc: 'Fresh Cow Milk delivered every single morning to your doorstep before 7:00 AM.',
      features: [
        'Free doorstep delivery before 7:00 AM',
        'Pause / Resume anytime via dashboard',
        'Add extra liters up to 10:00 PM yesterday',
        'Direct support for tea/coffee household needs'
      ],
      popular: false,
      color: 'bg-blue-600'
    },
    {
      name: 'Creamy Buffalo (Alternate Days)',
      price: '₹2,250',
      period: 'month',
      desc: 'Rich fat Buffalo Milk delivered alternate mornings. Perfect for curd & ghee prep.',
      features: [
        'Free delivery alternate mornings',
        'High fat content (6.8% - 7.5% FAT)',
        'Skip delivery button enabled',
        'Custom quantity limits per drop'
      ],
      popular: true,
      color: 'bg-indigo-600'
    },
    {
      name: 'Weekend Feast (Sat & Sun)',
      price: '₹950',
      period: 'month',
      desc: 'Double quantity milk delivered on weekends for your special dessert preparations.',
      features: [
        'Saturday & Sunday morning deliveries',
        'Complementary butter samples monthly',
        'Priority express route allocation',
        'A2 Cow Milk preference option'
      ],
      popular: false,
      color: 'bg-emerald-600'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-12 animate-fade-in">
      <div className="text-center space-y-4">
        <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">Indian Household Plans</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Monthly Milk Subscriptions</h1>
        <p className="text-slate-500 font-semibold text-sm max-w-xl mx-auto">
          Choose a plan tailored to your household schedule. No lock-in periods. Pay via wallet refills.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, idx) => (
          <div key={idx} className={`glass-panel p-8 rounded-3xl flex flex-col justify-between relative hover:scale-[1.02] transition-transform duration-300 ${plan.popular ? 'border-indigo-500 ring-2 ring-indigo-500/20' : ''}`}>
            {plan.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white font-extrabold text-[9px] uppercase px-4 py-1.5 rounded-full tracking-wider shadow-sm">
                Most Popular
              </span>
            )}
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">{plan.name}</h3>
                <p className="text-slate-400 text-[10px] leading-relaxed mt-1 font-semibold">{plan.desc}</p>
              </div>

              <div className="flex items-baseline">
                <span className="text-3xl font-black text-slate-900">{plan.price}</span>
                <span className="text-slate-400 text-xs font-semibold">/{plan.period}</span>
              </div>

              <ul className="space-y-3 pt-4 border-t border-slate-100 font-semibold text-[11px] text-slate-600">
                {plan.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => onSelectPlan(plan)}
              className={`w-full py-3.5 mt-8 text-xs font-bold text-white rounded-xl shadow-md transition flex items-center justify-center gap-2 ${plan.color}`}
            >
              Select Plan <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubscriptionPlans;
