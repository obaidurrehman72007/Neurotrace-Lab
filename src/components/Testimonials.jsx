import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
const Testimonials = () => {
  const container = useRef(null);
  const scrollRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const reviews = [
    {
      name: "Dr. Aris Thorne",
      title: "Neuro-Oncologist",
      quote: "The latency detection is unparalleled. We're seeing patterns in motor-response data that were previously invisible to the human eye.",
      metrics: "Stability: 9.02",
      id: "α-01"
    },
    {
      name: "Sarah Jenkins",
      title: "Early Adopter",
      quote: "It doesn't feel like a health app. It feels like a guardian. The invisible interface is exactly what medical tech should be.",
      metrics: "Sync: 98%",
      id: "β-02"
    },
    {
      name: "Marcus Vane",
      title: "Cognitive Researcher",
      quote: "Neurotrace bridges the gap between clinical data and daily life. The behavioral mapping is a breakthrough for preventative care.",
      metrics: "Latency: 12ms",
      id: "γ-03"
    }
  ];
  useGSAP(() => {
    gsap.to(".bg-parallax", {
      xPercent: -20,
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  }, { scope: container });
  return (
    <section 
      ref={container} 
      className="relative min-h-[80vh] py-32 overflow-hidden bg-transparent"
    >
      {}
      <h2 className="bg-parallax absolute top-1/2 left-0 -translate-y-1/2 text-[25vw] font-black text-black/[0.03] whitespace-nowrap pointer-events-none uppercase italic">
        Validation • Detection • Impact •
      </h2>
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black/40">Live_Testimonials</span>
            </div>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-none">
              Trusted by the <br /> <span className="text-[#333]">Forefront.</span>
            </h3>
          </div>
          {}
          <div className="flex gap-4">
            <div className="text-right mr-4 hidden md:block">
              <p className="text-[10px] font-bold text-black/20 uppercase">Navigation</p>
              <p className="font-mono text-sm">0{activeSlide + 1} / 0{reviews.length}</p>
            </div>
          </div>
        </div>
        {}
        <motion.div 
          ref={scrollRef}
          drag="x"
          dragConstraints={{ left: -600, right: 0 }}
          className="flex gap-8 cursor-grab active:cursor-grabbing"
        >
          {reviews.map((item, index) => (
            <motion.div
              key={index}
              onViewportEnter={() => setActiveSlide(index)}
              viewport={{ amount: 0.6 }}
              className="min-w-[320px] md:min-w-[500px] bg-white/40 backdrop-blur-md border border-black/5 p-10 md:p-16 relative"
            >
              {}
              <div className="absolute top-0 right-10 -translate-y-1/2 bg-black text-white px-3 py-1 text-[10px] font-mono">
                {item.id}
              </div>
              <div className="mb-10">
                <span className="text-4xl text-red-600 font-serif">“</span>
                <p className="text-xl md:text-2xl font-medium tracking-tight text-black/80 leading-snug">
                  {item.quote}
                </p>
              </div>
              <div className="flex justify-between items-end border-t border-black/10 pt-8 mt-auto">
                <div>
                  <h4 className="text-lg font-black italic uppercase tracking-tighter">{item.name}</h4>
                  <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest">{item.title}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-mono text-red-600 font-bold">{item.metrics}</p>
                  <div className="flex gap-1 mt-1 justify-end">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="w-4 h-[2px] bg-black/10"></div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      {}
      <div className="absolute bottom-10 left-0 w-full px-6 flex items-center gap-10 opacity-20">
        <div className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Status: Encrypted</div>
        <div className="h-[1px] w-full bg-gradient-to-r from-black via-transparent to-transparent"></div>
      </div>
    </section>
  );
};
export default Testimonials;