"use client";

import React, { useEffect, useState } from "react";
import { Zap } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="bg-orange-500 p-2 rounded-xl text-white">
            <Zap size={24} className="fill-current" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
            Nano Banana
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#" className="hover:text-orange-500 transition-colors">Shop</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Story</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Process</a>
        </div>

        <button className="bg-black dark:bg-white text-white dark:text-black px-6 py-2.5 rounded-full font-semibold hover:shadow-[0_0_15px_rgba(249,115,22,0.5)] transition-all duration-300 hover:scale-105">
          Order Now
        </button>
      </div>
    </nav>
  );
}
