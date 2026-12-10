import React, { useState } from "react";
import { profile } from "../data";
import { useActiveSection, useScroll } from "../hooks";

export const NAV = [
  ["home", "Home"], ["about", "About"], ["skills", "Skills"],
  ["experience", "Experience"], ["projects", "Projects"], ["contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { progress, scrolled } = useScroll();
  const active = useActiveSection(NAV.map(([id]) => id));
  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div className="header-inner">
        <a href="#home" className="brand" aria-label={`${profile.name}, back to top`}>
          <span className="brand-mark" aria-hidden="true">K</span>{profile.name}
        </a>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="bars" aria-hidden="true" />
        </button>
        <nav id="nav" className={`nav ${open ? "open" : ""}`} aria-label="Primary">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
