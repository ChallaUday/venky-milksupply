import React from 'react';
import { Target, Heart, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="relative text-slate-800 min-h-screen py-16 text-xs font-semibold">
      <div className="max-w-4xl mx-auto px-6 space-y-16 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Our Mission & Architecture</h2>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed font-semibold">
            Empowering regional dairy cooperatives with robust digital tools to maximize production transparency and maintain strict quality standards.
          </p>
        </div>

        {/* Core Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel p-6 rounded-2xl space-y-3">
            <div className="bg-blue-50 p-2.5 rounded-xl w-fit border border-blue-100">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Empowering Farmers</h3>
            <p className="text-slate-500 leading-relaxed font-semibold">
              Providing clear FAT/SNF rate metrics so dairy farmers receive fair value for their product on every collection.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-3">
            <div className="bg-emerald-50 p-2.5 rounded-xl w-fit border border-emerald-100">
              <Award className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Quality Assurance</h3>
            <p className="text-slate-500 leading-relaxed font-semibold">
              Validating physical milk chemistry and maintaining continuous cold-chain logs to ensure food safety limits.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-3">
            <div className="bg-indigo-50 p-2.5 rounded-xl w-fit border border-indigo-100">
              <Heart className="w-5 h-5 text-indigo-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Unified Flow</h3>
            <p className="text-slate-500 leading-relaxed font-semibold">
              Connecting laboratories, warehouses, drivers, and accountants into a singular real-time operating dashboard.
            </p>
          </div>
        </div>

        {/* Tech Stack Specs Table */}
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">System Architecture & Technology Stack</h3>
            <p className="text-xs text-slate-400 mt-1 font-semibold">Technical breakdown of the MilkFlow platform.</p>
          </div>
          
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase">
                <th className="px-6 py-4">Component</th>
                <th className="px-6 py-4">Technology Used</th>
                <th className="px-6 py-4">Responsibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {[
                { component: 'Frontend Core', tech: 'React 18, Vite.js', desc: 'SPA Views, local state orchestration, and styling.' },
                { component: 'User Interface', tech: 'Tailwind CSS, Light Mode Panels', desc: 'Custom shadows, clean slide-in transitions, and full responsive grids.' },
                { component: 'Database Storage', tech: 'MongoDB Mongoose (SQLite fallback)', desc: 'Dual storage engines for local sandbox execution and cloud synchronization.' },
                { component: 'Backend Server', tech: 'Node.js, Express.js, JWT, Bcrypt', desc: 'Procurement pricing math, route planning, secure tokens verification, and admin configuration APIs.' },
                { component: 'Offline Sandbox Mode', tech: 'LocalStorage Fallback', desc: 'Guarantees complete dashboard operability even when backend is offline.' }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition">
                  <td className="px-6 py-4 font-bold text-slate-900">{row.component}</td>
                  <td className="px-6 py-4 text-blue-600 font-bold">{row.tech}</td>
                  <td className="px-6 py-4 text-slate-500 font-semibold">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default About;
