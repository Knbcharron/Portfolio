import React, { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { profile } from "../data";
import { prefersReducedMotion } from "../hooks";
import { publicUrl } from "./ui";

function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(prefersReducedMotion() ? value : 0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / 900, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export default function Home() {
  const hero = useRef(null);
  // Soft light that follows the pointer (fine pointers only, one rAF per frame).
  useEffect(() => {
    const el = hero.current;
    if (prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    el.addEventListener("pointermove", move);
    return () => { el.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="home" className="hero" ref={hero}>
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow stagger" style={{ "--d": 0 }}><span className="dot" /> Open to opportunities</p>
          <h1 className="stagger" style={{ "--d": 1 }}>
            Hi, I'm <span className="grad">Charron</span>.<br />{profile.headline}
          </h1>
          <p className="lead stagger" style={{ "--d": 2 }}>{profile.intro}</p>
          <div className="cta stagger" style={{ "--d": 3 }}>
            <a className="btn primary" href="#projects">View projects</a>
            <a className="btn" href={publicUrl(profile.resume)} target="_blank" rel="noopener noreferrer">
              <FaDownload aria-hidden="true" /> Resume
            </a>
            <a className="btn ghost" href="#contact">Contact me</a>
          </div>
          <div className="social stagger" style={{ "--d": 4 }}>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          </div>
        </div>
        <div className="hero-visual stagger" style={{ "--d": 2 }}>
          <div className="photo-ring">
            <img src={publicUrl("charron.png")} alt="Portrait of K N B Charron" width="320" height="320" />
          </div>
        </div>
      </div>
      <ul className="wrap stats" aria-label="At a glance">
        {profile.stats.map((s) => (
          <li key={s.label}><strong><Counter value={s.value} suffix={s.suffix} /></strong><span>{s.label}</span></li>
        ))}
      </ul>
      {/* <a className="scroll-cue" href="#about" aria-label="Scroll to About"><span /></a> */}
    </section>
  );
}
