"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Research', href: '/research' },
  { name: 'Food', href: '/food' },
  { name: 'Care', href: '/care' },
  { name: 'Finance', href: '/finance' },
  { name: 'Jobs', href: '/jobs' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b border-slate-100 py-4 px-6 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-black text-blue-600 tracking-tighter">
          SERV<span className="text-slate-900">HUB</span>
        </Link>
        
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`text-sm font-bold transition-colors ${pathname.startsWith(link.href) ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="text-sm font-bold text-slate-500 hover:text-slate-900 mr-4">Sign In</button>
          <button className="btn-primary py-2 px-5 text-sm">Join ServHub</button>
        </div>
      </div>
    </nav>
  );
}
