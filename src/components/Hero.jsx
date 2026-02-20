import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);
const Hero = () => {
  const container = useRef(null);
  const phoneRef = useRef(null);
  const titleRef = useRef(null);
  const leftBox = useRef(null);
  const rightBox = useRef(null);
  const gridRef = useRef(null);
  const captionRef = useRef(null);
  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out", duration: 1.5 },
      });
      tl.fromTo(
        container.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
      ).from(
        [
          captionRef.current,
          leftBox.current,
          phoneRef.current,
          rightBox.current,
          titleRef.current,
        ],
        {
          y: 80,
          opacity: 0,
          stagger: 0.1,
          clearProps: "transform,opacity",
        },
        "-=0.3",
      );
      const floatElements = [
        leftBox.current,
        rightBox.current,
        phoneRef.current,
      ];
      floatElements.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          y: "+=20",
          duration: 2.5 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.5,
        });
      });
      const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const xPos = clientX / window.innerWidth - 0.5;
        const yPos = clientY / window.innerHeight - 0.5;
        gsap.to([leftBox.current, rightBox.current], {
          x: xPos * 50,
          y: yPos * 50,
          duration: 1.2,
          ease: "power2.out",
          overwrite: "auto",
        });
        gsap.to(phoneRef.current, {
          x: xPos * 25,
          y: yPos * 25,
          duration: 1.2,
          ease: "power2.out",
          overwrite: "auto",
        });
        gsap.to(gridRef.current, {
          x: -xPos * 40,
          y: -yPos * 40,
          duration: 1.5,
          ease: "power2.out",
        });
      };
      window.addEventListener("mousemove", handleMouseMove);
      if (phoneRef.current) {
        gsap.to(phoneRef.current, {
          scale: 1.15,
          scrollTrigger: {
            trigger: container.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (titleRef.current) {
        gsap.to(titleRef.current, {
          y: -150,
          opacity: 0.2,
          scrollTrigger: {
            trigger: container.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      return () => window.removeEventListener("mousemove", handleMouseMove);
    },
    { scope: container },
  );
  return (
    <section
      ref={container}
      className="relative min-h-[150vh] bg-[#E5E5E5] overflow-hidden flex flex-col items-center pt-24 md:pt-32"
    >
      <div
        ref={gridRef}
        className="absolute inset-[-10%] opacity-[0.15] pointer-events-none"
      ></div>
      <div className="relative z-10 w-full max-w-7xl px-6 flex flex-col items-center">
        <div
          ref={captionRef}
          className="mb-4 text-[10px] font-bold tracking-[0.3em] uppercase text-black/40"
        >
          Neural Intelligence Lab
        </div>
        <div
          ref={leftBox}
          className="absolute left-4 md:left-12 top-0 max-w-[240px] border-l-2 border-[#FF0000] pl-6 py-2 bg-white/40 backdrop-blur-md shadow-sm transition-shadow hover:shadow-xl hover:rotate-1 duration-500"
        >
          <div className="bg-black text-white text-[10px] w-6 h-6 flex items-center justify-center mb-6 font-bold">
            01
          </div>
          <p className="text-[11px] font-black leading-tight uppercase tracking-widest text-black/80">
            /AI Detection <br />
            <span className="text-black/40 font-medium tracking-normal normal-case italic">
              Analyzing neural latency.
            </span>
          </p>
        </div>
        <div
          ref={phoneRef}
          className="relative w-[290px] h-[580px] md:w-[340px] md:h-[680px] bg-white rounded-[3.5rem] border-[10px] border-[#D1D1D1] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] overflow-hidden z-20 transition-all duration-700 hover:rotate-[-1deg] hover:shadow-[0_70px_120px_-20px_rgba(255,0,0,0.1)]"
        >
          <div className="p-8 pt-14 h-full flex flex-col bg-gradient-to-b from-white to-[#F9F9F9]">
            <div className="flex justify-between items-center mb-12">
              <span className="text-[10px] font-black uppercase tracking-widest text-black/30">
                Live_Stream
              </span>
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-[10px] text-white font-bold">
                NT
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tighter leading-none mb-2">
              Neural
              <br />
              Score
            </h1>
            <div className="relative flex-1 flex flex-col items-center justify-center">
              <div className="relative w-56 h-56 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-black/5 animate-[ping_3s_linear_infinite]"></div>
                <div className="w-32 h-32 bg-black rounded-full flex items-center justify-center shadow-2xl transition-transform duration-500 hover:scale-110">
                  <span className="text-5xl">🧠</span>
                </div>
              </div>
              <div className="mt-auto text-center pb-10">
                <div className="text-7xl font-black tracking-tighter">8.04</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#FF0000]">
                  Stability index
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          ref={rightBox}
          className="absolute right-4 md:right-12 bottom-20 md:bottom-40 max-w-[240px] border-r-2 border-[#FF0000] pr-6 py-2 text-right bg-white/40 backdrop-blur-md shadow-sm transition-all duration-500 hover:-rotate-1"
        >
          <div className="bg-black text-white text-[10px] w-6 h-6 flex items-center justify-center mb-6 ml-auto font-bold">
            02
          </div>
          <p className="text-[11px] font-black leading-tight uppercase tracking-widest text-black/80">
            Behavioral <br />
            <span className="text-black/40 font-medium tracking-normal normal-case italic">
              Motor response analysis.
            </span>
          </p>
        </div>
      </div>
      <div className="mt-auto w-full relative z-10 pb-10 pointer-events-none">
        <h2
          ref={titleRef}
          className="text-[18vw] font-black tracking-tighter text-black leading-[0.8] text-center select-none will-change-transform"
        >
          NEUROTRACE
        </h2>
      </div>
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full">
          <circle
            cx="50%"
            cy="45%"
            r="35%"
            fill="none"
            stroke="black"
            strokeWidth="0.5"
            strokeDasharray="10 20"
          />
        </svg>
      </div>
    </section>
  );
};
export default Hero;
