"use client";

import React from 'react';
import OrderTracking from '@/components/OrderTracking';
import { useSearchParams } from 'next/navigation';

export default function TrackingPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('id') || 'SAMPLE-123';

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-6">
      <div className="max-w-4xl mx-auto mb-8">
        <button 
          onClick={() => window.history.back()}
          className="text-slate-500 hover:text-blue-600 font-medium flex items-center gap-2 mb-8"
        >
          ← Back to Dashboard
        </button>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Track Your Order</h1>
        <p className="text-slate-600">Real-time status of your research verification and processing.</p>
      </div>
      
      <OrderTracking orderId={orderId} />
    </div>
  );
}
