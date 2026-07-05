import React from 'react';
import { ShoppingBag, Star, ShieldCheck } from 'lucide-react';

const Products = ({ onSubscribe }) => {
  const products = [
    { id: 1, name: 'A2 Desi Cow Milk', price: 65.00, description: 'Single-source raw A2 milk from local Gir & Sahiwal cattle.', category: 'Milk', image: '🐄', rating: 4.8, fat: '3.8% - 4.2%' },
    { id: 2, name: 'Rich Buffalo Milk', price: 80.00, description: 'Rich fat, highly nutritious fresh buffalo milk, ideal for curd.', category: 'Milk', image: '🐃', rating: 4.9, fat: '6.8% - 7.5%' },
    { id: 3, name: 'Skimmed Diet Milk', price: 50.00, description: 'Zero fat, double pasteurized fresh slim fit milk.', category: 'Milk', image: '🥛', rating: 4.6, fat: '0.1% - 0.3%' },
    { id: 4, name: 'Desi Cow Ghee', price: 680.00, description: 'Pure Vedic Bilona method cow ghee, aromatic and healthy.', category: 'Ghee', image: '🏺', rating: 4.9, fat: '99.8% lipids' },
    { id: 5, name: 'Fresh Malai Paneer', price: 110.00, description: 'Super soft artisan paneer block prepared fresh daily.', category: 'Dairy Products', image: '🧀', rating: 4.7, fat: 'Medium' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-12 animate-fade-in">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Pure Dairy Catalog</h1>
        <p className="text-slate-500 font-semibold text-sm max-w-xl mx-auto">
          Delivering fresh dairy products directly from local Hyderabad farms straight to your home.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="glass-panel p-6 rounded-3xl flex flex-col justify-between hover:shadow-lg transition duration-300 relative group">
            <div>
              <div className="w-full h-40 bg-slate-50 rounded-2xl flex items-center justify-center text-5xl mb-4 group-hover:scale-105 transition-transform duration-300">
                {product.image}
              </div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] bg-blue-50 text-blue-600 font-bold uppercase px-2 py-0.5 rounded-full">{product.category}</span>
                <span className="flex items-center text-[10px] text-amber-500 font-bold gap-0.5"><Star className="w-3 h-3 fill-amber-500" /> {product.rating}</span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 mb-1">{product.name}</h3>
              <p className="text-slate-400 text-[10px] leading-relaxed mb-4 font-semibold">{product.description}</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <span className="text-slate-400 font-bold text-[10px]">FAT Details: {product.fat}</span>
                <span className="text-lg font-extrabold text-slate-950">₹{product.price.toFixed(2)}<span className="text-xs text-slate-400 font-medium">/{product.category === 'Milk' ? 'L' : 'Unit'}</span></span>
              </div>
              <button
                onClick={() => onSubscribe(product)}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition"
              >
                <ShoppingBag className="w-4 h-4" /> Subscribe / Buy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
