"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { products } from "@/data/products";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import Footer from "@/components/Footer";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const product = products[currentIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
    // Update the custom CSS variable for background
    document.documentElement.style.setProperty("--product-gradient", product.gradient);
  }, [currentIndex, product]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <main className="min-h-screen transition-colors duration-1000 ease-in-out">
      {/* Fixed Navigation UI */}
      <button 
        onClick={handlePrev}
        className="fixed left-4 top-1/2 -translate-y-1/2 z-50 p-4 bg-white/20 hover:bg-white/40 dark:bg-black/20 dark:hover:bg-black/40 backdrop-blur-md rounded-full transition-all"
      >
        <ChevronLeft size={32} className="text-black dark:text-white" />
      </button>

      <button 
        onClick={handleNext}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-50 p-4 bg-white/20 hover:bg-white/40 dark:bg-black/20 dark:hover:bg-black/40 backdrop-blur-md rounded-full transition-all"
      >
        <ChevronRight size={32} className="text-black dark:text-white" />
      </button>

      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-xl rounded-full px-6 py-3 flex gap-4 shadow-lg border border-white/20">
        {products.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => setCurrentIndex(idx)}
            className={`w-4 h-4 rounded-full transition-all ${
              idx === currentIndex ? "scale-150 ring-2 ring-offset-2 ring-orange-500" : "opacity-50 hover:opacity-100"
            }`}
            style={{ backgroundColor: p.themeColor }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* 1. Scroll Experience */}
          <ProductBottleScroll product={product} />

          {/* 2. Visual Details Section */}
          <motion.section 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
          >
            <div>
              <h3 className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: product.themeColor }}>
                {product.freshnessSection.title}
              </h3>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black dark:text-white">
                {product.detailsSection.title}
              </h2>
              <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed mb-8">
                {product.detailsSection.description}
              </p>
              <div className="grid grid-cols-3 gap-6">
                {product.stats.map((stat, i) => (
                  <div key={i}>
                    <div className="text-3xl font-black mb-1" style={{ color: product.themeColor }}>{stat.val}</div>
                    <div className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
              <h4 className="text-2xl font-bold mb-6 text-black dark:text-white">Why it's better</h4>
              <ul className="space-y-6">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="shrink-0 mt-1" style={{ color: product.themeColor }} />
                    <span className="text-xl font-medium text-gray-800 dark:text-gray-200">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.section>

          {/* 3. Commerce / Buy Now Section */}
          <motion.section
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="py-24 px-6 bg-black text-white relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-20" style={{ background: product.gradient }} />
            <div className="max-w-4xl mx-auto relative z-10 text-center">
              <h2 className="text-5xl md:text-7xl font-black mb-8">Experience {product.name}</h2>
              <div className="text-3xl mb-12 flex items-center justify-center gap-4">
                <span className="font-bold text-5xl" style={{ color: product.themeColor }}>{product.buyNowSection.price}</span>
                <span className="text-gray-400">{product.buyNowSection.unit}</span>
              </div>
              
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                {product.buyNowSection.processingParams.map((param, i) => (
                  <span key={i} className="px-6 py-2 rounded-full border border-gray-700 bg-gray-900/50 backdrop-blur-md text-sm font-medium tracking-wide">
                    {param}
                  </span>
                ))}
              </div>

              <button 
                className="w-full md:w-auto px-12 py-5 rounded-full text-xl font-bold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] text-black"
                style={{ backgroundColor: product.themeColor }}
              >
                Add to Cart — {product.buyNowSection.price}
              </button>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-left text-sm text-gray-400">
                <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
                  <h5 className="font-bold text-white mb-2 text-base">Delivery</h5>
                  <p>{product.buyNowSection.deliveryPromise}</p>
                </div>
                <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
                  <h5 className="font-bold text-white mb-2 text-base">Guarantee</h5>
                  <p>{product.buyNowSection.returnPolicy}</p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* 4. Next Flavor CTA */}
          <section className="bg-white dark:bg-black py-0">
            <button 
              onClick={handleNext}
              className="w-full py-32 group relative overflow-hidden flex flex-col items-center justify-center transition-all duration-500 hover:bg-gray-50 dark:hover:bg-gray-900"
            >
              <div className="text-sm font-bold tracking-widest uppercase text-gray-500 mb-4 transition-transform group-hover:-translate-y-2">
                Next Flavor
              </div>
              <div className="text-5xl md:text-7xl font-black bg-gradient-to-r from-gray-800 to-black dark:from-white dark:to-gray-300 bg-clip-text text-transparent transition-transform group-hover:scale-105">
                {products[(currentIndex + 1) % products.length].name}
              </div>
            </button>
          </section>
        </motion.div>
      </AnimatePresence>

      <Footer />
    </main>
  );
}
