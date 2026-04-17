import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, AlertTriangle, ArrowRight, ShoppingBag, CheckCircle, Package } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import EventBus from '../utils/EventBus';

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity } = useAppContext();
  const navigate = useNavigate();
  const [receipt, setReceipt] = useState(null);
  const checkoutSnapshotRef = useRef(null);

  const subtotal = cart.reduce((total, item) => total + (item.currentPrice * item.quantity), 0);
  const tax = subtotal * 0.10;
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + tax + shipping;

  useEffect(() => {
    const unsub = EventBus.on('ORDER_CREATED', ({ orderId }) => {
      if (checkoutSnapshotRef.current) {
        setReceipt({
          ...checkoutSnapshotRef.current,
          orderId,
          date: new Date().toLocaleDateString()
        });
      } else {
        navigate('/orders');
      }
    });
    return () => unsub();
  }, [navigate]);

  if (receipt) {
    return (
      <div className="py-12 max-w-3xl mx-auto px-4">
        <div className="glass-card bg-srios-maroon/60 border border-white/20 p-8 sm:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
          {/* Success Header */}
          <div className="text-center mb-10 relative z-10">
            <div className="mx-auto inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-500/20 text-green-400 mb-6 border border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
              <CheckCircle size={48} />
            </div>
            <h2 className="text-4xl font-serif font-bold text-white mb-2">Order Confirmed!</h2>
            <p className="text-white/70 text-lg">Thank you for your purchase. Your order has been placed.</p>
          </div>

          {/* Receipt Details */}
          <div className="bg-black/30 rounded-2xl p-6 sm:p-8 border border-white/10 mb-8 relative z-10">
            <div className="flex flex-col sm:flex-row justify-between border-b border-white/10 pb-6 mb-6 gap-4">
              <div>
                <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1">Order Number</p>
                <p className="text-white font-mono text-xl">{receipt.orderId}</p>
              </div>
              <div className="sm:text-right">
                <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1">Date</p>
                <p className="text-white font-medium">{receipt.date}</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {receipt.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center text-white/90">
                  <div className="flex items-center space-x-3">
                    <span className="text-white/50">{item.quantity}x</span>
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">${(item.currentPrice * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-6 space-y-3 text-sm">
              <div className="flex justify-between text-white/70">
                <span>Subtotal</span>
                <span>${receipt.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Tax (10%)</span>
                <span>${receipt.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Shipping</span>
                <span>{receipt.shipping === 0 ? 'Free' : `$${receipt.shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between items-center pt-4 mt-2 border-t border-white/5">
                <span className="text-white font-bold uppercase tracking-widest">Total</span>
                <span className="text-3xl font-bold text-srios-lightred drop-shadow-md">
                  ${receipt.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 relative z-10">
            <button 
              onClick={() => navigate('/orders')}
              className="flex-1 py-4 rounded-xl flex items-center justify-center space-x-2 bg-srios-darkred hover:bg-[#7a0606] text-white font-bold transition-all shadow-lg border border-white/10"
            >
              <Package size={20} />
              <span>Track Order</span>
            </button>
            <button 
              onClick={() => navigate('/products')}
              className="flex-1 py-4 rounded-xl flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 text-white font-bold transition-all border border-white/10"
            >
              <span>Continue Shopping</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
        <div className="bg-srios-maroon/40 p-12 rounded-full mb-8 backdrop-blur-md border border-white/10 shadow-2xl animate-pulse cursor-pointer" onClick={() => navigate('/products')}>
          <ShoppingBag size={100} className="text-white/60" />
        </div>
        <h2 className="text-5xl font-serif font-bold text-white mb-6 tracking-wide drop-shadow-lg">Your Cart is Empty</h2>
        <p className="text-white/80 mb-10 max-w-md text-xl font-light">
          Looks like you haven't added anything to your cart yet. Let's fix that!
        </p>
        <button 
          onClick={() => navigate('/products')}
          className="btn-primary text-xl px-10 py-4 shadow-[0_0_20px_rgba(231,76,60,0.5)]"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="py-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-serif font-bold uppercase tracking-wider text-white mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-grow space-y-4">
          {cart.map(item => {
            const rowTotal = item.currentPrice * item.quantity;
            const isOutOfStock = item.stock === 0;

            return (
              <div key={item.id} className="glass-card flex flex-col sm:flex-row items-center p-4 gap-6 relative overflow-hidden transition-all duration-300 hover:bg-srios-maroon/90 shadow-xl border border-white/10 bg-srios-maroon/50 rounded-2xl">
                {isOutOfStock && (
                  <div className="absolute top-0 left-0 right-0 bg-red-900/95 text-red-100 text-xs font-bold text-center py-1.5 flex items-center justify-center space-x-2 z-10 shadow-md">
                    <AlertTriangle size={14} />
                    <span>Warning: This item is now out of stock and cannot be purchased.</span>
                  </div>
                )}
                
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className={`w-32 h-32 object-cover rounded-xl mt-6 sm:mt-0 shadow-md ${isOutOfStock ? 'grayscale opacity-50' : ''}`}
                />
                
                <div className="flex-grow text-center sm:text-left">
                  <h3 className={`text-2xl font-bold mb-1 ${isOutOfStock ? 'text-white/50' : 'text-white'}`}>{item.name}</h3>
                  <p className="text-srios-lightred font-semibold mb-4 uppercase tracking-wider text-sm">{item.category}</p>
                  
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-6">
                    <span className={`text-2xl transition-colors duration-500 font-bold ${isOutOfStock ? 'text-white/50' : 'text-white drop-shadow-md'}`}>
                      ${item.currentPrice.toFixed(2)}
                    </span>
                    
                    <div className="flex items-center space-x-1 bg-black/30 rounded-full px-2 py-1 shadow-inner border border-white/5 text-lg">
                      <button 
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-colors focus:outline-none"
                        disabled={isOutOfStock}
                      >-</button>
                      <span className="w-10 text-center font-bold text-white">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-colors focus:outline-none"
                        disabled={isOutOfStock}
                      >+</button>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-white/60 hover:text-red-300 p-3 hover:bg-red-900/40 rounded-full transition-all duration-300 ml-auto sm:ml-0"
                      title="Remove from cart"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                </div>

                <div className="hidden sm:flex flex-col items-end justify-center min-w-[120px] bg-black/20 p-4 rounded-xl shadow-inner border border-white/5">
                  <p className="text-white/60 text-sm font-medium uppercase tracking-widest mb-1">Subtotal</p>
                  <p className={`text-2xl font-bold ${isOutOfStock ? 'text-white/30 line-through' : 'text-white drop-shadow-md'}`}>
                    ${rowTotal.toFixed(2)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-96 flex-shrink-0">
          <div className="glass-card p-8 sticky top-24 bg-srios-maroon/60 border border-white/10 shadow-2xl rounded-3xl">
            <h2 className="text-3xl font-serif font-bold text-white mb-8 border-b border-white/10 pb-4">Order Summary</h2>
            
            <div className="space-y-5 text-white/80 mb-8 text-lg">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-white tracking-wide">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%)</span>
                <span className="font-semibold text-white tracking-wide">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-white tracking-wide">
                  {shipping === 0 ? <span className="text-green-400">Free</span> : `$${shipping.toFixed(2)}`}
                </span>
              </div>
            </div>
            
            <div className="border-t border-white/10 pt-6 mb-10">
              <div className="flex justify-between items-end">
                <span className="text-white text-xl font-medium uppercase tracking-widest">Total</span>
                <span className="text-5xl font-bold text-white tracking-tighter drop-shadow-md">${total.toFixed(2)}</span>
              </div>
              {cart.some(item => item.stock === 0) && (
                <div className="bg-red-900/50 p-3 rounded-lg mt-4 border border-red-500/30">
                  <p className="text-red-200 text-sm flex items-start space-x-2">
                    <AlertTriangle size={18} className="flex-shrink-0 mt-0.5" />
                    <span>Your cart contains out-of-stock items. Please remove them to proceed.</span>
                  </p>
                </div>
              )}
            </div>
            
            <button 
              className={`w-full py-5 rounded-2xl flex items-center justify-center space-x-3 font-bold text-xl transition-all duration-300 shadow-xl border border-white/10 ${
                cart.some(item => item.stock === 0) 
                  ? 'bg-gray-700/80 text-white/50 cursor-not-allowed' 
                  : 'bg-srios-darkred hover:bg-[#7a0606] text-white hover:-translate-y-1 hover:shadow-2xl hover:shadow-srios-darkred/50'
              }`}
              disabled={cart.some(item => item.stock === 0)}
              onClick={() => {
                checkoutSnapshotRef.current = { items: [...cart], subtotal, tax, shipping, total };
                EventBus.emit('CHECKOUT_REQUESTED', { cartToCheckout: cart });
              }}
            >
              <span>Place Order</span>
              <ArrowRight size={24} />
            </button>
            <div className="text-center mt-6">
              <button onClick={() => navigate('/products')} className="text-white/60 hover:text-white text-sm transition-colors border-b border-transparent hover:border-white uppercase tracking-wider font-medium">
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
