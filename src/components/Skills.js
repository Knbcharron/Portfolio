import React from "react";
import { skills, certifications } from "../data";
import { SectionHead, TagList, publicUrl } from "./ui";

export default function Skills() {
  return (
    <section id="skills" className="sec alt">
      <div className="wrap">
        <SectionHead kicker="Skills" title="Tools I work with" />
        <div className="skill-grid">
          {skills.map((g, i) => (
            <div key={g.group} className="card" data-reveal style={{ "--d": i }}>
              <h3 className="mono">{g.group}</h3>
              <TagList tags={g.items.map(([name]) => name)} />
            </div>
          ))}
        </div>
        <h3 className="mini" data-reveal>Certifications</h3>
        <ul className="certs">
          {certifications.map((c, i) => (
            <li key={c.name} className="card" data-reveal style={{ "--d": i }}>
              <img src={publicUrl(c.image)} alt="" loading="lazy" width="56" height="56" />
              <div><strong>{c.name}</strong><span>{c.by}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
