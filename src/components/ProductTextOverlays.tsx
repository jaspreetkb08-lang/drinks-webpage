"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
  product: Product;
  scrollYProgress: MotionValue<number>;
}

export default function ProductTextOverlays({ product, scrollYProgress }: ProductTextOverlaysProps) {
  // Fade in and out mappings for the 4 sections
  // Fade in and out mappings for the 4 sections
  // Section 1: 0 to 0.2
  const op1 = useTransform(scrollYProgress, [0, 0.1, 0.2, 1], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2, 1], [0, -50, -50]);

  // Section 2: 0.25 to 0.45
  const op2 = useTransform(scrollYProgress, [0, 0.2, 0.25, 0.4, 0.45, 1], [0, 0, 1, 1, 0, 0]);
  const y2 = useTransform(scrollYProgress, [0, 0.2, 0.25, 0.45, 1], [50, 50, 0, -50, -50]);

  // Section 3: 0.5 to 0.7
  const op3 = useTransform(scrollYProgress, [0, 0.45, 0.5, 0.65, 0.7, 1], [0, 0, 1, 1, 0, 0]);
  const y3 = useTransform(scrollYProgress, [0, 0.45, 0.5, 0.7, 1], [50, 50, 0, -50, -50]);

  // Section 4: 0.75 to 1.0
  const op4 = useTransform(scrollYProgress, [0, 0.7, 0.75, 0.9, 1], [0, 0, 0, 1, 1]);
  const y4 = useTransform(scrollYProgress, [0, 0.7, 0.75, 1], [50, 50, 0, 0]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-6 text-center">
      <motion.div initial={false} animate={{}} style={{ opacity: op1, y: y1 }} className="absolute w-full max-w-4xl px-4">
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-4 drop-shadow-xl text-black dark:text-white">
          {product.section1.title}
        </h1>
        <p className="text-2xl md:text-4xl font-medium text-gray-800 dark:text-gray-200 drop-shadow-md">
          {product.section1.subtitle}
        </p>
      </motion.div>

      <motion.div initial={false} animate={{}} style={{ opacity: op2, y: y2 }} className="absolute w-full max-w-4xl px-4">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-xl text-black dark:text-white">
          {product.section2.title}
        </h2>
        <p className="text-xl md:text-3xl font-medium text-gray-800 dark:text-gray-200 drop-shadow-md">
          {product.section2.subtitle}
        </p>
      </motion.div>

      <motion.div initial={false} animate={{}} style={{ opacity: op3, y: y3 }} className="absolute w-full max-w-4xl px-4">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-xl text-black dark:text-white">
          {product.section3.title}
        </h2>
        <p className="text-xl md:text-3xl font-medium text-gray-800 dark:text-gray-200 drop-shadow-md">
          {product.section3.subtitle}
        </p>
      </motion.div>

      <motion.div initial={false} animate={{}} style={{ opacity: op4, y: y4 }} className="absolute w-full max-w-4xl px-4">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-xl text-black dark:text-white">
          {product.section4.title}
        </h2>
        <p className="text-xl md:text-3xl font-medium text-gray-800 dark:text-gray-200 drop-shadow-md">
          {product.section4.subtitle}
        </p>
      </motion.div>
    </div>
  );
}
