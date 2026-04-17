import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { CATEGORIES } from '../data/mockData';

export default function ProductsPage() {
  const { products } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') || 'all';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  const filteredProducts = products.filter(p => {
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStock = !inStockOnly || p.stock > 0;
    return matchesCategory && matchesSearch && matchesStock;
  });

  const handleCategoryChange = (e) => {
    if (e.target.value === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', e.target.value);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0 text-white">
        <h1 className="text-4xl font-serif font-bold tracking-wide uppercase">Products</h1>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-srios-maroon/50 border border-white/20 rounded-full py-2.5 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all font-medium"
            />
            <Search size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select 
              value={categoryFilter}
              onChange={handleCategoryChange}
              className="appearance-none bg-srios-maroon/50 border border-white/20 rounded-full py-2.5 pl-4 pr-10 text-white focus:outline-none focus:ring-2 focus:ring-white/30 cursor-pointer w-full sm:w-auto font-medium"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <Filter size={18} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50 pointer-events-none" />
          </div>

          {/* In-stock toggle */}
          <label className="flex items-center justify-center space-x-2 cursor-pointer glass-card px-5 py-2.5 rounded-full border-none bg-srios-maroon/50 hover:bg-srios-maroon/80 transition text-sm font-medium w-full sm:w-auto min-w-max">
            <input 
              type="checkbox" 
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="form-checkbox h-4 w-4 text-srios-lightred rounded bg-black/20 border-white/30 focus:ring-srios-lightred/50 focus:ring-offset-0"
            />
            <span>In Stock Only</span>
          </label>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-16 glass-card border border-white/10 rounded-3xl mt-12 bg-srios-maroon/30 shadow-2xl">
          <p className="text-2xl text-white/80 font-serif">No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
