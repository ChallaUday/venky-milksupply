import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    {
      q: 'How is the milk price calculated for farmers?',
      a: 'Milk pricing is determined dynamically based on the FAT and SNF content of the batch. Standard rates are set by the admin (e.g. 4.0% FAT / 8.5% SNF for Cow milk). Deviations from these standards adjust the payout rate per liter upward or downward according to configured coefficients.'
    },
    {
      q: 'Can I pause my dairy subscription if I am traveling?',
      a: 'Yes, absolutely! Customers can log in to their dashboard and click "Pause" on their active subscription. Deliveries will stop immediately and can be resumed with a single click when you return.'
    },
    {
      q: 'How does the cold chain temperature tracking work?',
      a: 'Every step of the delivery route is monitored. Dispatch partners log the temperature of bulk containers and delivery logs. If a reading exceeds the warning threshold (e.g. 4.5°C), the system triggers warnings to assure food safety.'
    },
    {
      q: 'How do I add money to my wallet?',
      a: 'Customers can load funds securely using mock UPI or card payments directly from the Wallet panel in their dashboard. Subscriptions and one-time orders will automatically deduct from this wallet balance.'
    }
  ];

  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-12 animate-fade-in">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Frequently Asked Questions</h1>
        <p className="text-slate-500 font-semibold text-sm max-w-xl mx-auto">
          Need help? Here are the most common questions regarding our smart dairy operations.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="glass-panel rounded-2xl overflow-hidden transition duration-300">
              <button
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full p-6 text-left flex justify-between items-center font-bold text-slate-900 hover:bg-slate-50 transition"
              >
                <span className="flex items-center gap-2.5 text-xs"><HelpCircle className="w-5 h-5 text-blue-600 shrink-0" /> {faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isOpen && (
                <div className="px-6 pb-6 text-slate-500 text-xs leading-relaxed font-semibold">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FAQ;
