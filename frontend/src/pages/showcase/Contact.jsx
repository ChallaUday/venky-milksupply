import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
      alert('Message sent successfully!');
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-12 animate-fade-in">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Get in Touch</h1>
        <p className="text-slate-500 font-semibold text-sm max-w-xl mx-auto">
          Contact our operations team for vendor registrations, cooperative setups, or logistics inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-extrabold text-slate-900">Cooperative Head Office</h3>
            <p className="text-slate-500 text-xs font-semibold leading-relaxed">
              MilkFlow Enterprise Solutions Ltd.<br />
              Logistics Center, Route A, North Zone.<br />
              Support: support@milkflow.com
            </p>
          </div>

          <div className="space-y-4 font-bold text-xs text-slate-700">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 p-2.5 rounded-xl border border-blue-100"><Mail className="w-5 h-5 text-blue-600" /></div>
              <span>support@milkflow.com</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-indigo-50 p-2.5 rounded-xl border border-indigo-100"><Phone className="w-5 h-5 text-indigo-600" /></div>
              <span>+1 (800) MILK-FLOW</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-100"><MapPin className="w-5 h-5 text-emerald-600" /></div>
              <span>Headquarters: Bengaluru, KA, India</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-3xl space-y-4 font-semibold text-xs text-slate-800">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Your Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter name"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Email Address</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="name@company.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Message / Inquiry</label>
            <textarea
              required
              rows="4"
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Describe your inquiry..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 transition"
          >
            <Send className="w-4 h-4" /> Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
