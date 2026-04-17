import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Package, Clock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import OrderStatusStepper from '../components/OrderStatusStepper';

export default function OrdersPage() {
  const { orders } = useAppContext();
  // Ensure the active order is expanded by default (if exists, usually the last one)
  const activeOrderId = orders.find(o => o.autoAdvance && o.status !== 'Delivered')?.id || orders[0]?.id;
  const [expandedOrders, setExpandedOrders] = useState([activeOrderId]); 

  const toggleOrder = (orderId) => {
    setExpandedOrders(prev => 
      prev.includes(orderId) ? prev.filter(id => id !== orderId) : [...prev, orderId]
    );
  };

  return (
    <div className="py-8 max-w-5xl mx-auto">
      <div className="flex items-center space-x-5 mb-12 bg-srios-maroon/40 p-6 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-md w-max">
        <Package size={48} className="text-white drop-shadow-lg" />
        <h1 className="text-5xl font-serif font-bold tracking-wider uppercase text-white drop-shadow-md">Your Orders</h1>
      </div>

      <div className="space-y-8">
        {orders.map(order => {
          const isExpanded = expandedOrders.includes(order.id);
          const isActive = order.autoAdvance && order.status !== 'Delivered';

          return (
            <div key={order.id} className={`glass-card overflow-hidden transition-all duration-500 border ${isActive ? 'border-srios-lightred/50 shadow-[0_0_30px_rgba(231,76,60,0.4)]' : 'border-white/10 hover:border-white/30 hover:bg-srios-maroon/80'}`}>
              
              {/* Header (Clickable) */}
              <button 
                className={`w-full flex items-center justify-between p-6 sm:p-8 transition-colors ${isExpanded ? 'bg-black/20' : 'bg-transparent'}`}
                onClick={() => toggleOrder(order.id)}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 text-left">
                  <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                    <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-2">Order ID</p>
                    <p className="text-white font-serif text-2xl font-bold tracking-wider">{order.id}</p>
                  </div>
                  <div className="hidden sm:block w-px h-16 bg-white/10"></div>
                  <div>
                    <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-2">Date</p>
                    <p className="text-white/90 font-medium text-lg">{order.date}</p>
                  </div>
                  <div className="hidden sm:block w-px h-16 bg-white/10"></div>
                  <div>
                    <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-2">Item</p>
                    <p className="text-white font-bold text-xl">{order.productName}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-8">
                  <div className="text-right hidden sm:block bg-black/20 p-4 rounded-xl border border-white/5">
                    <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mb-2">Status</p>
                    <div className="flex items-center space-x-3">
                       {isActive && <Clock size={18} className="animate-spin text-srios-lightred" />}
                       <p className={`font-bold text-xl tracking-wide uppercase ${
                         order.status === 'Placed' ? 'text-blue-300' :
                         order.status === 'Processing' ? 'text-orange-300' :
                         order.status === 'Shipped' ? 'text-purple-300' :
                         order.status === 'Out for Delivery' ? 'text-pink-300' :
                         'text-green-300 drop-shadow-md'
                       }`}>
                         {order.status}
                       </p>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full text-white/70 transition-transform duration-300 ${isExpanded ? 'bg-white/20 text-white rotate-180' : 'bg-black/40 hover:bg-white/10'}`}>
                    <ChevronDown size={28} />
                  </div>
                </div>
              </button>

              {/* Collapsible Content */}
              <div 
                className={`transition-all duration-700 ease-in-out overflow-hidden`}
                style={{ maxHeight: isExpanded ? '1000px' : '0', opacity: isExpanded ? 1 : 0 }}
              >
                <div className="p-8 sm:p-12 border-t border-white/10 bg-black/40 relative">
                  {/* Decorative background number */}
                  <div className="absolute top-4 space-x-2 left-8 text-[120px] font-serif font-bold text-white/[0.03] leading-none pointer-events-none select-none">
                    {order.id.split('-')[1]}
                  </div>

                  <h3 className="text-white text-2xl font-serif font-bold mb-12 tracking-wider relative z-10 flex items-center space-x-3">
                    <Package size={24} className="text-srios-lightred" />
                    <span>Tracking Journey</span>
                  </h3>
                  
                  <div className="relative z-10 px-4 sm:px-12 py-6 bg-white/5 rounded-3xl border border-white/5 shadow-inner">
                    <OrderStatusStepper currentStatus={order.status} />
                  </div>
                  
                  {isActive && (
                    <div className="mt-10 mb-2 py-4 border border-srios-lightred/30 bg-srios-darkred/30 rounded-full text-center animate-pulse shadow-md relative z-10">
                      <p className="text-red-200 font-bold tracking-widest text-sm uppercase flex items-center justify-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-srios-lightred animate-ping" inline="true"></span>
                        <span>Live Tracking Active</span>
                      </p>
                    </div>
                  )}
                </div>
              </div>
              
            </div>
          );
        })}
      </div>
    </div>
  );
}
