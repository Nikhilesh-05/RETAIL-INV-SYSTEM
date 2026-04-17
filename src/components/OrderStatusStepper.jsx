import React from 'react';
import { ORDER_STATUSES } from '../data/mockData';
import { CheckCircle2, Circle } from 'lucide-react';

export default function OrderStatusStepper({ currentStatus }) {
  const currentIndex = ORDER_STATUSES.indexOf(currentStatus);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between relative pl-2 pr-2">
        {ORDER_STATUSES.map((status, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;
          
          let colorClass = 'text-white/20'; // pending
          if (isCompleted) {
             // Placed: blue, Processing: orange, Shipped: purple, Delivered: bright green
             if (status === 'Placed') colorClass = 'text-blue-400';
             if (status === 'Processing') colorClass = 'text-orange-400';
             if (status === 'Shipped') colorClass = 'text-purple-400';
             if (status === 'Out for Delivery') colorClass = 'text-pink-400';
             if (status === 'Delivered') colorClass = 'text-green-400';
          }

          return (
            <div key={status} className="flex flex-col items-center relative z-10">
              <div className={`mb-3 transition-transform duration-500 bg-black/40 rounded-full p-1 backdrop-blur-md border border-white/5 ${isCurrent ? 'scale-125 shadow-[0_0_15px_rgba(255,255,255,0.3)]' : ''}`}>
                {isCompleted ? (
                  <CheckCircle2 size={isCurrent ? 32 : 28} className={`${colorClass} drop-shadow-lg`} />
                ) : (
                  <Circle size={28} className="text-white/20" />
                )}
              </div>
              <span className={`hidden sm:block text-[10px] w-20 sm:text-xs font-bold uppercase tracking-widest text-center sm:w-28 mt-2 transition-all ${isCurrent ? 'text-white drop-shadow-md scale-105' : isCompleted ? 'text-white/80' : 'text-white/30'}`}>
                {status}
              </span>
            </div>
          );
        })}

        {/* Connecting Lines */}
        <div className="absolute top-5 sm:top-5 left-10 right-10 h-1.5 bg-black/40 -z-0 rounded-full overflow-hidden border border-white/5">
          <div 
            className="h-full bg-gradient-to-r from-srios-lightred via-red-300 to-white transition-all duration-1000 ease-in-out rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"
            style={{ width: `${(currentIndex / (ORDER_STATUSES.length - 1)) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
