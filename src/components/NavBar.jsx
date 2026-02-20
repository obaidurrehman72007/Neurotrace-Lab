import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Menu, X, ArrowUpRight, Fingerprint, Zap, Shield, Info } from 'lucide-react';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const menuRef = useRef(null);
  const navItemsRef = useRef([]);

  const navLinks = [
    { name: 'Core Engine', icon: <Zap size={18} />, href: '#tech' },
    { name: 'Biosensors', icon: <Fingerprint size={18} />, href: '#bio' },
    { name: 'Protocol', icon: <Shield size={18} />, href: '#privacy' },
    { name: 'Inside', icon: <Info size={18} />, href: '#about' },
  ];

  const { contextSafe } = useGSAP({ scope: container });

  const toggleMenu = contextSafe(() => {
    if (!isOpen) {
      gsap.to(menuRef.current,{
        height: '100vh',
        opacity: 1,
        duration: 0.7,
        ease: 'expo.inOut',
        display: 'flex'
      });
      gsap.fromTo(".menu-item", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, delay: 0.4, ease: 'power3.out' }
      );
    } else {
      gsap.to(menuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.5,
        ease: 'expo.inOut',
        display: 'none'
      });
    }
    setIsOpen(!isOpen);
  });

  return (
    <header ref={container} className="fixed top-0 w-full z-[100] px-4 py-4 md:px-8 md:py-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex justify-between items-center pointer-events-auto">
        
        {/* LOGO - Minimalist Square */}
        <div className="flex items-center gap-3 bg-black text-white p-2 md:p-3 rounded-xl shadow-xl group cursor-pointer overflow-hidden">
          <div className="relative w-6 h-6 flex items-center justify-center">
            <div className="absolute inset-0 border border-white/20 rounded-sm group-hover:rotate-90 transition-transform duration-500"></div>
            <div className="w-1 h-1 bg-[#FF0000] animate-pulse"></div>
          </div>
          <span className="hidden md:block font-bold tracking-[0.2em] text-[10px] uppercase border-l border-white/20 pl-3">
            Neurotrace<span className="text-[#FF0000]">.</span>Lab
          </span>
        </div>

        <nav className="hidden md:flex items-center bg-white/70 backdrop-blur-xl border border-black/5 px-2 py-2 rounded-2xl shadow-sm">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="px-5 py-2 text-[11px] font-bold uppercase tracking-widest text-black/60 hover:text-black flex items-center gap-2 transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button className="hidden sm:flex bg-white border border-black/10 text-black px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] transition-all duration-300">
            Start Assessment
          </button>
          
          <button 
            onClick={toggleMenu}
            className="bg-black text-white p-3 md:p-4 rounded-xl flex items-center justify-center transition-transform active:scale-90"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* OVERLAY MENU - Different Approach: Full screen grid */}
      <div 
        ref={menuRef}
        className="fixed inset-0 bg-[#E5E5E5] hidden flex-col md:flex-row overflow-hidden z-[-1]"
      >
        <div className="hidden md:flex w-1/3 border-r border-black/5 p-12 flex-col justify-between items-start pt-32">
          <div className="space-y-2">
            <div className="text-[10px] font-mono text-black/40 uppercase tracking-widest italic">// System Status</div>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-green-500"></span> 
              Neural Link Active
            </div>
          </div>
          <div className="text-[15vw] font-black leading-none opacity-[0.03] select-none pointer-events-none">
            NT
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center px-8 md:px-24 pt-20">
          <div className="grid gap-8 md:gap-12">
            {navLinks.map((link, i) => (
              <a 
                key={link.name}
                href={link.href}
                className="menu-item group flex items-end justify-between border-b border-black/10 pb-4 md:pb-8"
                onClick={() => toggleMenu()}
              >
                <div className="flex items-center gap-6">
                  <span className="font-mono text-xs md:text-sm text-[#FF0000]">0{i+1}</span>
                  <span className="text-4xl md:text-7xl font-bold tracking-tighter uppercase transition-transform group-hover:translate-x-4 duration-500">
                    {link.name}
                  </span>
                </div>
                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">
                  <ArrowUpRight size={20} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="md:hidden fixed bottom-6 left-4 right-4 h-16 bg-black/90 backdrop-blur-2xl rounded-2xl flex items-center justify-around px-4 pointer-events-auto shadow-2xl">
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} className="text-white/50 hover:text-[#FF0000] transition-colors p-2">
            {link.icon}
          </a>
        ))}
        <div className="w-[1px] h-6 bg-white/20"></div>
        <button onClick={toggleMenu} className="text-white">
          <Menu size={20} />
        </button>
      </div>
    </header>
  );
};

export default Nav;