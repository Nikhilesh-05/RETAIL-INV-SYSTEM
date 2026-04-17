import React from 'react';
import * as Icons from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CategoryPill({ category }) {
  const Icon = Icons[category.icon] || Icons.HelpCircle;
  const navigate = useNavigate();

  return (
    <button 
      onClick={() => navigate(`/products?category=${category.id}`)}
      className="btn-primary w-full flex items-center p-6 space-x-4 hover:scale-105 transition-transform duration-300 text-left bg-srios-darkred/90 text-white rounded-2xl shadow-xl justify-start border border-white/5"
    >
      <div className="bg-white/10 p-4 rounded-xl">
        <Icon size={32} className="text-white" />
      </div>
      <span className="text-2xl font-bold tracking-wide">{category.name}</span>
    </button>
  );
}
