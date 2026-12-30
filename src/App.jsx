import { useEffect, useRef, useState } from "react";
import Collapse from "bootstrap/js/dist/collapse";
import sun from "bootstrap-icons/icons/sun-fill.svg?raw";
import github from "bootstrap-icons/icons/github.svg?raw";
import linkedin from "bootstrap-icons/icons/linkedin.svg?raw";
import instagram from "bootstrap-icons/icons/instagram.svg?raw";
import moon from "bootstrap-icons/icons/moon-stars-fill.svg?raw";
import BrickName from "./components/BrickName.jsx";
import Projects from "./components/Projects.jsx";
import Photo from "./components/Photo.jsx";
import { Cloud, Van } from "./components/Scenery.jsx";
import grad from "./wisuda.jpg";
import {
  certs,
  education,
  email,
  jobs,
  links,
  phone,
  skills,
  text,
} from "./data.js";

const ICONS = { GitHub: github, LinkedIn: linkedin, Instagram: instagram };
const save = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* penyimpanan diblokir */
  }
};
const load = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const Icon = ({ svg }) => (
  <span
    className="icon"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: svg }}
  />
);

function Wipe({ phase, dark }) {
  const size = Math.max(90, Math.ceil(innerWidth / 14));
  const cols = Math.ceil(innerWidth / size),
    rows = Math.ceil(innerHeight / size);
  return (
    <div
      className={`wipe wipe-${phase}`}
      aria-hidden="true"
      style={{
        gridTemplateColumns: `repeat(${cols}, ${size}px)`,
        gridAutoRows: `${size}px`,
      }}
    >
      {Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols,
          r = Math.floor(i / cols);
        return (
          <i
            key={i}
            className={(c + r) % 3 === 0 ? "alt" : ""}
            data-dark={dark}
            style={{ "--d": `${((c + r) / (cols + rows)) * 320}ms` }}
          />
        );
      })}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => (load("lang") === "en" ? "en" : "id"));
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-bs-theme") || "light",
  );
  const [wipe, setWipe] = useState(null);
  const [copied, setCopied] = useState(false);
  const menu = useRef();
  const bar = useRef();
  const t = text[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    save("lang", lang);
  }, [lang]);
  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
  }, [theme]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll(".build").forEach((el) => io.observe(el));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.current?.style.setProperty(
        "--p",
        max > 0 ? Math.min(1, scrollY / max) : 0,
      );
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  const toggleTheme = () => {
    if (wipe) return;
    const next = theme === "dark" ? "light" : "dark";
    save("theme", next);
    if (calm()) return setTheme(next);
    setWipe({ phase: "in", dark: next === "dark" });
    setTimeout(() => {
      setTheme(next);
      setWipe({ phase: "out", dark: next === "dark" });
    }, 620);
    setTimeout(() => setWipe(null), 1260);
  };

  const closeMenu = () => {
    if (menu.current?.classList.contains("show"))
      Collapse.getOrCreateInstance(menu.current).hide();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      location.href = `mailto:${email}`;
    }
  };

  const sections = [
    "about",
    "projects",
    "skills",
    "work",
    "education",
    "certs",
    "contact",
  ];
  const shownLinks = links.filter((l) => l.url);

  return (
    <>
      <a className="visually-hidden-focusable skip" href="#main">
        {t.skip}
      </a>

      <header className="navbar navbar-expand-lg sticky-top topbar">
        <div className="container">
          <a className="navbar-brand" href="#top">
            Bayu
          </a>
          <div className="d-flex align-items-center gap-2 order-lg-2">
            <div className="lang" role="group" aria-label="Bahasa / Language">
              {["id", "en"].map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={lang === l}
                  aria-label={l === "id" ? "Bahasa Indonesia" : "English"}
                  onClick={() => setLang(l)}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="theme"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.toLight : t.toDark}
            >
              <span className="theme-knob">
                <Icon svg={theme === "dark" ? moon : sun} />
              </span>
            </button>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#menu"
              aria-controls="menu"
              aria-expanded="false"
              aria-label={t.menu}
            >
              <span className="navbar-toggler-icon" />
            </button>
          </div>
          <nav
            className="collapse navbar-collapse order-lg-1"
            id="menu"
            ref={menu}
          >
            <ul className="navbar-nav ms-auto me-lg-4">
              {sections.map((s) => (
                <li className="nav-item" key={s}>
                  <a className="nav-link" href={`#${s}`} onClick={closeMenu}>
                    {t.nav[s]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="progress-bricks" ref={bar} aria-hidden="true" />
      </header>

      <main id="main">
        <section className="hero" id="top">
          <Cloud className="c1" />
          <Cloud className="c2" />
          <Cloud className="c3" />
          <div className="container position-relative">
            <div className="row align-items-center gx-lg-5 gy-5">
              <div className="col-lg-7">
                <BrickName label={t.rebuild} />
                <h1>I Gede Bayu Widiastika</h1>
                <p className="lead" key={lang}>
                  {t.lead}
                </p>
                <div className="d-flex flex-wrap gap-3 row-gap-4 mt-4 pt-2">
                  <a
                    className="btn btn-lg brick b-purple"
                    href={`mailto:${email}`}
                  >
                    {t.mail}
                  </a>
                  <a className="btn btn-lg brick b-paper" href="#projects">
                    {t.seeWork}
                  </a>
                  {shownLinks.map((l) => (
                    <a
                      key={l.label}
                      className="btn btn-lg brick b-ink btn-icon"
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={l.label}
                    >
                      <Icon svg={ICONS[l.label]} />
                    </a>
                  ))}
                </div>
              </div>
              <div className="col-lg-5">
                <Photo alt={t.photoAlt} />
              </div>
            </div>
          </div>
          <div className="plate-edge" aria-hidden="true" />
        </section>

        <section className="band" id="about">
          <div className="container">
            <div className="row gx-lg-5 gy-5 align-items-center">
              <div className="col-lg-7">
                <h2>{t.about}</h2>
                <p className="about-text">{t.aboutBody}</p>
              </div>
              <div className="col-lg-5 build">
                <blockquote className="brick b-sky quote snap">
                  <p>{t.quote}</p>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        <Projects lang={lang} t={t} />

        <section className="band" id="skills">
          <div className="container">
            <h2>{t.skills}</h2>
            <ul className="wall build list-unstyled mb-0">
              {skills.map((s, i) => (
                <li
                  key={s.name.en}
                  className={`brick b-${s.color} snap`}
                  style={{
                    "--span": s.span,
                    "--d": `${(skills.length - 1 - i) * 110}ms`,
                    zIndex: skills.length - i,
                  }}
                >
                  {s.name[lang]}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band studs" id="work">
          <div className="container">
            <h2>{t.work}</h2>
            <p className="note">{t.workNote}</p>
            <div className="accordion tower build">
              {jobs.map((j, i) => (
                <div
                  key={j.company}
                  className={`accordion-item brick b-${j.color} snap`}
                  style={{
                    zIndex: jobs.length - i,
                    "--d": `${(jobs.length - 1 - i) * 120}ms`,
                  }}
                >
                  <h3 className="accordion-header">
                    <button
                      className={`accordion-button${i ? " collapsed" : ""}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#job${i}`}
                      aria-expanded={i === 0}
                      aria-controls={`job${i}`}
                    >
                      <span className="job">
                        <span className="job-role">{j.role[lang]}</span>
                        <span className="job-co">{j.company}</span>
                      </span>
                      <span className="job-when">{j.period[lang]}</span>
                    </button>
                  </h3>
                  <div
                    id={`job${i}`}
                    className={`accordion-collapse collapse${i ? "" : " show"}`}
                  >
                    <div className="accordion-body">{j.desc[lang]}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="education">
          <div className="container">
            <div className="row gx-lg-5 gy-5 align-items-center">
              <div className="col-lg-7">
                <h2>{t.education}</h2>
                <p className="note">{t.educationNote}</p>
                <div className="edu-tower build">
                  {education.map((e, i) => (
                    <div
                      key={e.school.en}
                      className={`brick b-${e.color} edu snap`}
                      style={{
                        zIndex: education.length - i,
                        "--d": `${(education.length - 1 - i) * 160}ms`,
                      }}
                    >
                      <h3>{e.school[lang]}</h3>
                      <p>{e.major[lang]}</p>
                      <p>{e.period[lang]}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-5 build">
                <div
                  className="photo-frame brick b-paper snap"
                  style={{ "--d": "320ms" }}
                >
                  <img
                    className="grad"
                    src={grad}
                    alt={t.gradAlt}
                    width="1080"
                    height="1351"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="band studs" id="certs">
          <div className="container">
            <h2>{t.certs}</h2>
            <div className="row g-4 gy-5 build">
              {certs.map((c, i) => (
                <div className="col-md-4" key={c.name.en}>
                  <div
                    className={`brick b-${c.color} cert snap h-100`}
                    style={{ "--d": `${i * 140}ms` }}
                  >
                    <h3>{c.name[lang]}</h3>
                    <p className="mb-0">{c.by[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="contact" id="contact">
        <div className="container">
          <h2>{t.contact}</h2>
          <p className="note">{t.contactBody}</p>
          <p className="mail">{email}</p>
          {phone && (
            <p className="phone">
              <a href={`tel:+62${phone.slice(1)}`}>
                {phone.replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3")}
              </a>
            </p>
          )}
          <div className="d-flex flex-wrap gap-3 row-gap-4 pt-2">
            <a className="btn btn-lg brick b-purple" href={`mailto:${email}`}>
              {t.mail}
            </a>
            <button
              type="button"
              className="btn btn-lg brick b-paper"
              onClick={copy}
            >
              <span aria-live="polite">{copied ? t.copied : t.copy}</span>
            </button>
            {shownLinks.map((l) => (
              <a
                key={l.label}
                className="btn btn-lg brick b-ink"
                href={l.url}
                target="_blank"
                rel="noreferrer"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="road" aria-hidden="true">
          <Van />
        </div>
        <div className="plate-edge" aria-hidden="true" />
        <div className="ground">
          <div className="container">
            © {new Date().getFullYear()} I Gede Bayu Widiastika
          </div>
        </div>
      </footer>

      {wipe && <Wipe {...wipe} />}
    </>
  );
}
