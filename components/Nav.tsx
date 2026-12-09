"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import SocialLinks from "@/components/SocialLinks";
const links = ["About", "Skills", "Experience", "Projects", "Lab", "Education", "Contact"];
export default function Nav() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div style={{ scaleX: w }} className="h-0.5 origin-left bg-gradient-to-r from-cy to-vi" />
      <nav aria-label="Primary" className="relative z-50 mx-auto mt-3 flex max-w-6xl items-center justify-between glass px-5 py-3">
        <a href="#top" className="font-semibold tracking-tight">Farhan Ali</a>
        <ul className="hidden gap-6 text-sm text-mute lg:flex">{links.map(l => <li key={l}><a className="transition hover:text-cy" href={`#${l.toLowerCase()}`}>{l}</a></li>)}</ul>
        <SocialLinks className="hidden gap-2 lg:flex" />
        <button className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <ul id="mobile-navigation" className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-7 bg-ink/95 px-6 pt-20 text-2xl">{links.map(l => <li key={l}><a onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`}>{l}</a></li>)}<li className="pt-2"><SocialLinks className="flex gap-3" /></li></ul>}
    </header>
  );
}
