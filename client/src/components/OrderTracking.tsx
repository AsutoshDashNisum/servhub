"use client";

import React, { useState, useEffect } from 'react';

const steps = [
  { id: 'RECEIVED', label: 'Order Received', icon: '📥' },
  { id: 'FILE_VALIDATED', label: 'File Validated', icon: '🔍' },
  { id: 'PROCESSING', label: 'Processing', icon: '⚙️' },
  { id: 'REPORT_READY', label: 'Report Ready', icon: '✅' },
];

export default function OrderTracking({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would fetch from the Express API
    // Mocking the data for now
    const mockOrder = {
      id: orderId,
      status: 'PROCESSING', // Change this to test stepper
      title: 'Global Economic Trends 2026',
      createdAt: '2026-04-20 10:00 AM'
    };
    
    setOrder(mockOrder);
    setLoading(false);
  }, [orderId]);

  if (loading) return <div className="text-center py-10">Loading tracking data...</div>;

  const currentStepIndex = steps.findIndex(s => s.id === order.status);

  return (
    <div className="max-w-4xl mx-auto p-8 card bg-white">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{order.title}</h2>
          <p className="text-slate-500">Order ID: #{order.id}</p>
        </div>
        <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold">
          {order.status.replace('_', ' ')}
        </div>
      </div>

      <div className="relative">
        {/* Vertical Stepper */}
        <div className="flex flex-col gap-12">
          {steps.map((step, index) => {
            const isCompleted = index < currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const isPending = index > currentStepIndex;

            return (
              <div key={step.id} className="relative flex items-start gap-6 group">
                {/* Visual Line */}
                {index !== steps.length - 1 && (
                  <div className={`absolute left-6 top-12 w-0.5 h-12 ${isCompleted ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                )}

                {/* Step Circle */}
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center text-xl z-10 transition-all duration-300
                  ${isCompleted ? 'bg-blue-600 shadow-lg shadow-blue-200' : ''}
                  ${isCurrent ? 'bg-blue-600 animate-pulse ring-4 ring-blue-100 shadow-lg' : ''}
                  ${isPending ? 'bg-slate-100 border-2 border-slate-200 text-slate-400' : 'text-white'}
                `}>
                  {isCompleted ? '✓' : step.icon}
                </div>

                {/* Step Label */}
                <div className="flex-1 pt-2">
                  <h4 className={`font-bold transition-colors ${isPending ? 'text-slate-400' : 'text-slate-900'}`}>
                    {step.label}
                  </h4>
                  <p className="text-sm text-slate-500 mt-1">
                    {isCompleted ? 'Completed on Apr 20' : isCurrent ? 'We are currently processing your file.' : 'Waiting to start...'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-16 p-6 bg-slate-50 rounded-xl border border-slate-200">
        <h4 className="font-bold mb-4">Support & Help</h4>
        <p className="text-sm text-slate-600">
          If your order is stuck in processing for more than 2 hours, please contact our support team at <span className="text-blue-600 font-medium">support@servhub.com</span>
        </p>
      </div>
    </div>
  );
}
