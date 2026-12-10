import React, { useState } from "react";
import { projects } from "../data";
import { FilterTabs, SectionHead, TagList, publicUrl } from "./ui";

const FILTERS = ["All", "Professional", "Academic", "Personal"];

function Card({ p, i }) {
  const [open, setOpen] = useState(false);
  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const hasMore = p.features || p.role || p.repo;
  return (
    <article className="card project" style={{ "--d": i % 3 }} onPointerMove={spot}>
      <div className="thumb">
        {p.image ? <img src={publicUrl(p.image)} alt="" loading="lazy" /> : <span className="mono">{p.title}</span>}
        <span className="badge">{p.type}</span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.desc}</p>
      <TagList tags={p.tags} />
      {hasMore && (
        <>
          <button className="more" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Hide details" : "View details"}
          </button>
          <div className={`details ${open ? "open" : ""}`}>
            <div>
              {p.role && <p><b>My role:</b> {p.role}</p>}
              {p.features && <ul className="points">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>}
              {p.repo && <a className="link" href={p.repo} target="_blank" rel="noopener noreferrer">View on GitHub →</a>}
            </div>
          </div>
        </>
      )}
    </article>
  );
}

export default function Projects() {
  const [f, setF] = useState("All");
  const list = projects.filter((p) => f === "All" || p.type === f);
  return (
    <section id="projects" className="sec alt">
      <div className="wrap">
        <SectionHead kicker="Projects" title="Things I've built" />
        <FilterTabs options={FILTERS} value={f} onChange={setF} label="Filter projects" />
        <div className="grid3" data-reveal>{list.map((p, i) => <Card key={p.title} p={p} i={i} />)}</div>
      </div>
    </section>
  );
}
