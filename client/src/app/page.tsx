import React from 'react';
import Link from 'next/link';

const services = [
  {
    title: 'Research & Plagiarism',
    description: 'Professional research writing and comprehensive plagiarism verification with Turnitin.',
    icon: '📄',
    href: '/research',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    title: 'Food Delivery',
    description: 'Fresh lunch and dinner meals delivered to your doorstep. Supporting specialized diets.',
    icon: '🍱',
    href: '/food',
    color: 'bg-orange-50 text-orange-600'
  },
  {
    title: 'Care & Daycare',
    description: 'Exceptional elderly and child care services with professional staff.',
    icon: '🧡',
    href: '/care',
    color: 'bg-red-50 text-red-600'
  },
  {
    title: 'Financial Services',
    description: 'Expert assistance for QuickBooks, Xero, and Zoho Books bookkeeping.',
    icon: '📊',
    href: '/finance',
    color: 'bg-green-50 text-green-600'
  },
  {
    title: 'Local Jobs',
    description: 'Find local workers or apply for jobs in care, delivery, and kitchen modules.',
    icon: '💼',
    href: '/jobs',
    color: 'bg-purple-50 text-purple-600'
  },
  {
    title: 'ServHub Blog',
    description: 'Latest updates on local services, kitchen news, and care tips.',
    icon: '✍️',
    href: '/blog',
    color: 'bg-slate-50 text-slate-600'
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-900 to-blue-700 text-white">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            All Your Needs, <span className="text-blue-300">One Hub.</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto">
            ServHub delivers professional research, fresh food, reliable care, and expert financial services at your fingertips.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors">
              Get Started
            </button>
            <button className="bg-blue-600/30 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-600/50 transition-colors">
              Our Services
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Premium Services</h2>
          <p className="text-slate-600 max-w-xl mx-auto">Select a service to get started with our professional specialized teams.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <Link key={i} href={service.href} className="group">
              <div className="card h-full p-8 flex flex-col items-start gap-4 hover:-translate-y-2 hover:border-blue-300">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${service.color}`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
                <div className="mt-auto pt-4 text-blue-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
          <div>
            <h4 className="text-4xl font-bold mb-2">500+</h4>
            <p className="text-slate-400">Researchers Verified</p>
          </div>
          <div>
            <h4 className="text-4xl font-bold mb-2">10k+</h4>
            <p className="text-slate-400">Meals Delivered</p>
          </div>
          <div>
            <h4 className="text-4xl font-bold mb-2">99%</h4>
            <p className="text-slate-400">Client Satisfaction</p>
          </div>
        </div>
      </section>
    </div>
  );
}
