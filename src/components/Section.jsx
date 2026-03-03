import React, { useLayoutEffect, useRef } from "react";
import { ReactLenis } from "lenis/dist/lenis-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiTrendingUp, FiActivity, FiGlobe } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export const SmoothScrollHero = () => {
  return (
    <div className="bg-[#05070a]">
      <ReactLenis root options={{ lerp: 0.1, duration: 1.5 }}>
        <Hero />
        <AgencySchedule />
      </ReactLenis>
    </div>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const visualRef = useRef(null);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Clip Path & Scale Animation
      gsap.to(visualRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5, // Subtle smoothing
        },
      });

      // 2. Title Fade/Scale
      gsap.to(titleRef.current, {
        opacity: 0,
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "center top",
          scrub: true,
        },
      });

      // 3. Parallax Images
      gsap.utils.toArray(".parallax-img").forEach((img) => {
        const speed = img.dataset.speed || 1;
        gsap.to(img, {
          y: (i, target) => -100 * speed,
          ease: "none",
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: "300vh" }}>
      {/* Sticky Visual Container */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        <div
          ref={visualRef}
          className="h-full w-full bg-cover bg-center transform-gpu"
          style={{
            clipPath: "polygon(20% 20%, 80% 20%, 80% 80%, 20% 80%)",
            scale: 1.3,
            backgroundImage: "url(https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop)",
            willChange: "clip-path, transform",
          }}
        >
          <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay" />
          <div ref={titleRef} className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-[14vw] lg:text-[10vw] font-black uppercase tracking-tighter leading-none text-white">
              SCALE <span className="text-blue-500">BIGGER</span>
            </h1>
            <p className="text-zinc-400 uppercase tracking-[0.2em] text-xs font-bold mt-4">
              Data-Led Media Acquisition
            </p>
          </div>
        </div>
      </div>

      {/* Parallax Content Layer */}
      <div className="relative z-20 mx-auto max-w-5xl px-4 flex flex-col gap-[20vh] -mt-[50vh] pb-[20vh]">
        <img
          data-speed="0.5"
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2670&auto=format&fit=crop"
          className="parallax-img w-1/2 md:w-1/3 rounded-2xl border border-white/10 transform-gpu"
          alt="Data 1"
        />
        <img
          data-speed="1.2"
          src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2670&auto=format&fit=crop"
          className="parallax-img mx-auto w-[85%] md:w-2/3 rounded-2xl border border-white/10 transform-gpu shadow-2xl"
          alt="Data 2"
        />
        <img
          data-speed="0.8"
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop"
          className="parallax-img ml-auto w-1/2 md:w-1/3 rounded-2xl border border-white/10 transform-gpu"
          alt="Data 3"
        />
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-b from-transparent to-[#05070a] pointer-events-none" />
    </div>
  );
};

const AgencySchedule = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".schedule-item", {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="mb-12 text-3xl md:text-4xl font-black uppercase text-zinc-50 tracking-tighter">
        Active <span className="text-blue-500">Market</span> Ops
      </h2>
      <ScheduleItem 
        title="High-Scale Arbitrage" 
        date="Q1-Q2 2026" 
        location="Global / Tier 1" 
        icon={<FiTrendingUp />} 
      />
      <ScheduleItem 
        title="Predictive AI Modeling" 
        date="Active" 
        location="Internal Node" 
        icon={<FiActivity />} 
      />
      <ScheduleItem 
        title="Cross-Channel Liquidity" 
        date="Ongoing" 
        location="E-com / Finance" 
        icon={<FiGlobe />} 
      />
    </section>
  );
};

const ScheduleItem = ({ title, date, location, icon }) => (
  <div className="schedule-item mb-6 flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-800 pb-6 group hover:bg-white/[0.01] transition-colors rounded-lg p-2 md:p-4">
    <div className="flex items-start gap-4 mb-4 md:mb-0">
      <span className="text-2xl text-blue-500 mt-1">{icon}</span>
      <div>
        <p className="text-xl md:text-2xl font-bold text-zinc-50 leading-tight">{title}</p>
        <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mt-1">{date}</p>
      </div>
    </div>
    <div className="md:text-end ml-10 md:ml-0">
      <p className="text-xs md:text-sm font-bold text-zinc-300 uppercase tracking-tighter">{location}</p>
      <p className="text-[9px] text-blue-500 uppercase font-black mt-1">Status: Optimized</p>
    </div>
  </div>
);