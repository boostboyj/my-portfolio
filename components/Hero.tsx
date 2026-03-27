"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!imgRef.current) return;
      const scrollY = window.scrollY;
      const rotation = scrollY * 0.15;
      imgRef.current.style.transform = `rotate(${rotation}deg)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:64px_64px] opacity-40" />

      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 px-6 max-w-5xl mx-auto">
        {/* Profile picture */}
        <div
          ref={imgRef}
          className="shrink-0 opacity-0 animate-fade-in-up"
          style={{ willChange: "transform" }}
        >
          <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-cyan-400/40 shadow-[0_0_40px_rgba(34,211,238,0.15)]">
            <Image
              src="/Jeffrey Mah FINAL RETOUCHED.jpg"
              alt="Jeffrey Mah"
              width={224}
              height={224}
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>

        {/* Text content */}
        <div className="text-center md:text-left">
          <p className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4 opacity-0 animate-fade-in-up">
            Strategic Product Manager
          </p>
          <h1 className="text-5xl sm:text-7xl font-bold text-slate-100 leading-tight mb-6 opacity-0 animate-fade-in-up animate-delay-100">
            Jeffrey{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Mah
            </span>
          </h1>
          <p className="text-slate-400 text-lg sm:text-xl max-w-2xl leading-relaxed mb-10 opacity-0 animate-fade-in-up animate-delay-200">
            8+ years driving complex, cross-functional initiatives in fintech &
            financial crimes. Passionate about AI, digital transformation, and
            delivering high-impact products.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start opacity-0 animate-fade-in-up animate-delay-300">
            <a
              href="#experience"
              className="px-8 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition-colors text-sm"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-full border border-slate-600 hover:border-cyan-400 hover:text-cyan-400 text-slate-300 font-semibold transition-colors text-sm"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in-up animate-delay-400">
        <div className="w-6 h-10 rounded-full border-2 border-slate-600 flex justify-center pt-2">
          <div className="w-1 h-3 bg-slate-500 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
