import { ReactLenis } from "lenis/dist/lenis-react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";
import { FiArrowRight, FiTrendingUp, FiActivity, FiGlobe } from "react-icons/fi";
import { useRef } from "react";

// FIXED: Named export to match your Home.jsx request
export const SmoothScrollHero = () => {
  return (
    <div className="bg-[#05070a]">
      <ReactLenis root options={{ lerp: 0.08 }}>
        <Hero />
        <AgencySchedule />
      </ReactLenis>
    </div>
  );
};

const SECTION_HEIGHT = 1500;

const Hero = () => {
  return (
    <div
      style={{ height: `calc(${SECTION_HEIGHT}px + 100vh)` }}
      className="relative w-full"
    >
      <CenterVisual />
      <ParallaxData />
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-b from-transparent to-[#05070a]" />
    </div>
  );
};

const CenterVisual = () => {
  const { scrollY } = useScroll();

  const clip1 = useTransform(scrollY, [0, 1500], [20, 0]);
  const clip2 = useTransform(scrollY, [0, 1500], [80, 100]);
  const clipPath = useMotionTemplate`polygon(${clip1}% ${clip1}%, ${clip2}% ${clip1}%, ${clip2}% ${clip2}%, ${clip1}% ${clip2}%)`;

  const scale = useTransform(scrollY, [0, SECTION_HEIGHT], [1.5, 1]);
  const opacity = useTransform(scrollY, [SECTION_HEIGHT, SECTION_HEIGHT + 500], [1, 0]);

  return (
    <div className="sticky top-0 h-screen w-full overflow-hidden">
      <motion.div
        className="h-full w-full"
        style={{
          clipPath,
          opacity,
          scale,
          backgroundImage: "url(https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop)",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-[12vw] font-black uppercase tracking-tighter leading-none text-white drop-shadow-2xl"
            >
                SCALE <span className="text-blue-500">BIGGER</span>
            </motion.h1>
            <p className="text-zinc-400 uppercase tracking-[0.3em] font-bold mt-4">Data-Led Media Acquisition</p>
        </div>
      </motion.div>
    </div>
  );
};

const ParallaxData = () => {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-[200px] relative z-20">
      <ParallaxImg
        src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2670&auto=format&fit=crop"
        alt="Command Center"
        start={-100}
        end={100}
        className="w-1/3 rounded-2xl border border-white/10 shadow-2xl"
      />
      <ParallaxImg
        src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2670&auto=format&fit=crop"
        alt="Trading Dashboard"
        start={150}
        end={-200}
        className="mx-auto w-2/3 rounded-2xl border border-white/10 shadow-2xl"
      />
      <ParallaxImg
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop"
        alt="Global Network"
        start={-150}
        end={150}
        className="ml-auto w-1/3 rounded-2xl border border-white/10 shadow-2xl"
      />
    </div>
  );
};

const ParallaxImg = ({ className, alt, src, start, end }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`${start}px end`, `end ${end * -1}px`],
  });

  const opacity = useTransform(scrollYProgress, [0.8, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0.8, 1], [1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 1], [start, end]);

  return (
    <motion.img
      src={src}
      alt={alt}
      className={className}
      ref={ref}
      style={{ 
        y, 
        opacity, 
        scale,
        willChange: "transform" 
      }}
    />
  );
};

const AgencySchedule = () => {
  return (
    <section className="mx-auto max-w-5xl px-4 py-24">
      <h2 className="mb-12 text-4xl font-black uppercase text-zinc-50 tracking-tighter">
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

const ScheduleItem = ({ title, date, location, icon }) => {
  return (
    <motion.div
      initial={{ y: 48, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ ease: "easeOut", duration: 0.5 }}
      viewport={{ once: true }}
      className="mb-9 flex items-center justify-between border-b border-zinc-800 px-3 pb-9 group hover:bg-white/[0.02] transition-colors rounded-lg p-4"
    >
      <div>
        <p className="mb-1.5 text-2xl font-bold text-zinc-50 flex items-center gap-3">
          <span className="text-blue-500">{icon}</span>
          {title}
        </p>
        <p className="text-xs font-black uppercase tracking-widest text-zinc-500">{date}</p>
      </div>
      <div className="text-end">
        <p className="text-sm font-bold text-zinc-300 uppercase tracking-tighter">{location}</p>
        <p className="text-[10px] text-blue-500 uppercase font-black mt-1">Status: Optimized</p>
      </div>
    </motion.div>
  );
};