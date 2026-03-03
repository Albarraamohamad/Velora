import React, { useEffect, useRef, useState } from 'react';
import { Mail, MessageCircle, ArrowRight, Shield, Sparkles, CheckCircle2, Terminal, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import emailjs from '@emailjs/browser';

gsap.registerPlugin(ScrollTrigger);

const ContactNode = () => {
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Heading Animation
      gsap.from(".contact-title", {
        y: 80, opacity: 0, duration: 1.2, ease: "power4.out",
        scrollTrigger: { trigger: containerRef.current, start: "top 80%" }
      });

      // 2. Form & Cards Stagger
      gsap.from(".contact-reveal", {
        y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ".contact-grid", start: "top 85%" }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    const SERVICE_ID = "service_8p7cecq";
    const TEMPLATE_ID = "template_iex9lzs";
    const PUBLIC_KEY = "XDvD1cvE9tabSBXqu";

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
          setIsSending(false);
          setIsSuccess(true);
          formRef.current.reset();
          setTimeout(() => setIsSuccess(false), 5000);
      }, (error) => {
          setIsSending(false);
          alert("Signal failure. Please use WhatsApp fallback.");
          console.error("EmailJS Error:", error.text);
      });
  };

  return (
    <section ref={containerRef} className="bg-[#020408] text-white py-24 px-5 lg:px-10 min-h-screen flex flex-col justify-center overflow-hidden" id='contact-section'>
      <div className="max-w-7xl mx-auto w-full">
        
        {/* HEADER SECTION */}
        <div className="mb-20">
          <div className="contact-reveal flex items-center gap-2 mb-6 bg-blue-500/10 w-fit px-3 py-1 rounded border border-blue-500/20">
            <Terminal className="w-3 h-3 text-blue-500" />
            <span className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">Secure_Channel_v4.0</span>
          </div>
          <h2 className="contact-title text-[10vw] md:text-[8vw] font-black tracking-tighter leading-[0.8] uppercase mb-8">
            Initiate <br /> 
            <span className="text-transparent italic font-light" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.2)" }}>Connection</span>
          </h2>
        </div>

        {/* MAIN GRID */}
        <div className="contact-grid grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* LEFT: Info Content */}
          <div className="flex flex-col justify-between">
            <div className="contact-reveal">
              <p className="text-xl md:text-3xl text-zinc-400 leading-relaxed font-light mb-12">
                Ready to scale your <span className="text-white font-bold underline decoration-blue-600 underline-offset-8">infrastructure?</span> 
                Our team will initialize the audit protocol within 12 hours of transmission.
              </p>

              <div className="space-y-4">
                <a href="mailto:webnest@gmail.com" className="group flex items-center gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-blue-500/40 transition-all">
                  <div className="p-3 bg-white/5 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors"><Mail className="w-5 h-5 text-blue-500" /></div>
                  <span className="text-lg font-bold tracking-tight">webnest@gmail.com</span>
                </a>
                <a href="https://api.whatsapp.com/send/?phone=201067114551" className="group flex items-center gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-blue-500/40 transition-all">
                  <div className="p-3 bg-white/5 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors"><MessageCircle className="w-5 h-5 text-blue-500" /></div>
                  <span className="text-lg font-bold tracking-tight">WhatsApp Messenger</span>
                </a>
              </div>
            </div>

            <div className="contact-reveal mt-12 flex items-center gap-3 bg-blue-600/5 w-fit px-4 py-2 rounded-full border border-blue-500/10">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-black text-blue-400">Nodes Active — Ready for Transmission</span>
            </div>
          </div>

          {/* RIGHT: The Form */}
          <div className="contact-reveal relative">
            <div className="bg-[#0a0c12] p-8 md:p-12 rounded-[3rem] border border-white/5 relative z-10 overflow-hidden group">
              {/* Form Decoration */}
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity">
                 <Shield className="w-24 h-24 text-blue-600" />
              </div>

              <div className="flex items-center gap-2 mb-10">
                <Sparkles className="w-4 h-4 text-blue-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Target Protocol</span>
              </div>

              <form ref={formRef} className="space-y-8" onSubmit={sendEmail}>
                <input type="hidden" name="time" value={new Date().toLocaleString()} />

                <div className="group relative">
                  <input required name="name" type="text" placeholder="ENTITY NAME" 
                    className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-blue-500 transition-colors font-bold text-sm tracking-widest uppercase placeholder:text-zinc-800"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="group relative">
                    <input required name="email" type="email" placeholder="COMMUNICATION NODE (EMAIL)" 
                      className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-blue-500 transition-colors font-bold text-sm tracking-widest uppercase placeholder:text-zinc-800"
                    />
                  </div>
                  <div className="group relative">
                    <input required name="phone" type="tel" placeholder="PHONE SIGNAL" 
                      className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-blue-500 transition-colors font-bold text-sm tracking-widest uppercase placeholder:text-zinc-800"
                    />
                  </div>
                </div>

                <div className="group relative">
                  <textarea required name="message" rows="3" placeholder="TRANSMISSION DETAILS" 
                    className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-blue-500 transition-colors font-bold text-sm tracking-widest uppercase placeholder:text-zinc-800 resize-none"
                  ></textarea>
                </div>

                <button disabled={isSending} type="submit"
                  className={`group w-full flex items-center justify-between p-5 rounded-2xl font-black text-xs tracking-[0.2em] transition-all active:scale-[0.98] 
                    ${isSuccess ? 'bg-blue-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-500'}`}
                >
                  {isSending ? 'TRANSMITTING...' : isSuccess ? 'SIGNAL RECEIVED' : 'INITIALIZE CONNECTION'}
                  <div className="bg-black/20 p-2 rounded-lg transition-all group-hover:translate-x-1">
                    {isSuccess ? <CheckCircle2 className="w-4 h-4 text-white" /> : <Zap className="w-4 h-4 fill-white" />}
                  </div>
                </button>
              </form>
            </div>
            {/* Glow Background (Optimized) */}
            <div className="absolute -z-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactNode;