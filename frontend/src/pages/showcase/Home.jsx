import React from 'react';
import { ShieldCheck, Truck, BarChart3, ChevronRight, Cpu, CloudLightning, Award, CheckCircle, Quote } from 'lucide-react';
import heroBg from '../../assets/hero-bg.png';
import cowImg from '../../assets/images/cow.png';
import buffaloImg from '../../assets/images/buffalo.png';

const Home = ({ navigate }) => {
  return (
    <div className="relative text-slate-800 min-h-screen overflow-hidden text-xs">
      {/* Background Gradient Halos (Soft light blue and indigo) */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-indigo-100/25 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Hero Section */}
      <section
        className="w-full px-0 py-0 text-center relative z-10 overflow-hidden"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
          height: '100vh',
        }}
      >
        <div className="absolute inset-0 bg-slate-950/70" />
        <div className="relative z-10 flex flex-col items-center justify-start h-full px-6 pt-52 space-y-4">
        {/* Release Pill Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full text-[10px] font-bold text-blue-600 tracking-wider uppercase animate-fade-in shadow-sm">
          <Cpu className="w-3.5 h-3.5" /> MilkFlow Smart Dairy Network India
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
          <span className="block">Fresh Milk Delivered daily</span>
          <span className="block">to your doorstep in <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Kakinada</span></span>
        </h1>

        <p className="text-sm text-slate-100 max-w-2xl mx-auto leading-relaxed font-semibold">
          Get farm-fresh cow milk and high-fat buffalo milk directly in Kakinada.
        </p>

        {/* Hero CTAs */}
        <div className="flex justify-center gap-4 pt-4">
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/10 transition duration-300 flex items-center gap-2"
          >
            Launch Command Center
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate('/services')}
            className="px-6 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition duration-300 shadow-sm"
          >
            Explore Tech Specs
          </button>
        </div>
      </div>
      </section>

      {/* Metrics Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { value: '500+ Liters', label: 'Milk Procured Daily', icon: CloudLightning, color: 'text-blue-600', bg: 'bg-blue-50 border border-blue-100/50' },
            { value: '500+ Farmers', label: 'Cooperative Network', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50 border border-emerald-100/50' },
            { value: '99.8%', label: 'Cold-Chain Integrity Rate', icon: Truck, color: 'text-indigo-600', bg: 'bg-indigo-50 border border-indigo-100/50' },
            { value: 'Instant Payout', label: 'FAT/SNF Bank Settlements', icon: BarChart3, color: 'text-amber-600', bg: 'bg-amber-50 border border-amber-100/50' },
          ].map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div key={idx} className="glass-panel p-6 rounded-2xl flex flex-col justify-between group hover:scale-[1.02] transition-transform duration-300">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-2xl font-extrabold text-slate-900 mt-1">{metric.value}</span>
                  <div className={`p-2.5 rounded-xl ${metric.bg}`}>
                    <Icon className={`w-5 h-5 ${metric.color}`} />
                  </div>
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{metric.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 1: How It Works (Farm to Doorstep Cycle) */}
      <section className="max-w-6xl mx-auto px-6 py-16 relative z-10 space-y-12 bg-white/40 rounded-3xl border border-slate-100">
        <div className="text-center space-y-2">
          <span className="bg-blue-50 text-blue-600 text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">The Pure Cycle</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Farm to Kitchen in 12 Hours</h2>
          <p className="text-sm text-slate-500 font-semibold max-w-xl mx-auto">Our automated system tracks every drop from local rural dairies to your urban doorstep.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Rural Collection', desc: 'Farmers bring milk to local centers where FAT/SNF profiles determine payouts automatically.' },
            { step: '02', title: 'QC Chemical Screen', desc: 'Every batch is scanned in real-time for adulteration, water dilution, pH levels, and MBRT benchmarks.' },
            { step: '03', title: 'Chilled Transit', desc: 'Milk is chilled instantly below 4°C and loaded into sensor-equipped refrigerated dispatch vans.' },
            { step: '04', title: 'Doorstep Delivery', desc: 'Local delivery partners drop off your fresh milk bottle before 7:00 AM every morning.' }
          ].map((item, idx) => (
            <div key={idx} className="relative p-6 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-3 group hover:border-blue-500/30 transition duration-300">
              <span className="text-3xl font-black text-blue-100 group-hover:text-blue-200 transition">{item.step}</span>
              <h4 className="font-extrabold text-sm text-slate-950">{item.title}</h4>
              <p className="text-slate-400 font-semibold text-[10px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Why MilkFlow (Pure Benefits) */}
      <section className="max-w-6xl mx-auto px-6 py-20 relative z-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="bg-indigo-50 text-indigo-600 text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">Our Promise</span>
            <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">What makes our milk taste so rich?</h2>
            <p className="text-sm text-slate-500 leading-relaxed font-semibold">
              Unlike industrial milk processors, we do not combine multiple milk variants or extract natural fat. You get pure fat milk exactly as the cows and buffaloes yield.
            </p>
            
            <div className="space-y-3.5 text-xs font-semibold text-slate-700">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>Zero preservatives, milk powders, or antibiotics.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>100% traceabilty logs to local Hyderabad cooperatives.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>Pause subscription anytime you go on vacation via the mobile dashboard.</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-blue-50/50 to-white">
              <img src={cowImg} alt="Cow Milk" className="w-full h-32 object-cover rounded-2xl mb-4" />
              <h4 className="font-extrabold text-slate-950 mb-1">Cow Milk</h4>
              <p className="text-slate-400 text-[10px] font-medium leading-relaxed">Sourced from native Gir & Sahiwal breeds.</p>
            </div>
            <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-indigo-50/50 to-white">
              <img src={buffaloImg} alt="Pure Buffalo Milk" className="w-full h-32 object-cover rounded-2xl mb-4" />
              <h4 className="font-extrabold text-slate-950 mb-1">Pure Buffalo Milk</h4>
              <p className="text-slate-400 text-[10px] font-medium leading-relaxed">High fat (up to 7.5% FAT) creamy buffalo milk.</p>
            </div>
            <div className="glass-panel p-6 rounded-2xl bg-gradient-to-br from-amber-50/50 to-white col-span-2">
              <span className="text-3xl block mb-2">🌿</span>
              <h4 className="font-extrabold text-slate-950 mb-1">Organic Feed</h4>
              <p className="text-slate-400 text-[10px] font-medium leading-relaxed">Our cattle are fed organic green grass and oilcakes with no added chemicals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Customer Testimonials (Hyderabad Families) */}
      <section className="max-w-6xl mx-auto px-6 py-16 relative z-10 space-y-12 bg-slate-50/60 rounded-3xl border border-slate-200/50">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Loved by Hyderabad Families</h2>
          <p className="text-sm text-slate-500 font-semibold">Read reviews from customers across Hyderabad IT corridors.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Kavitha Reddy', location: 'Gachibowli', review: 'The Buffalo milk is incredibly thick! We make home-made curd daily and the cream layer is just premium. Very punctual morning delivery.' },
            { name: 'Rithvik Sharma', location: 'Madhapur', review: 'I love that I can pause my delivery when I travel to Bangalore. The wallet system automatically handles the balance changes.' },
            { name: 'Anjali Prasad', location: 'Kondapur', review: 'The pH and chemical screening reports are accessible to view. My kids drink this cow milk daily without any heavy processing odor.' }
          ].map((item, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl flex flex-col justify-between hover:shadow-md transition bg-white/70">
              <div className="space-y-4">
                <Quote className="w-8 h-8 text-blue-100 fill-blue-50" />
                <p className="text-slate-650 text-slate-600 font-semibold italic leading-relaxed text-[11px]">{item.review}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-[10px] font-bold">
                <span className="text-slate-900">{item.name}</span>
                <span className="text-blue-600">{item.location}, Hyderabad</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Core Features Matrix */}
      <section className="max-w-6xl mx-auto px-6 py-20 relative z-10 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Standard Module Capabilities</h2>
          <p className="text-sm text-slate-500 font-semibold">Everything needed to run automated regional dairy cooperatives.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="glass-panel p-8 rounded-3xl space-y-4 hover:border-blue-500/30 transition duration-300">
            <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center">
              <span className="text-xl">🧬</span>
            </div>
            <h3 className="text-base font-bold text-slate-900">FAT/SNF Dynamic Pricing</h3>
            <p className="text-slate-500 leading-relaxed font-semibold">
              Calculate milk value per batch using real-time quality parameters, adjusting rates based on deviation profiles from cattle guidelines.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="glass-panel p-8 rounded-3xl space-y-4 hover:border-indigo-500/30 transition duration-300">
            <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center">
              <span className="text-xl">❄️</span>
            </div>
            <h3 className="text-base font-bold text-slate-900">Cold-Chain Logistics</h3>
            <p className="text-slate-500 leading-relaxed font-semibold">
              Track routes, log drop-offs with temperatures, and monitor storage facility readings to guarantee quality from farm to shelf.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="glass-panel p-8 rounded-3xl space-y-4 hover:border-emerald-500/30 transition duration-300">
            <div className="w-12 h-12 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center">
              <span className="text-xl">📊</span>
            </div>
            <h3 className="text-base font-bold text-slate-900">Unified Ledger & Auditing</h3>
            <p className="text-slate-500 leading-relaxed font-semibold">
              Process secure payouts, invoice clients, and audit gross revenues with automated database ledgers and admin configurations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
