import React from 'react';
import { CATEGORIES } from '../data/mockData';
import CategoryPill from '../components/CategoryPill';
import { ShoppingBag } from 'lucide-react';

export default function CategoriesPage() {
  return (
    <div className="relative min-h-[calc(100vh-64px)] flex items-center overflow-hidden">
      {/* Decorative background element on the right */}
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 opacity-10 pointer-events-none hidden lg:block">
        <ShoppingBag size={600} />
      </div>

      <div className="w-full max-w-6xl mx-auto px-4 z-10 py-12">
        <div className="md:w-3/5">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-12 drop-shadow-lg uppercase tracking-wider">
            Categories<br/>
            <span className="text-4xl md:text-5xl text-white/80">To Shop</span>
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CATEGORIES.map(cat => (
              <CategoryPill key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
