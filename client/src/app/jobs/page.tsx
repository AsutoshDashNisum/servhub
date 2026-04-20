"use client";

import React from 'react';

const jobs = [
  { id: 1, title: 'Professional Caregiver', category: 'Care', type: 'Full-time', location: 'Downtown', salary: '$25/hr' },
  { id: 2, title: 'Delivery Executive', category: 'Delivery', type: 'Part-time', location: 'West End', salary: '$18/hr + Tips' },
  { id: 3, title: 'Executive Chef', category: 'Kitchen', type: 'Full-time', location: 'Central Kitchen', salary: '$4,500/mo' },
  { id: 4, title: 'Senior Researcher', category: 'Research', type: 'Contract', location: 'Remote', salary: 'Project based' },
];

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 mb-2">ServHub Marketplace</h1>
            <p className="text-slate-600">Connect with local opportunities across our service modules.</p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-white border border-slate-200 rounded-lg font-bold hover:bg-slate-50">Filter</button>
            <button className="btn-primary">Post a Job</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map(job => (
            <div key={job.id} className="card bg-white p-6 hover:border-blue-400 transition-all flex flex-col sm:flex-row gap-6">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 flex items-center justify-center rounded-2xl text-2xl">
                {job.category === 'Care' ? '🧡' : job.category === 'Delivery' ? '🚲' : job.category === 'Kitchen' ? '👨‍🍳' : '📖'}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                  <span className="text-xs font-black uppercase px-2 py-1 bg-slate-100 rounded text-slate-500">{job.type}</span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-6">
                  <span>📍 {job.location}</span>
                  <span>💰 {job.salary}</span>
                  <span>📁 {job.category}</span>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 btn-primary py-2 text-sm">Apply Now</button>
                  <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50">Save</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
