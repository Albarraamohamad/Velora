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
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop",
    metric: "340% Growth",
    quote: "The attention to detail and structural integrity of the code provided by Bit PI is unparalleled. They didn't just build a site; they engineered an asset."
  },
  {
    id: 2,
    name: "Helena St. James",
    role: "Founder of Lumière",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop",
    metric: "12ms Response",
    quote: "Transitioning our infrastructure to their proprietary nodes was the best strategic move we made this year. The performance gains were felt instantly."
  },
  {
    id: 3,
    name: "Julian Ricci",
    role: "Tech Lead @ Mode",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop",
    metric: "8.2x ROI",
    quote: "A rare combination of aesthetic brilliance and technical depth. They understand that in the modern web, speed is the ultimate luxury."
  }
];

const ClassicAuthorityDark = () => {
  const [index, setIndex] = useState(0);
  const progressRef = useRef(null);
  const timelineRef = useRef(null);

  // GSAP Autoplay Logic
  useEffect(() => {
    timelineRef.current = gsap.to(progressRef.current, {
      width: "100%",
      duration: 6,
      ease: "none",
      onComplete: () => {
        handleNext();
      }
    });

    return () => timelineRef.current?.kill();
  }, [index]);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
    gsap.set(progressRef.current, { width: 0 });
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    gsap.set(progressRef.current, { width: 0 });
  };

  return (
    <section className="relative w-full min-h-screen bg-[#020408] py-20 flex flex-col justify-center overflow-hidden">
      
      {/* SUBTLE DARK GRID */}
      <div className="absolute inset-0 opacity-[0.1] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        
        {/* HEADER */}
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

        {/* MAIN DISPLAY */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* LEFT: IMAGE DISPLAY */}
          <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-3xl bg-zinc-900 shadow-2xl border border-white/5 transform-gpu">
            <AnimatePresence mode="wait">
              <motion.img
                key={reviews[index].id}
                src={reviews[index].image}
                initial={{ opacity: 0, scale: 1.1, filter: "grayscale(100%) brightness(50%)" }}
                animate={{ opacity: 1, scale: 1, filter: "grayscale(0%) brightness(80%)" }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="w-full h-full object-cover transition-all duration-700"
              />
            </AnimatePresence>
            
            <motion.div 
              key={`metric-${index}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute bottom-6 right-6 bg-[#0a0c12]/90 backdrop-blur-md p-6 rounded-2xl border border-white/10 hidden md:block"
            >
               <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest mb-1">Impact Analysis</p>
               <p className="text-2xl font-serif text-white">{reviews[index].metric}</p>
            </motion.div>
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
                  transition={{ duration: 0.5, ease: "easeOut" }}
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
                  <button onClick={handlePrev} className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-blue-600 hover:border-blue-600 transition-all active:scale-95">
                    <FiArrowLeft size={20} />
                  </button>
                  <button onClick={handleNext} className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-blue-600 hover:border-blue-600 transition-all active:scale-95">
                    <FiArrowRight size={20} />
                  </button>
               </div>

               {/* PROGRESS BAR - GSAP ANIMATED */}
               <div className="flex-1 h-[2px] bg-zinc-900 rounded-full overflow-hidden relative">
                  <div 
                    ref={progressRef}
                    className="absolute top-0 left-0 h-full bg-blue-600 will-change-[width]" 
                    style={{ width: `0%` }}
                  />
               </div>
            </div>
          </div>
        </div>

        {/* BRAND LOGO BAR */}
        <div className="mt-24 pt-12 border-t border-white/5 flex flex-wrap justify-between gap-8 opacity-20 grayscale hover:opacity-60 transition-all duration-500">
           {["FORBES", "TECHCRUNCH", "WIRED", "VERGE", "FAST COMPANY"].map((brand) => (
             <span key={brand} className="font-black tracking-[0.4em] text-[11px] text-white">{brand}</span>
           ))}
        </div>
      </div>
    </section>
  );
};

export default ClassicAuthorityDark;