"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { site } from "@/lib/data";
import SocialLinks from "@/components/SocialLinks";

function Magnetic({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 }), sy = useSpring(y, { stiffness: 200, damping: 15 });
  return (<motion.div style={{ x: sx, y: sy }} onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.25); y.set((e.clientY - r.top - r.height / 2) * 0.25); }} onMouseLeave={() => { x.set(0); y.set(0); }}>{children}</motion.div>);
}

function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0; const m = { x: -999, y: -999 };
    const pts = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * 2e-4, vy: (Math.random() - .5) * 2e-4 }));
    const fit = () => { const d = window.devicePixelRatio || 1; w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); };
    const draw = () => {
      g.clearRect(0, 0, w, h);
      pts.forEach(p => { if (!still) { p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1; } });
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], ax = a.x * w, ay = a.y * h;
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(ax - b.x * w, ay - b.y * h);
          if (d < 130) { g.strokeStyle = `rgba(79,123,255,${(1 - d / 130) * .35})`; g.beginPath(); g.moveTo(ax, ay); g.lineTo(b.x * w, b.y * h); g.stroke(); }
        }
        const near = Math.hypot(ax - m.x, ay - m.y) < 150;
        g.fillStyle = near ? "#38e1ff" : "rgba(155,123,255,.8)"; g.beginPath(); g.arc(ax, ay, near ? 3.2 : 2, 0, 7); g.fill();
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    fit(); draw(); addEventListener("resize", fit);
    const mv = (e: MouseEvent) => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; };
    addEventListener("mousemove", mv);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", fit); removeEventListener("mousemove", mv); };
  }, []);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden px-6">
      <div className="grid-bg absolute inset-0" /><Network />
      <div className="absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-bl/20 blur-[120px]" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 pt-24 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16">
        <motion.div
          className="relative mx-auto aspect-square w-56 sm:w-64 md:w-[220px] lg:w-[320px]"
          animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.025 }}
        >
          <div className="absolute -inset-8 rounded-full bg-cy/15 blur-3xl" />
          <div className="glass relative h-full w-full rounded-full p-2 shadow-[0_0_45px_rgba(56,225,255,0.12)] transition-shadow duration-300 hover:shadow-[0_0_60px_rgba(56,225,255,0.24)]">
            <div className="relative h-full w-full overflow-hidden rounded-full border border-cy/30">
              <Image
                src="/images/farhan-profile.png"
                alt="Farhan Ali - AI Engineer"
                fill
                priority
                sizes="(max-width: 767px) 224px, (max-width: 1023px) 220px, 320px"
                className="object-cover object-[50%_24%]"
              />
            </div>
          </div>
        </motion.div>
        <div className="min-w-0 text-center md:text-left">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 text-sm text-cy">{site.location}</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="mx-auto max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:mx-0 lg:text-7xl">
            Farhan Ali builds AI that answers from your data.
          </motion.h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-mute md:mx-0">AI Engineer at EverTrust Financials. LLM applications, RAG pipelines and FastAPI backends in Python.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 md:justify-start">
            <Magnetic><a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-cy px-6 py-3 font-medium text-ink"><ArrowDown size={16} />View projects</a></Magnetic>
            <Magnetic><a href="/Farhan_Ali_Resume.pdf" download className="inline-flex items-center gap-2 rounded-full glass px-6 py-3"><Download size={16} />Download resume</a></Magnetic>
            <Magnetic><a href="#contact" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3"><Mail size={16} />Contact me</a></Magnetic>
          </div>
          <SocialLinks className="mt-7 flex justify-center gap-3 md:justify-start" />
        </div>
      </div>
    </section>
  );
}
