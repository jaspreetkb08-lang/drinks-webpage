"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { Product } from "@/data/products";
import ProductTextOverlays from "./ProductTextOverlays";

interface ProductBottleScrollProps {
  product: Product;
}

export default function ProductBottleScroll({ product }: ProductBottleScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const getFileName = (index: number) => {
    let numStr = index.toString();
    if (product.imagePadLength > 0) {
      numStr = numStr.padStart(product.imagePadLength, '0');
    }
    return `${product.imagePrefix}${numStr}${product.imageExtension}`;
  };

  // Preload images
  useEffect(() => {
    let loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    const totalFrames = product.frameCount;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `${product.folderPath}/${getFileName(i)}`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalFrames) {
          setImages(loadedImages);
        }
      };
      // For images that fail to load, we still want to count them to not block render
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === totalFrames) {
          setImages(loadedImages);
        }
      };
      loadedImages.push(img);
    }
  }, [product]);

  const drawFrame = (index: number) => {
    const totalFrames = product.frameCount;
    if (!canvasRef.current || images.length !== totalFrames) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const imgAspect = img.width / img.height;
    const canvasAspect = rect.width / rect.height;

    let drawWidth = rect.width;
    let drawHeight = rect.height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgAspect > canvasAspect) {
      drawWidth = rect.width;
      drawHeight = rect.width / imgAspect;
      offsetY = (rect.height - drawHeight) / 2;
    } else {
      drawHeight = rect.height;
      drawWidth = rect.height * imgAspect;
      offsetX = (rect.width - drawWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useEffect(() => {
    if (images.length === product.frameCount) {
      drawFrame(0);
    }
  }, [images, product.frameCount]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const totalFrames = product.frameCount;
    if (images.length !== totalFrames) return;
    const frameIndex = Math.min(
      totalFrames - 1,
      Math.max(0, Math.floor(latest * totalFrames))
    );
    requestAnimationFrame(() => drawFrame(frameIndex));
  });

  useEffect(() => {
    const handleResize = () => {
      const currentProgress = scrollYProgress.get();
      const totalFrames = product.frameCount;
      const frameIndex = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(currentProgress * totalFrames))
      );
      requestAnimationFrame(() => drawFrame(frameIndex));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, scrollYProgress, product.frameCount]);

  return (
    <div ref={containerRef} className="h-[500vh] relative w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain absolute inset-0 z-10"
        />
        <div className="absolute inset-0 z-20">
          <ProductTextOverlays product={product} scrollYProgress={scrollYProgress} />
        </div>
      </div>
    </div>
  );
}
