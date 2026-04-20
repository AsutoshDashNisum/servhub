"use client";

import React from 'react';

const SimilarityGauge = ({ score }: { score: number }) => {
  const rotation = (score / 100) * 180 - 90; // Mapping score to semi-circle rotation
  
  const getColor = (s: number) => {
    if (s < 15) return 'text-green-500';
    if (s < 30) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative w-64 h-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 border-[32px] border-slate-100 rounded-full"></div>
        <div 
          className={`absolute top-0 left-0 w-64 h-64 border-[32px] border-blue-600 rounded-full transition-transform duration-1000 ease-out`}
          style={{ 
            clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)',
            transform: `rotate(${(score / 100) * 180}deg)`,
            transformOrigin: 'middle'
          }}
        ></div>
        <div className="absolute bottom-0 w-full text-center">
          <span className={`text-5xl font-extrabold ${getColor(score)}`}>{score}%</span>
        </div>
      </div>
      <p className="mt-8 font-bold text-slate-500 uppercase tracking-widest text-sm text-center">
        Overall Similarity Index
      </p>
    </div>
  );
};

export default function ReportsPage() {
  const report = {
    id: 'R-77821',
    title: 'Impact of Sustainable Architecture',
    score: 14,
    breakdown: [
      { label: 'Internet Sources', value: 8, color: 'bg-blue-600' },
      { label: 'Publications', value: 4, color: 'bg-emerald-500' },
      { label: 'Student Papers', value: 2, color: 'bg-amber-500' }
    ]
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black text-slate-900 mb-2">Plagiarism Report</h1>
            <p className="text-slate-500">Document: <span className="font-medium text-slate-900">{report.title}</span></p>
          </div>
          <button className="btn-primary">Download PDF Report</button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Score Card */}
          <div className="lg:col-span-1 card flex flex-col justify-center items-center py-16">
            {/* Visual Gauge Replacement (Simple SVG version for reliability) */}
            <div className="relative w-48 h-48 mb-8">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="96" cy="96" r="80"
                  stroke="currentColor"
                  strokeWidth="16"
                  fill="transparent"
                  className="text-slate-100"
                />
                <circle
                  cx="96" cy="96" r="80"
                  stroke="currentColor"
                  strokeWidth="16"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 80}
                  strokeDashoffset={2 * Math.PI * 80 * (1 - report.score / 100)}
                  className="text-blue-600 transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-slate-900">{report.score}%</span>
                <span className="text-xs uppercase text-slate-400 font-bold">Similarity</span>
              </div>
            </div>
            <p className="text-center text-slate-600 px-8">
              Your document has <span className="font-bold text-slate-900">14% similarity</span>, which falls within the acceptable range for academic standards.
            </p>
          </div>

          {/* Similarity Breakdown */}
          <div className="lg:col-span-2 card">
            <h3 className="text-xl font-bold mb-8">Similarity Breakdown</h3>
            <div className="space-y-8">
              {report.breakdown.map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-slate-700">{item.label}</span>
                    <span className="font-bold text-slate-900">{item.value}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${item.color} transition-all duration-1000`} 
                      style={{ width: `${(item.value / report.score) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500 uppercase font-bold mb-1">Words</p>
                <p className="text-xl font-bold">12,450</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500 uppercase font-bold mb-1">Characters</p>
                <p className="text-xl font-bold">82,102</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500 uppercase font-bold mb-1">Matches</p>
                <p className="text-xl font-bold">42</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-500 uppercase font-bold mb-1">Sources</p>
                <p className="text-xl font-bold">12</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
