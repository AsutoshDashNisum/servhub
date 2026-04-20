"use client";

import React from 'react';

const financeServices = [
  {
    name: 'QuickBooks Assistance',
    description: 'Expert setup and monthly maintenance for your QuickBooks Online accounts.',
    icon: '📗',
    features: ['Account Reconciliation', 'Financial Reporting', 'Payroll Processing']
  },
  {
    name: 'Xero Management',
    description: 'Streamline your business with Xero. We handle the technical bookkeeping so you can lead.',
    icon: '📘',
    features: ['Real-time Tracking', 'Invoice Automation', 'Cloud Backup']
  },
  {
    name: 'Zoho Books Support',
    description: 'Specialized support for Zoho ecosystem integration and financial tracking.',
    icon: '📙',
    features: ['Custom Workflows', 'Multi-currency Support', 'Tax Compliance']
  }
];

export default function FinancePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-blue-600 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Financial Excellence</h1>
          <p className="text-xl text-blue-100">Professional bookkeeping and accounting management for modern businesses.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {financeServices.map(service => (
            <div key={service.name} className="card bg-white p-8 flex flex-col items-start min-h-[400px]">
              <div className="text-5xl mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{service.name}</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-3 mb-auto">
                {service.features.map(feat => (
                  <li key={feat} className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                    <span className="text-blue-600">✓</span> {feat}
                  </li>
                ))}
              </ul>

              <button className="w-full mt-8 btn-primary py-3">Book Consultation</button>
            </div>
          ))}
        </div>

        <div className="mt-20 card bg-white flex flex-col md:flex-row items-center gap-12 p-12">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-4">Integrated Reporting</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Our financial reports are integrated directly into your ServHub dashboard. 
              View your P&L, balance sheets, and cash flow alongside your other service metrics.
            </p>
            <div className="flex gap-4">
              <div className="bg-blue-50 p-4 rounded-xl">
                <p className="text-xs text-blue-600 font-black uppercase mb-1">Status</p>
                <p className="font-bold">Real-time Sync</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl">
                <p className="text-xs text-blue-600 font-black uppercase mb-1">Security</p>
                <p className="font-bold">AES-256 Encrypted</p>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full h-64 bg-slate-100 rounded-2xl flex items-center justify-center text-4xl grayscale opacity-50 border-2 border-dashed border-slate-300">
            📊 Dashboard Preview
          </div>
        </div>
      </section>
    </div>
  );
}
