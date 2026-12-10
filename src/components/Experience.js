import React, { useState } from "react";
import { experience } from "../data";
import { FilterTabs, SectionHead, TagList } from "./ui";

const TABS = ["Professional", "Internships"];

export default function Experience() {
  const [tab, setTab] = useState("Professional");
  const list = experience.filter((x) => x.type === tab);

  return (
    <section id="experience" className="sec">
      <div className="wrap">
        <SectionHead kicker="Experience" title="Where I've worked" />
        <FilterTabs options={TABS} value={tab} onChange={setTab} label="Filter experience" />
        <ol className="timeline" data-reveal>
          {list.map((x) => (
            <li key={x.role} className={x.points ? "tl current" : "tl"}>
              <div className="tl-head">
                <h3>{x.role}</h3>
                <span className="period">{x.period}</span>
              </div>
              {(x.org || x.company) && <p className="org">{[x.org, x.company].filter(Boolean).join(" · ")}</p>}
              {x.points && <ul className="points">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>}
              <TagList tags={x.tags} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
