"use client";

import React, { useState } from 'react';

const menuItems = [
  { id: 1, name: 'Dal Rice Thali', category: 'Lunch', price: 120, description: 'Traditional thali with dal, rice, and two seasonal vegetables.', image: '🍱' },
  { id: 2, name: 'Paneer Curry', category: 'Dinner', price: 180, description: 'Fresh cottage cheese in a rich tomato and butter gravy.', image: '🥘' },
  { id: 3, name: 'Butter Chicken', category: 'Dinner', price: 220, description: 'Tender chicken pieces in a creamy, mildly spiced sauce.', image: '🍗' },
  { id: 4, name: 'Mixed Veg Curry', category: 'Lunch', price: 110, description: 'Sautéed seasonal vegetables with aromatic spices.', image: '🥗' },
];

export default function FoodPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState<any[]>([]);

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const addToCart = (item: any) => {
    setCart([...cart, item]);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-900 border-l-4 border-orange-500 pl-4">ServHub Kitchen</h1>
          <div className="flex items-center gap-6">
            <div className="flex bg-slate-100 p-1 rounded-lg">
              {['All', 'Lunch', 'Dinner'].map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${selectedCategory === cat ? 'bg-white shadow-sm text-orange-600' : 'text-slate-500'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button className="relative p-2 text-slate-700">
              🛒 <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">{cart.length}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Menu Grid */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map(item => (
              <div key={item.id} className="card group hover:border-orange-200">
                <div className="flex gap-6">
                  <div className="w-24 h-24 bg-orange-50 rounded-xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                    {item.image}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-slate-900">{item.name}</h3>
                      <span className="text-orange-600 font-bold">₹{item.price}</span>
                    </div>
                    <p className="text-sm text-slate-500 line-clamp-2 mb-4">{item.description}</p>
                    <button 
                      onClick={() => addToCart(item)}
                      className="text-sm font-bold border-2 border-orange-100 text-orange-600 px-4 py-2 rounded-lg hover:bg-orange-600 hover:text-white transition-all w-full"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Sidebar */}
          <div className="w-full lg:w-80">
            <div className="card sticky top-28">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                Your Order {cart.length > 0 && <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">Items: {cart.length}</span>}
              </h3>
              
              {cart.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <p className="text-4xl mb-4">🍽️</p>
                  <p className="text-sm">Your cart is empty.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-sm">
                      <span className="text-slate-600 truncate mr-2">{item.name}</span>
                      <span className="font-bold">₹{item.price}</span>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-slate-100 mt-6">
                    <div className="flex justify-between items-center font-bold text-lg mb-6">
                      <span>Total</span>
                      <span>₹{cart.reduce((acc, item) => acc + item.price, 0)}</span>
                    </div>
                    <button className="w-full bg-orange-600 text-white font-bold py-4 rounded-xl hover:bg-orange-700 transition-colors shadow-lg shadow-orange-100">
                      Checkout Now
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
