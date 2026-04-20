"use client";

import React from 'react';

const posts = [
  {
    id: 1,
    title: '5 Tips for Better Academic Research',
    excerpt: 'Learn how to structure your research papers for maximum impact and clarity.',
    author: 'Dr. Sarah Wilson',
    date: 'Apr 18, 2026',
    category: 'Research',
    image: '📚'
  },
  {
    id: 2,
    title: 'The Future of Cloud Bookkeeping',
    excerpt: 'Why moving to QuickBooks or Xero is the best move for your small business this year.',
    author: 'Mark Thompson',
    date: 'Apr 15, 2026',
    category: 'Finance',
    image: '💻'
  },
  {
    id: 3,
    title: 'Healthy Meal Planning for Busy Families',
    excerpt: 'How ServHub Kitchen ensures nutritional balance in every lunch and dinner thali.',
    author: 'Chef Rajesh',
    date: 'Apr 12, 2026',
    category: 'Kitchen',
    image: '🍎'
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">ServHub Blog</h1>
          <p className="text-slate-600">Expert insights, company news, and service updates.</p>
        </header>

        <div className="space-y-12">
          {posts.map(post => (
            <article key={post.id} className="card bg-white p-0 overflow-hidden flex flex-col md:flex-row hover:shadow-lg transition-shadow">
              <div className="w-full md:w-64 h-48 md:h-auto bg-slate-100 flex items-center justify-center text-6xl">
                {post.image}
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full uppercase tracking-wider">{post.category}</span>
                  <span className="text-xs text-slate-400">{post.date}</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 hover:text-blue-600 cursor-pointer">{post.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100">
                  <span className="text-sm font-medium text-slate-900">By {post.author}</span>
                  <button className="text-blue-600 font-bold text-sm hover:underline">Read Article →</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 card bg-slate-900 text-white text-center py-12 px-8">
          <h2 className="text-2xl font-bold mb-4">Subscribe to our newsletter</h2>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">Get the latest updates and service discounts delivered to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-6 py-3 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-blue-500"
            />
            <button className="btn-primary py-3 px-8">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
}
