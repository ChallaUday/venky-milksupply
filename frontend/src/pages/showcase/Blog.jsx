import React from 'react';
import { Calendar, User, ChevronRight } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: 'Why Milk Temp Logs Matter: Cold Chain Food Safety',
      desc: 'Understanding the biological parameters of lacto temperature settings and why keeping fresh milk under 4°C is essential to block bacterial development.',
      date: 'July 2, 2026',
      author: 'Smitha Patel (Lab Lead)',
      tag: 'Food Safety',
      emoji: '❄️'
    },
    {
      title: 'Dynamic Milk Pricing: FAT and SNF Coefficients Explained',
      desc: 'How automated milk value estimations support regional cooperative farmers by settling rates based on chemical purity metrics.',
      date: 'June 28, 2026',
      author: 'Rajesh Kumar (Solution Architect)',
      tag: 'Cooperative Finance',
      emoji: '📊'
    },
    {
      title: 'Optimizing Delivery Routines in Urban Smart Networks',
      desc: 'Behind the scenes of MilkFlow logistics dispatcher console algorithms that group morning route dispatches to minimize carbon footprint.',
      date: 'June 15, 2026',
      author: 'Sandeep Singh (Logistics Lead)',
      tag: 'Supply Chain',
      emoji: '🚚'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-12 animate-fade-in">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Dairy Insights & Blog</h1>
        <p className="text-slate-500 font-semibold text-sm max-w-xl mx-auto">
          Explore technical insights, chemical safety measures, and logistics strategies from the MilkFlow team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post, idx) => (
          <div key={idx} className="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between hover:shadow-md transition duration-300">
            <div className="p-6 space-y-4">
              <span className="bg-blue-50 text-blue-600 text-[9px] font-bold uppercase px-3 py-1 rounded-full">{post.tag}</span>
              <h3 className="text-base font-extrabold text-slate-900 leading-snug">{post.title}</h3>
              <p className="text-slate-500 text-[10px] leading-relaxed font-semibold">{post.desc}</p>
            </div>
            
            <div className="p-6 pt-0 border-t border-slate-50 flex items-center justify-between text-[10px] text-slate-400 font-semibold">
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
              <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {post.author}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
