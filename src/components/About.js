import React from "react";
import { story, education } from "../data";
import { SectionHead } from "./ui";

export default function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <SectionHead kicker="About" title="Engineer who cares about product quality"
          sub="I work on both sides of quality: building features, then proving they work." />
        <div className="grid3">
          {story.map((s, i) => (
            <article key={s.title} className="card" data-reveal style={{ "--d": i }}>
              <h3>{s.title}</h3><p>{s.text}</p>
            </article>
          ))}
        </div>
        <h3 className="mini" data-reveal>Education</h3>
        <ul className="edu">
          {education.map((e, i) => (
            <li key={e.name} data-reveal style={{ "--d": i }}>
              <div><strong>{e.name}</strong><span>{e.where}</span></div>
              <div className="edu-meta"><span>{e.years}</span><b>{e.score}</b></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
