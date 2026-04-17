import React, { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function ProductCard({ product }) {
  const { addToCart } = useAppContext();
  const [flash, setFlash] = useState(false);

  // Flash animation when price changes
  useEffect(() => {
    setFlash(true);
    const timer = setTimeout(() => setFlash(false), 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.price]);

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div className="glass-card overflow-hidden group hover:shadow-[0_0_20px_rgba(231,76,60,0.5)] transition-all duration-300 flex flex-col h-full rounded-2xl border-white/5 bg-srios-maroon/80">
      <div className="relative h-48 w-full overflow-hidden bg-white/5">
        <img 
          src={product.image} 
          alt={product.name} 
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${isOutOfStock ? 'grayscale opacity-60' : ''}`}
          loading="lazy"
        />
        {/* Stock Badge */}
        <div className="absolute top-3 left-3 z-10">
          {isOutOfStock ? (
            <span className="bg-red-900/90 text-red-100 text-xs font-bold px-3 py-1.5 rounded-full border border-red-500/30 backdrop-blur-sm shadow-md">
              Out of Stock
            </span>
          ) : isLowStock ? (
            <span className="bg-amber-500/90 text-white text-xs font-bold px-3 py-1.5 rounded-full border border-amber-300/30 backdrop-blur-sm shadow-[0_0_10px_rgba(245,158,11,0.5)]">
              Low Stock: {product.stock}
            </span>
          ) : (
            <span className="bg-green-500/90 text-white text-xs font-bold px-3 py-1.5 rounded-full border border-green-300/30 backdrop-blur-sm shadow-[0_0_10px_rgba(34,197,94,0.5)]">
              In Stock: {product.stock}
            </span>
          )}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">{product.category}</p>
        <h3 className="text-lg font-bold text-white mb-auto line-clamp-2 leading-tight">{product.name}</h3>
        
        <div className="mt-5 flex items-center justify-between">
          <div className={`transition-colors duration-500 ${flash ? 'text-yellow-300 scale-110' : 'text-white'} transform origin-left`}>
            <span className="text-2xl font-bold tracking-tight">${product.price.toFixed(2)}</span>
          </div>
          
          <button 
            onClick={() => addToCart(product)}
            disabled={isOutOfStock}
            className={`p-3 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 ${
              isOutOfStock 
                ? 'bg-gray-600/50 cursor-not-allowed opacity-50' 
                : 'bg-white/10 hover:bg-srios-lightred text-white hover:shadow-lg hover:-translate-y-1'
            }`}
            title={isOutOfStock ? "Out of stock" : "Add to Cart"}
          >
            <ShoppingCart size={20} className={isOutOfStock ? 'text-gray-400' : ''} />
          </button>
        </div>
      </div>
    </div>
  );
}
