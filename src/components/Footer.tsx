import React from "react";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-orange-500 p-2 rounded-xl text-white">
              <Zap size={24} className="fill-current" />
            </div>
            <span className="text-2xl font-bold">Nano Banana</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            The future of freshness. We believe in uncompromised quality and 
            revolutionary processing for the perfect sip every time.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold text-lg mb-6">Shop</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">All Products</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Subscriptions</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Find a Store</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-lg mb-6">Support</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-lg mb-6">Stay Fresh</h4>
          <p className="text-gray-400 text-sm mb-4">
            Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
          </p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-gray-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-orange-500 w-full"
            />
            <button className="bg-orange-500 text-white px-4 py-2 rounded-r-lg hover:bg-orange-600 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Nano Banana. All rights reserved.
      </div>
    </footer>
  );
}
