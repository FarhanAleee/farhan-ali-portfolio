"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp, X, Send } from "lucide-react";
import { site, skills, jobs, projects, certs, ragSteps, type Project } from "@/lib/data";
import SocialLinks from "@/components/SocialLinks";

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-mute">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}
const chip = "rounded-full border border-line px-3 py-1 text-xs text-mute";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-6 md:grid-cols-3">
        <p className="glass p-7 text-lg leading-relaxed md:col-span-2">{site.summary} I started in data analytics, building dashboards and cleaning datasets, and moved into machine learning and generative AI, where I now build document-grounded LLM systems.</p>
        <div className="glass p-7"><p className="text-sm text-mute">Education</p><p className="mt-2 font-medium">BS Computer Science</p><p className="text-mute">Sukkur IBA University · Graduated</p><p className="mt-4 text-sm text-mute">Primary Focus</p><p className="mt-2">LLM applications, RAG, NLP, multimodal deep learning and data analytics</p></div>
      </div>
    </Section>
  );
}

export function Skills() {
  const [g, setG] = useState(0);
  return (
    <Section id="skills" title="Skills" intro="Grouped by what I use them for. Select a group.">
      <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        <div role="tablist" aria-label="Skill categories" className="flex gap-2 overflow-x-auto md:flex-col">{skills.map((s, i) => (
          <button key={s.group} id={`skill-tab-${i}`} role="tab" aria-selected={g === i} aria-controls={`skill-panel-${i}`} tabIndex={g === i ? 0 : -1} onClick={() => setG(i)} onKeyDown={event => {
            if (event.key !== "ArrowDown" && event.key !== "ArrowRight" && event.key !== "ArrowUp" && event.key !== "ArrowLeft") return;
            event.preventDefault();
            const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
            const next = (i + (forward ? 1 : -1) + skills.length) % skills.length;
            setG(next);
            document.getElementById(`skill-tab-${next}`)?.focus();
          }} className={`whitespace-nowrap rounded-xl px-4 py-3 text-left transition ${g === i ? "bg-bl/20 text-white ring-1 ring-bl/60" : "glass text-mute hover:text-white"}`}>{s.group}</button>))}</div>
        <AnimatePresence mode="wait"><motion.ul key={g} id={`skill-panel-${g}`} role="tabpanel" aria-labelledby={`skill-tab-${g}`} tabIndex={0} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="glass flex flex-wrap content-start gap-3 p-7">
          {skills[g].items.map(i => <li key={i} className="rounded-xl border border-cy/30 bg-cy/5 px-4 py-2">{i}</li>)}</motion.ul></AnimatePresence>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-6 border-l border-line pl-8">
        {jobs.map((j, i) => (
          <motion.li key={j.role + j.when} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} className="relative glass p-6">
            <span className={`absolute -left-[39px] top-8 h-3 w-3 rounded-full ${i === 0 ? "bg-cy shadow-[0_0_12px_#38e1ff]" : "bg-line"}`} />
            <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-xl font-medium">{j.role} <span className="text-mute">at {j.org}</span></h3><span className="text-sm text-mute">{j.when}</span></div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-mute">{j.pts.map(p => <li key={p}>{p}</li>)}</ul>
            <div className="mt-4 flex flex-wrap gap-2">{j.tech.map(t => <span key={t} className={chip}>{t}</span>)}</div>
          </motion.li>))}
      </ol>
    </Section>
  );
}

export function Projects() {
  const [p, setP] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!p) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setP(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [p]);
  return (
    <Section id="projects" title="Projects" intro="Select a project for features and the problem it solves. Repository and demo links will appear here once added to lib/data.ts.">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map(pr => (
          <button key={pr.title} onClick={() => setP(pr)} className={`glass group p-6 text-left transition hover:border-cy/60 hover:-translate-y-1 ${pr.featured ? "md:col-span-2" : ""}`}>
            <span className="text-xs text-cy">{pr.tag}</span>
            <h3 className="mt-2 text-xl font-medium">{pr.title}</h3>
            <p className="mt-2 text-mute">{pr.blurb}</p>
            <div className="mt-4 flex flex-wrap gap-2">{pr.tech.map(t => <span key={t} className={chip}>{t}</span>)}</div>
          </button>))}
      </div>
      <AnimatePresence>{p && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/80 p-5 backdrop-blur" onClick={() => setP(null)} role="dialog" aria-modal="true" aria-labelledby="project-dialog-title">
          <motion.div initial={{ scale: .95, y: 20 }} animate={{ scale: 1, y: 0 }} className="glass max-h-[85vh] w-full max-w-2xl overflow-y-auto bg-panel p-8" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between gap-4"><h3 id="project-dialog-title" className="text-2xl font-semibold">{p.title}</h3><button ref={closeButtonRef} aria-label="Close project details" onClick={() => setP(null)}><X /></button></div>
            <p className="mt-3 text-mute">{p.blurb}</p>
            <h4 className="mt-6 font-medium">Key features</h4><ul className="mt-2 list-disc space-y-1 pl-5 text-mute">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
            <h4 className="mt-6 font-medium">Challenge</h4><p className="mt-2 text-mute">{p.challenge}</p>
            <div className="mt-6 flex flex-wrap gap-2">{p.tech.map(t => <span key={t} className={chip}>{t}</span>)}</div>
          </motion.div></motion.div>)}</AnimatePresence>
    </Section>
  );
}

export function Lab() {
  const [s, setS] = useState(0);
  return (
    <Section id="lab" title="AI Lab: how a RAG chatbot answers" intro="The pipeline behind my PDF RAG Chatbot. Step through it.">
      <div className="glass p-7">
        <div className="flex flex-wrap items-center gap-2">{ragSteps.map(([n], i) => (
          <div key={n} className="flex items-center gap-2">
            <button onClick={() => setS(i)} aria-pressed={s === i} className={`rounded-full px-4 py-2 text-sm transition ${i <= s ? "bg-cy text-ink" : "border border-line text-mute"}`}>{n}</button>
            {i < ragSteps.length - 1 && <span className={`h-px w-6 ${i < s ? "bg-cy" : "bg-line"}`} />}
          </div>))}</div>
        <div className="mt-8 flex h-24 items-center gap-1.5" aria-hidden>
          {Array.from({ length: 24 }).map((_, i) => <motion.div key={i} animate={{ height: s === 1 ? 20 + (i % 5) * 10 : s === 2 ? 12 + ((i * 7) % 9) * 7 : s === 3 ? (i % 6 === 0 ? 80 : 14) : 40, backgroundColor: s === 3 && i % 6 === 0 ? "#38e1ff" : "#4f7bff55" }} className="w-full rounded" />)}
        </div>
        <p className="mt-6 text-lg" aria-live="polite"><strong>{ragSteps[s][0]}.</strong> <span className="text-mute">{ragSteps[s][1]}</span></p>
        <div className="mt-4 flex gap-3"><button disabled={s === 0} onClick={() => setS(s - 1)} className="rounded-full border border-line px-4 py-2 text-sm disabled:opacity-40">Back</button><button disabled={s === ragSteps.length - 1} onClick={() => setS(s + 1)} className="rounded-full bg-bl px-4 py-2 text-sm disabled:opacity-40">Next step</button></div>
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education & certifications">
      <div className="glass mb-6 p-6"><h3 className="text-xl font-medium">Bachelor of Science in Computer Science · Graduated</h3><p className="text-mute">Sukkur IBA University · CGPA 3.11</p></div>
      <ul className="grid gap-4 md:grid-cols-2">{certs.map(([t, i, d]) => <li key={t} className="glass flex items-baseline justify-between gap-4 p-5"><span><span className="block">{t}</span><span className="text-sm text-mute">{i}</span></span><span className="shrink-0 text-sm text-cy">{d}</span></li>)}</ul>
    </Section>
  );
}

export function Contact() {
  const id = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = e.currentTarget; const d = new FormData(f);
    if (!id) { location.href = `mailto:${site.email}?subject=${encodeURIComponent("Portfolio enquiry from " + d.get("name"))}&body=${encodeURIComponent(String(d.get("message")) + "\n\n" + d.get("email"))}`; return; }
    setState("sending");
    try { const r = await fetch(`https://formspree.io/f/${id}`, { method: "POST", body: d, headers: { Accept: "application/json" } }); setState(r.ok ? "ok" : "err"); if (r.ok) f.reset(); } catch { setState("err"); }
  }
  const f = "w-full rounded-xl border border-line bg-panel px-4 py-3 outline-none focus:border-cy";
  return (
    <Section id="contact" title="Let's work together" intro="Hiring for an AI role or have an LLM project in mind? Send a message.">
      <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          <a className="glass flex items-center gap-3 p-4" href={`mailto:${site.email}`}><Mail size={18} className="text-cy" />{site.email}</a>
          {site.linkedin && <a className="glass flex items-center gap-3 p-4" href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} className="text-cy" />LinkedIn</a>}
          {site.github && <a className="glass flex items-center gap-3 p-4" href={site.github} target="_blank" rel="noreferrer"><Github size={18} className="text-cy" />GitHub</a>}
        </div>
        <form onSubmit={submit} className="glass space-y-4 p-6">
          <label className="block text-sm">Name<input name="name" required className={f} /></label>
          <label className="block text-sm">Email<input name="email" type="email" required className={f} /></label>
          <label className="block text-sm">Message<textarea name="message" required rows={5} className={f} /></label>
          <button disabled={state === "sending"} className="inline-flex items-center gap-2 rounded-full bg-cy px-6 py-3 font-medium text-ink"><Send size={16} />{state === "sending" ? "Sending" : "Send message"}</button>
          <p aria-live="polite" className="text-sm text-mute">{state === "ok" && "Message sent. I'll reply by email."}{state === "err" && "Sending failed. Email me directly at the address on the left."}</p>
        </form>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between text-sm text-mute">
        <span>© {new Date().getFullYear()} Farhan Ali</span>
        <div className="flex items-center gap-4">
          <SocialLinks className="flex gap-2" />
          <a href="#top" className="inline-flex items-center gap-1 hover:text-cy"><ArrowUp size={16} />Back to top</a>
        </div>
      </div>
    </footer>
  );
}
