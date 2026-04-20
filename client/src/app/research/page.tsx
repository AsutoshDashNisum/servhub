"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ResearchDashboard() {
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    // Simulate upload
    setTimeout(() => {
      setIsUploading(false);
      // Redirect to tracking page
      router.push('/research/track?id=78219');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto py-16 px-6">
        <header className="mb-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Research & Plagiarism Portal</h1>
          <p className="text-slate-600">Upload your work for comprehensive verification and professional research assistance.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Upload Area */}
          <div className="md:col-span-2 card bg-white">
            <h3 className="text-lg font-bold mb-6">New Verification Order</h3>
            <form onSubmit={handleUpload} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Research Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. AI in Modern Agriculture"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />
              </div>

              <div className="border-2 border-dashed border-slate-200 rounded-xl p-10 text-center hover:border-blue-400 transition-colors cursor-pointer group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">📄</div>
                <p className="text-slate-600 mb-2 font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-slate-400">PDF, DOCX up to 50MB</p>
                <input type="file" className="hidden" />
              </div>

              <button 
                type="submit" 
                className={`w-full btn-primary py-4 text-lg font-bold ${isUploading ? 'opacity-70 cursor-not-allowed' : ''}`}
                disabled={isUploading}
              >
                {isUploading ? 'Uploading Document...' : 'Start Plagiarism Check'}
              </button>
            </form>
          </div>

          {/* Quick Stats / Info */}
          <div className="space-y-6">
            <div className="card bg-blue-600 text-white border-none">
              <h4 className="font-bold mb-2">Professional Review</h4>
              <p className="text-sm text-blue-100 mb-4">Want a human expert to review your research? We provide detailed feedback and editing.</p>
              <button className="text-sm font-bold bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors">
                Learn More
              </button>
            </div>

            <div className="card">
              <h4 className="font-bold mb-4">Recent Reports</h4>
              <div className="space-y-4">
                {[1, 2].map(i => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center text-xs">PDF</div>
                    <div className="flex-1 overflow-hidden">
                      <p className="font-medium truncate">Research_Final_v{i}.pdf</p>
                      <p className="text-slate-400 text-xs">Apr {15 + i}, 2026</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
