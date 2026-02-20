import React from "react";
import { motion } from "framer-motion";
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaCodeBranch,
  FaArrowUp,
} from "react-icons/fa";

const Developer = () => {
  const socialLinks = [
    {
      icon: <FaLinkedinIn />,
      href: "https://www.linkedin.com/in/obaid-ur-rehman-38b45230a/",
      color: "hover:bg-[#0077b5]",
    },
    {
      icon: <FaInstagram />,
      href: "https://www.instagram.com/___obze/",
      color: "hover:bg-[#e1306c]",
    },
    {
      icon: <FaFacebookF />,
      href: "https://www.facebook.com/obaid.mughal.9659",
      color: "hover:bg-[#1877f2]",
    },
    {
      icon: <FaWhatsapp />,
      href: "https://wa.me/923483116357",
      color: "hover:bg-[#25d366]",
    },
  ];

  const footerNav = [
    {
      title: "Protocol",
      links: ["Diagnostics", "Neural Mapping", "Latency Research", "Security"],
    },
    {
      title: "Organization",
      links: ["About Us", "Architects", "Careers", "Contact"],
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Settings", "SLA"],
    },
  ];

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative pt-32 pb-10 px-6 md:px-20 bg-transparent overflow-hidden border-t border-black/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse shadow-[0_0_12px_rgba(255,0,0,0.4)]"></div>
            <span className="text-[12px] font-black uppercase tracking-[0.4em] text-black">
              Neurotrace
            </span>
          </div>
          <h2 className="text-3xl font-black tracking-tighter uppercase italic leading-none mb-6">
            Advancing Human <br />{" "}
            <span className="text-[#333]">Cognitive Interfaces.</span>
          </h2>
          <div className="flex gap-3">
            {socialLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                className={`w-10 h-10 flex items-center justify-center border border-black/10 rounded-full transition-all duration-500 hover:text-white hover:border-transparent ${link.color}`}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
        {footerNav.map((group, i) => (
          <div key={i} className="flex flex-col gap-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-black/40 border-b border-black/5 pb-2">
              {group.title}
            </h4>
            <ul className="flex flex-col gap-2">
              {group.links.map((link, j) => (
                <li key={j}>
                  <a
                    href="#"
                    className="text-sm font-medium text-black/60 hover:text-red-600 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto py-12 border-y border-black/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-[10px] font-mono text-black/30 mb-1 uppercase tracking-tighter">
            Developed_By
          </span>
          <h3 className="text-2xl font-black italic tracking-tighter uppercase">
            Obaid <span className="text-[#333]">Ur Rehman</span>
          </h3>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative px-10 py-4 bg-black text-white text-[10px] font-black uppercase tracking-[0.3em] overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-3">
            <FaCodeBranch className="text-red-500" /> Initialize_Project
          </span>
          <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
        </motion.button>

        <button
          onClick={scrollToTop}
          className="w-12 h-12 flex items-center justify-center border border-black/10 rounded-full hover:bg-black hover:text-white transition-all duration-500"
        >
          <FaArrowUp />
        </button>
      </div>

      <div className="max-w-7xl mx-auto mt-12 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30 text-[10px] font-mono">
        <div className="flex gap-8 uppercase">
          <span>Local_Node: Rawalpindi_PK</span>
          <span>Status: 100% Operational</span>
        </div>

        <div className="uppercase tracking-widest">
          © 2026 Neurotrace Deployment — Systems V4.0.2
        </div>

        <div className="hidden md:block">
          LAT: 33.6844° N // LONG: 73.0479° E
        </div>
      </div>

      <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/5 blur-[120px] rounded-full -z-10"></div>
    </footer>
  );
};

export default Developer;
