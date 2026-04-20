"use client";

import React, { Suspense } from 'react';
import OrderTracking from '@/components/OrderTracking';
import { useSearchParams } from 'next/navigation';

function TrackingContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('id') || 'SAMPLE-123';
  return <OrderTracking orderId={orderId} />;
}

export default function TrackingPage() {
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
      
      <Suspense fallback={<div className="text-center py-10">Loading tracker...</div>}>
        <TrackingContent />
      </Suspense>
    </div>
  );
}
