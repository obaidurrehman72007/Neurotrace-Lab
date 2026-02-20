import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);
const Services = () => {
  const container = useRef(null);
  const services = [
    {
      id: "01",
      title: "Micro-Behavioral Analysis",
      description: "We capture sub-millisecond shifts in typing speed and cursor fluidity to map neural health.",
      icon: "⚡",
    },
    {
      id: "02",
      title: "Latency Detection",
      description: "AI-driven detection of neurodegenerative signals years before physical symptoms manifest.",
      icon: "🧠",
    },
    {
      id: "03",
      title: "Cognitive Stability Index",
      description: "Real-time scoring based on motor-response consistency and behavioral patterns.",
      icon: "📊",
    }
  ];
  useGSAP(() => {
    gsap.to(".scanning-line", {
      top: "100%",
      duration: 3,
      repeat: -1,
      ease: "power1.inOut"
    });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 60%",
        end: "bottom center",
        scrub: 1,
      }
    });
    tl.from(".service-card", {
      x: (i) => (i - 1) * 300,
      opacity: 0,
      scale: 0.8,
      stagger: 0.1
    });
  }, { scope: container });
  return (
    <section 
      ref={container} 
      className="relative min-h-screen py-32 px-6 md:px-20 overflow-hidden bg-transparent"
    >
      {}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        {}
        <div className="scanning-line absolute top-0 left-0 w-full h-[1px] bg-red-600/60 z-20 shadow-[0_0_20px_rgba(255,0,0,0.4)]"></div>
        <div className="relative flex items-center justify-center">
          {}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ 
                opacity: [0, 0.4, 0], 
                scale: [0.5, 2.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 1,
                ease: "linear"
              }}
              className="absolute w-[300px] h-[300px] border border-red-500/30 rounded-full"
            />
          ))}
          {}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute w-[600px] h-[600px] opacity-10 border-[0.5px] border-black rounded-full"
          >
             <div className="absolute top-0 left-1/2 w-[1px] h-full bg-black/20"></div>
             <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black/20"></div>
          </motion.div>
          {}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-64 h-64 md:w-80 md:h-80"
          >
            {}
            <div className="absolute inset-0 bg-red-600/10 blur-3xl rounded-full animate-pulse"></div>
            <img 
              src="/Brain.png" 
              alt="Neural Core"
              className="w-full h-full object-contain mix-blend-multiply drop-shadow-[0_0_30px_rgba(255,0,0,0.3)]"
              onError={(e) => { e.target.src = "https://cdn-icons-png.flaticon.com/512/2041/2041501.png" }}
            />
            {}
            {[...Array(6)].map((_, i) => (
               <motion.div
                key={i}
                animate={{ rotate: 360 }}
                transition={{ duration: 10 + i * 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-20px] pointer-events-none"
               >
                 <div className="w-1.5 h-1.5 bg-red-600 rounded-full absolute top-0 left-1/2"></div>
               </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      <div className="relative z-20 max-w-7xl mx-auto">
        {}
        <div className="mb-24 text-center md:text-left">
          <p className="text-[10px] uppercase tracking-[0.5em] font-black text-red-600 mb-4 inline-flex items-center gap-4">
            <span className="w-8 h-[1px] bg-red-600"></span>
            Diagnostic_Protocol_v4
          </p>
          <h2 className="text-6xl md:text-[10vw] font-black tracking-tighter text-black uppercase leading-[0.85] mix-blend-difference">
            Core <br /> <span className="text-transparent border-text italic">Utility.</span>
          </h2>
        </div>
        {}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-40 md:mt-0">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="service-card group relative bg-white/20 backdrop-blur-2xl border border-black/5 p-10 pt-16 flex flex-col justify-between transition-all duration-500 hover:border-red-600/40 hover:bg-white/60"
            >
              <div className="absolute top-0 left-10 -translate-y-1/2 bg-black text-white px-4 py-2 text-[10px] font-bold tracking-widest group-hover:bg-red-600">
                {service.id}
              </div>
              <div>
                <div className="text-4xl mb-8 group-hover:rotate-12 transition-transform duration-500 origin-center">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-black tracking-tighter text-black uppercase mb-4">
                  {service.title}
                </h3>
                <p className="text-sm font-medium text-black/50 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <button className="mt-8 flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-black/40 group-hover:text-red-600">
                <span>Access_Node</span>
                <span className="w-10 h-[1px] bg-black/10 group-hover:bg-red-600 group-hover:w-16 transition-all duration-500"></span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .border-text {
          -webkit-text-stroke: 1.5px black;
        }
        @media (max-width: 768px) {
          .border-text {
            -webkit-text-stroke: 1px black;
          }
        }
      `}</style>
    </section>
  );
};
export default Services;