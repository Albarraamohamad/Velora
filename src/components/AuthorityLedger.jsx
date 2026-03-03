import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';

const reviews = [
  {
    id: 1,
    name: "Alexander Vaughan",
    role: "Director of Product @ Aether",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
    metric: "340% Growth",
    quote: "The attention to detail and structural integrity of the code provided by Bit PI is unparalleled. They didn't just build a site; they engineered an asset."
  },
  {
    id: 2,
    name: "Helena St. James",
    role: "Founder of Lumière",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop",
    metric: "12ms Response",
    quote: "Transitioning our infrastructure to their proprietary nodes was the best strategic move we made this year. The performance gains were felt instantly."
  },
  {
    id: 3,
    name: "Julian Ricci",
    role: "Tech Lead @ Mode",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop",
    metric: "8.2x ROI",
    quote: "A rare combination of aesthetic brilliance and technical depth. They understand that in the modern web, speed is the ultimate luxury."
  }
];

const ClassicAuthorityDark = () => {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIndex((i) => (i + 1) % reviews.length);
          return 0;
        }
        return prev + 0.5;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [index]);

  const handleNext = () => { setIndex((prev) => (prev + 1) % reviews.length); setProgress(0); };
  const handlePrev = () => { setIndex((prev) => (prev - 1 + reviews.length) % reviews.length); setProgress(0); };

  return (
    <section ref={containerRef} className="relative w-full min-h-screen bg-[#020408] py-20 flex flex-col justify-center overflow-hidden">
      
      {/* --- SUBTLE DARK GRID --- */}
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        
        {/* --- HEADER --- */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h4 className="text-blue-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-4">Authority & Protocol</h4>
            <h2 className="text-5xl md:text-7xl font-serif text-white tracking-tight leading-none">
              The Standard of <br/> <span className="italic text-zinc-600 font-light">Excellence</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 text-zinc-700">
             <span className="text-4xl font-serif text-zinc-400">0{index + 1}</span>
             <div className="w-12 h-[1px] bg-zinc-800" />
             <span className="text-[10px] uppercase font-black tracking-[0.3em]">Client Archive</span>
          </div>
        </div>

        {/* --- MAIN DISPLAY --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* LEFT: IMAGE DISPLAY */}
          <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-3xl bg-zinc-900 shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/5">
            <AnimatePresence mode="wait">
              <motion.img
                key={reviews[index].id}
                src={reviews[index].image}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
              />
            </AnimatePresence>
            
            {/* Float Detail */}
            <div className="absolute bottom-6 right-6 bg-[#0a0c12]/90 backdrop-blur-md p-6 rounded-2xl shadow-xl hidden md:block border border-white/10">
               <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest mb-1">Impact Analysis</p>
               <p className="text-2xl font-serif text-white">{reviews[index].metric}</p>
            </div>
          </div>

          {/* RIGHT: CONTENT DISPLAY */}
          <div className="flex flex-col justify-center">
            <div className="mb-10">
              <FaQuoteLeft size={32} className="text-blue-600 opacity-40" />
            </div>

            <div className="min-h-[280px]"> 
              <AnimatePresence mode="wait">
                <motion.div
                  key={reviews[index].id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl md:text-4xl font-light text-zinc-200 leading-snug mb-10 italic">
                    "{reviews[index].quote}"
                  </h3>

                  <div className="flex items-center gap-4 mb-12">
                    <div className="h-[1px] w-8 bg-blue-600" />
                    <div>
                      <h5 className="text-lg font-bold text-white tracking-tight">{reviews[index].name}</h5>
                      <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest">{reviews[index].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* CONTROLS */}
            <div className="flex items-center gap-8 mt-4">
               <div className="flex gap-3">
                  <button onClick={handlePrev} className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-blue-600 hover:border-blue-600 transition-all active:scale-90">
                    <FiArrowLeft size={20} />
                  </button>
                  <button onClick={handleNext} className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-blue-600 hover:border-blue-600 transition-all active:scale-90">
                    <FiArrowRight size={20} />
                  </button>
               </div>

               {/* PROGRESS BAR */}
               <div className="flex-1 h-[1px] bg-zinc-900 rounded-full overflow-hidden relative">
                  <div 
                    className="absolute top-0 left-0 h-full bg-blue-600 transition-all duration-100 ease-linear" 
                    style={{ width: `${progress}%` }}
                  />
               </div>
            </div>
          </div>
        </div>

        {/* --- BRAND LOGO BAR --- */}
        <div className="mt-24 pt-12 border-t border-white/5 flex flex-wrap justify-between gap-8 opacity-20 hover:opacity-50 transition-opacity">
           {["FORBES", "TECHCRUNCH", "WIRED", "VERGE", "FAST COMPANY"].map((brand) => (
             <span key={brand} className="font-black tracking-[0.4em] text-[10px] text-white">{brand}</span>
           ))}
        </div>
      </div>
    </section>
  );
};

export default ClassicAuthorityDark;