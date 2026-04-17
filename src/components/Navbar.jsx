import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, ShoppingCart, LogOut, X, Package, LayoutGrid, Tags } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cart, logout } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Categories', path: '/categories', icon: <LayoutGrid size={20} /> },
    { name: 'Products', path: '/products', icon: <Tags size={20} /> },
    { name: 'Orders', path: '/orders', icon: <Package size={20} /> },
  ];

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-srios-darkred to-srios-red border-b border-white/10 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Leftside: Menu & Logo */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-white/80 transition md:hidden"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
            <NavLink to="/categories" className="flex items-center">
              <span className="font-serif text-2xl font-bold tracking-widest text-white">SRIOS</span>
            </NavLink>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => 
                  `flex items-center space-x-2 text-sm font-medium transition pb-1 ${
                    isActive ? 'text-white border-b-2 border-white' : 'text-white/70 hover:text-white'
                  }`
                }
              >
                {link.icon}
                <span>{link.name}</span>
              </NavLink>
            ))}
          </div>

          {/* Rightside: Cart & Logout */}
          <div className="flex items-center space-x-6">
            <NavLink to="/cart" className="relative text-white hover:text-white/80 transition flex items-center">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-srios-lightred text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border border-srios-darkred shadow-md">
                  {cartCount}
                </span>
              )}
            </NavLink>
            <button 
              onClick={handleLogout}
              className="hidden md:flex items-center space-x-2 text-white/70 hover:text-white transition"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-card absolute top-16 left-4 right-4 p-4 flex flex-col space-y-4 shadow-2xl border-t-0 rounded-t-none z-40">
          {navLinks.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) => 
                `flex items-center space-x-3 p-3 rounded-lg transition ${
                  isActive ? 'bg-white/20 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {link.icon}
              <span className="font-medium">{link.name}</span>
            </NavLink>
          ))}
          <button 
            onClick={() => { setIsMenuOpen(false); handleLogout(); }}
            className="flex items-center space-x-3 p-3 text-white/80 hover:bg-white/10 hover:text-white rounded-lg transition w-full text-left"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      )}
    </nav>
  );
}
