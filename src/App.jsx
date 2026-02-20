import React, { useEffect } from "react";
import About from "./components/About";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import SmoothScroll from "./components/SmoothScroll";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Developer from "./components/Developer";
export const App = () => {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#E5E5E5] selection:bg-red-500 selection:text-white">
        {}
        <div className="fixed inset-0 pointer-events-none z-0">
          {}
          <div className="absolute inset-0 opacity-[0.03] mix-blend-multiply bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          {}
          <div
            className="absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage:
                "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          ></div>
          {}
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-red-500/5 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-white blur-[120px] rounded-full"></div>
        </div>
        {}
        <div className="relative z-10">
          <NavBar />
          <main>
            <Hero />
            <About />
            <Services />
            <Testimonials />
            <Developer />
          </main>
        </div>
      </div>
    </SmoothScroll>
  );
};
export default App;
