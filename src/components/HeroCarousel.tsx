"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

const IMAGES = [
  {
    src: "/hero-bg.webp",
    alt: "Vallabh Dental Care clinic entrance and sterilized operatory in Gomti Nagar Lucknow"
  },
  {
    src: "/hero-slide2.webp",
    alt: "Advanced dental examination chair and diagnostic equipment at Vallabh Dental Care"
  },
  {
    src: "/hero-slide3.webp",
    alt: "Modern dental treatment setup and autoclave sterilization zone at Vallabh Dental Care"
  }
];

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (isLightboxOpen) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [isLightboxOpen]);

  const nextSlide = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
  };

  const prevSlide = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);
  };

  return (
    <>
      <div
        className="relative w-full aspect-[16/10] sm:aspect-[16/11] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl shadow-blue-900/10 ring-1 ring-slate-900/10 cursor-pointer group bg-slate-100 select-none"
        onClick={() => setIsLightboxOpen(true)}
      >
        <div 
          className="absolute inset-0 flex transition-transform duration-500 ease-out" 
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {IMAGES.map((img, idx) => (
            <div key={idx} className="relative min-w-full h-full">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px)"
                className="object-cover"
                priority={idx === 0}
                loading={idx === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>

        {/* Click-to-Enlarge Micro Badge */}
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/70 backdrop-blur-md text-white text-[10px] sm:text-xs font-medium flex items-center gap-1 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <ZoomIn className="w-3 h-3" />
          <span>Tap to expand</span>
        </div>

        {/* Navigation Overlays */}
        <div className="absolute inset-y-0 left-0 flex items-center justify-center px-2 sm:px-3">
          <button
            onClick={prevSlide}
            aria-label="Previous clinic photo"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 sm:bg-white/80 backdrop-blur-sm text-slate-800 flex items-center justify-center hover:bg-white active:scale-95 transition-all shadow-md"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center justify-center px-2 sm:px-3">
          <button
            onClick={nextSlide}
            aria-label="Next clinic photo"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 sm:bg-white/80 backdrop-blur-sm text-slate-800 flex items-center justify-center hover:bg-white active:scale-95 transition-all shadow-md"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center items-center gap-1.5 z-10">
          {IMAGES.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(idx);
              }}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'bg-white w-5 shadow-sm' : 'bg-white/50 w-1.5 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 sm:p-8 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close fullscreen preview"
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 backdrop-blur-sm transition-colors z-50"
          >
            <X className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          <div 
            className="relative w-full max-w-4xl aspect-[16/10] sm:aspect-video rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={IMAGES[currentIndex].src}
              alt={IMAGES[currentIndex].alt}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>

          <button
            onClick={prevSlide}
            aria-label="Previous photo"
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors backdrop-blur-md"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next photo"
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors backdrop-blur-md"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </>
  );
}
