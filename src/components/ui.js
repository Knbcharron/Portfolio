import React from "react";

/** Resolves an asset path in /public with safe URL encoding. */
export const publicUrl = (path) => `${process.env.PUBLIC_URL}/${encodeURI(path)}`;

/** Shared section header with kicker, title, and optional subtitle. */
export const SectionHead = ({ kicker, title, sub }) => (
  <div className="sec-head" data-reveal>
    <p className="kicker">{kicker}</p>
    <h2>{title}</h2>
    {sub && <p className="sub">{sub}</p>}
  </div>
);

/** Reusable pill tab/filter bar for sections like Experience and Projects. */
export const FilterTabs = ({ options, value, onChange, label }) => (
  <div className="filters" role="group" aria-label={label}>
    {options.map((opt) => (
      <button key={opt} aria-pressed={value === opt} onClick={() => onChange(opt)}>
        {opt}
      </button>
    ))}
  </div>
);

/** Reusable tag pill list. */
export const TagList = ({ tags }) =>
  tags?.length > 0 ? (
    <ul className="tags">
      {tags.map((t) => (
        <li key={t} className="tag">{t}</li>
      ))}
    </ul>
  ) : null;
