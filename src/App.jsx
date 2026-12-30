import { useEffect, useRef, useState } from 'react'
import Collapse from 'bootstrap/js/dist/collapse'
import sun from 'bootstrap-icons/icons/sun-fill.svg?raw'
import moon from 'bootstrap-icons/icons/moon-stars-fill.svg?raw'
import volOn from 'bootstrap-icons/icons/volume-up-fill.svg?raw'
import volOff from 'bootstrap-icons/icons/volume-mute-fill.svg?raw'
import github from 'bootstrap-icons/icons/github.svg?raw'
import linkedin from 'bootstrap-icons/icons/linkedin.svg?raw'
import instagram from 'bootstrap-icons/icons/instagram.svg?raw'
import whatsapp from 'bootstrap-icons/icons/whatsapp.svg?raw'
import cutout from './bayu-potong.webp'
import Rikka from './components/Rikka.jsx'
import BrickName from './components/BrickName.jsx'
import Flight from './components/Flight.jsx'
import Journey from './components/Journey.jsx'
import Work from './components/Work.jsx'
import { Build, CLOUD, SCENE, word } from './components/bricks.jsx'
import { clients, email, links, numbers, phone, services, skills, steps, tech, text } from './data.js'
import { techIcons } from './tech.js'
import { calm, clack, clamp, load, save, setSound, useScroll } from './lib.js'

const ICONS = { GitHub: github, LinkedIn: linkedin, Instagram: instagram }
const PARTS = ['about', 'work', 'journey', 'numbers', 'hire', 'contact']
const Icon = ({ svg }) => <span className="icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />

const Part = ({ id, t }) => (
  <p className="part">
    <span aria-hidden="true">{PARTS.map((p, i) => <i key={p} className={i <= PARTS.indexOf(id) ? 'on' : ''} />)}</span>
    {t.part[id]}
  </p>
)

function Wipe({ phase, dark }) {
  const size = Math.max(90, Math.ceil(innerWidth / 14))
  const cols = Math.ceil(innerWidth / size), rows = Math.ceil(innerHeight / size)
  return (
    <div className={`wipe wipe-${phase}`} aria-hidden="true" style={{ gridTemplateColumns: `repeat(${cols}, ${size}px)`, gridAutoRows: `${size}px` }}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const c = i % cols, r = Math.floor(i / cols)
        return <i key={i} className={(c + r) % 3 === 0 ? 'alt' : ''} data-dark={dark} style={{ '--d': `${((c + r) / (cols + rows)) * 320}ms` }} />
      })}
    </div>
  )
}

const clock = () => new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Makassar', hour: '2-digit', minute: '2-digit' }).format(new Date()).replace('.', ':')

export default function App() {
  const [lang, setLang] = useState(() => (load('lang') === 'en' ? 'en' : 'id'))
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-bs-theme') || 'light')
  const [wipe, setWipe] = useState(null)
  const [sound, setSoundOn] = useState(false)
  const [copied, setCopied] = useState(false)
  const [line, setLine] = useState(0)
  const [part, setPart] = useState('hero')
  const [bubble, setBubble] = useState(false)
  const [time, setTime] = useState(clock)
  const menu = useRef(), quote = useRef(), hop = useRef()
  const t = text[lang]
  const waUrl = phone && `https://wa.me/62${phone.slice(1)}?text=${encodeURIComponent(t.waMessage)}`
  const shownLinks = links.filter((l) => l.url)

  useEffect(() => { document.documentElement.lang = lang; save('lang', lang) }, [lang])
  useEffect(() => { document.documentElement.setAttribute('data-bs-theme', theme) }, [theme])
  useEffect(() => {
    const a = setInterval(() => setTime(clock()), 10000)
    const b = setInterval(() => setLine((n) => n + 1), 6000)
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -12% 0px' })
    document.querySelectorAll('.build').forEach((el) => io.observe(el))
    return () => { clearInterval(a); clearInterval(b); io.disconnect() }
  }, [])
  // Browser melarang suara sebelum ada klik, jadi musik mulai di klik atau ketikan pertama
  useEffect(() => {
    if (load('sound') === 'off') return
    const stop = () => { removeEventListener('click', start); removeEventListener('keydown', start) }
    const start = async (e) => {
      if (e.target.closest?.('.sound') || load('sound') === 'off') return stop()
      if (await setSound(true)) { stop(); setSoundOn(true) }
    }
    addEventListener('click', start); addEventListener('keydown', start)
    return stop
  }, [])
  // Rikka menyapa sebentar tiap kali pindah bagian
  useEffect(() => {
    if (part === 'hero') return setBubble(false)
    setBubble(true)
    const id = setTimeout(() => setBubble(false), 4500)
    return () => clearTimeout(id)
  }, [part])

  useScroll(() => {
    let cur = 'hero'
    document.querySelectorAll('[data-part]').forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.45) cur = el.dataset.part })
    setPart(cur)
    const words = quote.current.children
    const r = quote.current.getBoundingClientRect()
    const p = calm() ? 1 : clamp((innerHeight * 0.88 - r.top) / (innerHeight * 0.42 + r.height * 0.4))
    for (let i = 0; i < words.length; i++) words[i].style.opacity = 0.16 + 0.84 * clamp(p * (words.length + 2) - i)
    if (!calm()) document.querySelectorAll('[data-par]').forEach((el) => {
      const b = el.parentElement.getBoundingClientRect()
      if (b.bottom > -300 && b.top < innerHeight + 300) el.style.transform = `translate3d(0, ${b.top * -el.dataset.par}px, 0)`
    })
  })

  const toggleTheme = () => {
    if (wipe) return
    const next = theme === 'dark' ? 'light' : 'dark'
    save('theme', next); clack(0.8)
    if (calm()) return setTheme(next)
    setWipe({ phase: 'in', dark: next === 'dark' })
    setTimeout(() => { setTheme(next); setWipe({ phase: 'out', dark: next === 'dark' }) }, 620)
    setTimeout(() => setWipe(null), 1260)
  }
  const toggleSound = async () => { const next = !sound; save('sound', next ? 'on' : 'off'); if (await setSound(next)) { setSoundOn(next); clack() } }
  const poke = () => {
    clack(0.6 + Math.random()); setLine((n) => n + 1)
    if (!calm()) hop.current.animate([{ transform: 'none' }, { transform: 'translateY(-70px) rotate(-8deg)' }, { transform: 'scale(1.06,.9)' }, { transform: 'none' }], { duration: 620, easing: 'ease-out' })
  }
  const closeMenu = () => { if (menu.current?.classList.contains('show')) Collapse.getOrCreateInstance(menu.current).hide() }
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); clack(1.4); setTimeout(() => setCopied(false), 2000) } catch { location.href = `mailto:${email}` }
  }

  return (
    <>
      <a className="visually-hidden-focusable skip" href="#main">{t.skip}</a>
      <header className="top">
        <a className={`dock ${part === 'hero' ? '' : 'show'}`} href="#main" aria-label="Bayu"><Rikka /><span className={`bubble mini ${bubble ? 'show' : ''}`} aria-hidden="true">{t.rikka[part === 'hero' ? 'about' : part]}</span></a>
        <nav className="navbar navbar-expand-lg pill" aria-label="Menu">
          <div className="collapse navbar-collapse" id="menu" ref={menu}>
            <ul className="navbar-nav">
              {Object.keys(t.nav).map((s) => <li className="nav-item" key={s}><a className={`nav-link ${part === s ? 'here' : ''}`} href={`#${s}`} onClick={closeMenu}>{t.nav[s]}</a></li>)}
            </ul>
          </div>
          {waUrl && <a className="btn brick b-purple talk" href={waUrl} target="_blank" rel="noreferrer">{t.talk}</a>}
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label={t.menu}><span className="navbar-toggler-icon" /></button>
        </nav>
        <div className="tools">
          <div className="lang" role="group" aria-label="Bahasa / Language">
            {['id', 'en'].map((l) => <button key={l} type="button" aria-pressed={lang === l} aria-label={l === 'id' ? 'Bahasa Indonesia' : 'English'} onClick={() => { setLang(l); clack() }}>{l.toUpperCase()}</button>)}
          </div>
          <button type="button" className="tool sound" onClick={toggleSound} aria-label={sound ? t.soundOff : t.soundOn}><Icon svg={sound ? volOn : volOff} /></button>
          <button type="button" className="tool theme" onClick={toggleTheme} aria-label={theme === 'dark' ? t.toLight : t.toDark}><Icon svg={theme === 'dark' ? moon : sun} /></button>
        </div>
      </header>

      <main id="main">
        <Flight />

        <section className="sky hero">
          <div className="layer" data-par="0.25"><Build map={CLOUD.mid} className="cl h1c" /><Build map={CLOUD.small} className="cl h2c" /></div>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <p className="hi">{t.hi}</p>
                <h1 key={lang} aria-label={t.h1.join(' ')}>
                  <span className="ln">{t.h1[0]}</span>
                  <span className="ln brick b-purple plate">{t.h1[1]}</span>
                  <span className="ln">{t.h1[2]}</span>
                </h1>
                <div className="d-flex flex-wrap gap-3 cta">
                  <a className="btn btn-lg brick b-paper" href="#work">{t.seeWork}</a>
                  {waUrl && <a className="btn btn-lg brick b-ink btn-wa" href={waUrl} target="_blank" rel="noreferrer"><Icon svg={whatsapp} />{t.whatsapp}</a>}
                </div>
              </div>
              <div className="col-lg-4 mascot">
                <p className="bubble" key={`${lang}${line % 4}`}>{t.rikka.hero[line % 4]}</p>
                <button type="button" className="poke" onClick={poke} aria-label="Rikka"><span ref={hop}><Rikka /></span></button>
              </div>
            </div>
          </div>
          <div className="layer front" data-par="-0.12"><Build map={CLOUD.big} className="cl h3c" /><Build map={CLOUD.mid} className="cl h4c" /><Build map={CLOUD.big} className="cl h5c" /></div>
        </section>

        <section className="sky name" aria-label="I Gede Bayu Widiastika">
          <div className="layer" data-par="0.18"><Build map={CLOUD.small} className="cl n1c" /><Build map={CLOUD.mid} className="cl n2c" /></div>
          <div className="container name-in">
            <BrickName label={t.rebuild} />
            <div className="portrait">
              <img className="cutout" src={cutout} alt={t.photoAlt} width="960" height="995" />
              <Build map={CLOUD.tall} className="cl n3c" /><Build map={CLOUD.tall} className="cl n4c" />
            </div>
            <div className="nameplate brick b-ink"><h2>I Gede Bayu Widiastika</h2><p>{t.tagline}</p></div>
          </div>
          <div className="studline" aria-hidden="true" />
        </section>

        <section className="band about" id="about" data-part="about">
          <div className="container">
            <Part id="about" t={t} />
            <blockquote className="quote" ref={quote} aria-label={t.quote}>{t.quote.split(' ').map((w, i) => <span key={`${lang}${i}`}>{w} </span>)}</blockquote>
            <div className="row gx-lg-5 gy-5">
              <div className="col-lg-6 order-lg-2"><p className="about-text">{t.aboutBody}</p></div>
              <div className="col-lg-6 order-lg-1">
                <h3 className="small-h">{t.skills}</h3>
                <ul className="pile build">
                  {skills.map((s, i) => <li key={s.name.en} className={`brick b-${s.color} snap`} style={{ '--d': `${(skills.length - i) * 90}ms`, zIndex: 9 - i }}>{s.name[lang]}</li>)}
                </ul>
              </div>
            </div>
            <h3 className="small-h tech-h">{t.tech}</h3>
            <ul className="tech build">
              {tech.map((x, i) => <li key={x.name} className={`brick b-${x.color} snap`} style={{ '--d': `${i * 60}ms` }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={techIcons[x.icon]} fill="currentColor" /></svg>{x.name}</li>)}
            </ul>
            <dl className="stats">{t.stats.map(([n, l]) => <div key={n}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
            <p className="small-h">{t.clients}</p>
          </div>
          <div className="belt"><div className="belt-in">
            {[0, 1].map((k) => <ul key={k} aria-hidden={k ? true : undefined}>{clients.map((c) => <li key={c.name} className={`brick b-${c.dark ? 'ink' : 'paper'}`}>{c.logo && <img src={c.logo} alt={c.showName ? '' : c.name} draggable="false" />}{(!c.logo || c.showName) && c.name}</li>)}</ul>)}
          </div></div>
        </section>

        <Work lang={lang} t={t} head={<Part id="work" t={t} />} />
        <Journey lang={lang} t={t} head={<Part id="journey" t={t} />} />

        <section className="band studs" id="numbers" data-part="numbers">
          <div className="container">
            <div className="row gx-lg-5">
              <div className="col-lg-5"><div className="stick"><Part id="numbers" t={t} /><h2>{t.numbers}</h2><p className="sub">{t.numbersNote}</p></div></div>
              <ol className="col-lg-7 nums">
                {numbers.map((n) => (
                  <li key={n.value} className="build"><div className={`brick b-${n.color} num`}>
                    <Build map={word(n.value, [{ purple: 'l', paper: 'p', ink: 's', sky: 'w' }[n.color]])} label={n.value} className="digits" />
                    <div><h3>{n.title[lang]}</h3>{n.desc && <p>{n.desc[lang]}</p>}{n.list && <ul>{n.list.map((x) => <li key={x.en}>{x[lang]}</li>)}</ul>}</div>
                  </div></li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="band" id="hire" data-part="hire">
          <div className="container">
            <Part id="hire" t={t} />
            <h2>{t.hire}</h2>
            <p className="sub">{t.hireNote}</p>
            <div className="row g-4 gy-5 build services">
              {services.map((s, i) => (
                <div className="col-md-4" key={s.title.en}><div className={`brick b-${s.color} service snap h-100`} style={{ '--d': `${i * 130}ms` }}>
                  <h3>{s.title[lang]}</h3><p>{s.desc[lang]}</p><p className="like">{t.like} {s.like}</p>
                </div></div>
              ))}
            </div>
            <h3 className="steps-h">{t.steps}</h3>
            <ol className="stairs build">
              {steps.map((s, i) => <li key={s.en} className={`brick b-${['sky', 'paper', 'purple', 'ink'][i]} snap`} style={{ '--n': i, '--d': `${i * 170}ms` }}><b>{i + 1}</b>{s[lang]}</li>)}
            </ol>
          </div>
        </section>

        <section className="sky contact" id="contact" data-part="contact">
          <div className="layer" data-par="0.15"><Build map={CLOUD.mid} className="cl k1c" /><Build map={CLOUD.big} className="cl k2c" /></div>
          <div className="container text-center">
            <Part id="contact" t={t} />
            <h2>{t.contact}</h2>
            <p className="sub">{t.contactBody}</p>
            <div className="d-flex flex-wrap justify-content-center gap-3 cta">
              {waUrl && <a className="btn btn-lg brick b-purple btn-wa" href={waUrl} target="_blank" rel="noreferrer"><Icon svg={whatsapp} />{t.whatsapp}</a>}
              <a className="btn btn-lg brick b-paper" href={`mailto:${email}`}>{t.mail}</a>
              <button type="button" className="btn btn-lg brick b-paper" onClick={copy}><span aria-live="polite">{copied ? t.copied : t.copy}</span></button>
            </div>
            <p className="reach">{email}{phone && <> <a href={`tel:+62${phone.slice(1)}`}>{phone.replace(/(\d{4})(\d{4})(\d+)/, '$1-$2-$3')}</a></>}</p>
          </div>
          <div className="sea" aria-hidden="true"><i className="w1" /><Build map={SCENE.boat} className="boat" /><i className="w2" /><i className="w3" /></div>
          <footer>
            <div className="container">
              <p>© {new Date().getFullYear()} {t.made}</p>
              <p>{t.time}: {time} WITA</p>
              <ul>{shownLinks.map((l) => <li key={l.label}><a href={l.url} target="_blank" rel="noreferrer"><Icon svg={ICONS[l.label]} />{l.label}</a></li>)}</ul>
            </div>
          </footer>
        </section>
      </main>
      {wipe && <Wipe {...wipe} />}
    </>
  )
}
