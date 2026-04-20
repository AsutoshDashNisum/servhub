"use client";

import React, { useState } from 'react';

export default function CarePage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="card text-center py-16 px-12 max-w-lg">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-3xl font-bold mb-4">Booking Requested!</h2>
          <p className="text-slate-600 mb-8">
            Our team has received your care request. We will review the schedule and confirm your slot via email within 30 minutes.
          </p>
          <button 
            onClick={() => window.location.href = '/research/track?id=CARE-9921'}
            className="btn-primary w-full"
          >
            Track Request Status
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto py-16 px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Compassionate Care Services</h1>
          <p className="text-slate-600 max-w-xl mx-auto">Professional elderly and child care, and daycare enrollment tailored to your family's needs.</p>
        </div>

        <div className="card bg-white p-8 md:p-12">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
            <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm">1</span>
            Booking Details
          </h3>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Care Type</label>
                <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-slate-50">
                  <option>Elderly Care</option>
                  <option>Child Care</option>
                  <option>Daycare Enrollment</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Preferred Date</label>
                <input type="date" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none bg-slate-50" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Time Slot</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Morning', 'Afternoon', 'Evening', 'Overnight'].map(time => (
                    <button key={time} type="button" className="py-2 px-3 border border-slate-200 rounded-md text-sm font-medium hover:border-blue-500 hover:text-blue-600 active:bg-blue-50 transition-all">
                      {time}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Duration</label>
                <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-slate-50">
                  <option>One-time visit</option>
                  <option>Weekly recurring</option>
                  <option>Monthly contract</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Special Requirements / Notes</label>
              <textarea 
                placeholder="Medical conditions, dietary restrictions, or specific instructions..."
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none min-h-[120px] bg-slate-50"
              />
            </div>

            <div className="pt-6 border-t border-slate-100">
              <div className="flex items-center gap-4 mb-8 text-sm text-slate-500 bg-slate-50 p-4 rounded-lg">
                <span className="text-xl">ℹ️</span>
                <p>All our care providers are background-checked and certified professionals. You can view provider profiles after submission.</p>
              </div>
              <button type="submit" className="w-full btn-primary py-4 text-lg font-bold shadow-xl shadow-blue-100">
                Confirm Booking Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
