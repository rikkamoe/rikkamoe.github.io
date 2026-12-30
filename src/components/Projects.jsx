import { useState } from "react";
import { BrickNumber } from "./BrickName.jsx";
import { featured, projects, stories } from "../data.js";

const COLORS = [
  "sky",
  "paper",
  "purple",
  "ink",
  "sky",
  "paper",
  "purple",
  "ink",
  "sky",
  "paper",
  "purple",
  "ink",
];

export default function Projects({ lang, t }) {
  const [cat, setCat] = useState("all");
  const shown = projects
    .map((p, i) => ({ ...p, color: COLORS[i % 12] }))
    .filter((p) => cat === "all" || p.cat === cat);
  const big = cat === "all" || cat === featured.cat;
  const told = stories.filter((s) => cat === "all" || s.cat === cat);
  const visit = (p) =>
    p.url && (
      <a href={p.url} target="_blank" rel="noreferrer">
        {t.visit}
      </a>
    );

  return (
    <section className="band studs" id="projects">
      <div className="container">
        <h2>{t.projects}</h2>
        <p className="note">{t.projectsNote}</p>
        <div className="filters" role="group" aria-label={t.projects}>
          {Object.keys(t.cats).map((c) => (
            <button
              key={c}
              type="button"
              className={`btn brick ${cat === c ? "b-purple" : "b-paper"}`}
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
            >
              {t.cats[c]}
            </button>
          ))}
        </div>
        <div className="build projects">
          {big && (
            <div className="brick b-ink snap featured" key={`${cat}-big`}>
              <BrickNumber value={featured.number} />
              <div>
                <h3>{featured.name[lang]}</h3>
                <p>{featured.kind[lang]}</p>
                {visit(featured)}
              </div>
            </div>
          )}
          {told.map((s, i) => (
            <div
              key={`${cat}-${s.name.en}`}
              className={`brick b-${s.color} snap cert story`}
              style={{ "--d": `${90 + i * 90}ms` }}
            >
              <img src={s.photo} alt={s.alt[lang]} loading="lazy" />
              <h3>{s.name[lang]}</h3>
              <p className="mb-0">{s.desc[lang]}</p>
              {visit(s)}
            </div>
          ))}
          {shown.map((p, i) => (
            <div
              key={`${cat}-${p.name.en}`}
              className={`brick b-${p.color} snap cert`}
              style={{ "--d": `${(i % 6) * 70 + (big ? 90 : 0)}ms` }}
            >
              <h3>{p.name[lang]}</h3>
              <p className="mb-0">{p.kind[lang]}</p>
              {visit(p)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
