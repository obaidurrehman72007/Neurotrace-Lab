import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);
const About = () => {
  const container = useRef(null);
  const titleRef = useRef(null);
  const spotlightRef = useRef(null);
  const gridRef = useRef(null);
  const testimonials = [
    {
      name: "Alex",
      role: "Teacher",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&h=400&fit=crop",
      text: "Neurotrace helps me track my cognitive stability over time. It's reassuring to get subtle feedback about focus.",
      speed: 0.2,
      rotate: -2
    },
    {
      name: "Helen",
      role: "UI Designer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300&h=400&fit=crop",
      text: "I love the invisible interface. It's effortless and provides actually meaningful insights that give me peace of mind.",
      speed: 0.4,
      rotate: 3
    },
    {
      name: "Andrew",
      role: "Developer",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&h=400&fit=crop",
      text: "When my score changed suddenly, Neurotrace encouraged a checkup. It felt supportive, not alarming.",
      speed: 0.15,
      rotate: -1
    }
  ];
  useGSAP(() => {
    const moveSpotlight = (e) => {
      const { clientX, clientY } = e;
      const rect = container.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      gsap.to(spotlightRef.current, {
        x: x - 400,
        y: y - 400,
        duration: 1.5,
        ease: "power2.out"
      });
    };
    window.addEventListener("mousemove", moveSpotlight);
    gsap.to(gridRef.current, {
      y: -100,
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
    const cards = gsap.utils.toArray('.testimonial-card');
    cards.forEach((card, i) => {
      gsap.from(card, {
        y: 150,
        opacity: 0,
        rotateX: -20,
        duration: 1.5,
        ease: "expo.out",
        scrollTrigger: {
          trigger: card,
          start: "top 95%",
        }
      });
      gsap.to(card, {
        y: i % 2 === 0 ? -100 : 100,
        rotate: testimonials[i].rotate,
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });
    });
    return () => window.removeEventListener("mousemove", moveSpotlight);
  }, { scope: container });
  return (
    <section 
      ref={container} 
      className="relative min-h-screen bg-[#E5E5E5] py-40 px-6 md:px-24 overflow-hidden"
    >
      {}
      <div className="absolute inset-0 pointer-events-none">
        {}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        {}
        <div 
          ref={spotlightRef}
          className="absolute w-[800px] h-[800px] rounded-full blur-[120px] bg-white/40 opacity-50 z-0"
        ></div>
        {}
        <div 
          ref={gridRef}
          className="absolute inset-[-10%] opacity-[0.1]" 
        ></div>
        {}
        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10">
          <circle cx="50%" cy="50%" r="400" fill="none" stroke="#FF0000" strokeWidth="0.5" strokeDasharray="10,10" />
        </svg>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-32 overflow-hidden">
          <h2 
            ref={titleRef}
            className="text-7xl md:text-[10vw] font-black leading-[0.8] tracking-tighter text-black uppercase italic"
          >
            Real Voices. <br />
            <span className="text-[#444] not-italic">Pure Intent.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {testimonials.map((item, index) => (
            <div 
              key={index}
              className={`testimonial-card group relative bg-white/30 backdrop-blur-sm p-8 border border-black/5 hover:bg-white/80 transition-colors duration-500 ${
                index === 1 ? 'md:mt-32' : ''
              }`}
            >
              {}
              <div className="relative w-full aspect-[4/5] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000 mb-8 shadow-2xl">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-black text-white text-[10px] font-black px-2 py-1 tracking-widest uppercase">
                  User_{index + 1}
                </div>
              </div>
              <div className="relative">
                <h4 className="text-2xl font-black italic tracking-tighter text-black">{item.name}</h4>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#FF0000] mb-6">{item.role}</p>
                <p className="text-sm md:text-base leading-tight font-medium text-black/80 group-hover:text-black transition-colors duration-500">
                  "{item.text}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {}
      <div className="mt-40 relative flex flex-col items-center">
        <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-black to-transparent mb-10 opacity-20"></div>
        <button className="group relative px-12 py-6 bg-black text-white font-black uppercase tracking-[0.5em] text-xs transition-all hover:bg-[#FF0000] hover:scale-110 active:scale-95">
          Join the Collective
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#FF0000] group-hover:bg-black"></span>
        </button>
      </div>
    </section>
  );
};
export default About;