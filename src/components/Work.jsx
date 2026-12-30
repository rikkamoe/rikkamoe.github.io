import { useMemo, useRef, useState } from 'react'
import { Mosaic } from './bricks.jsx'
import { projects } from '../data.js'
import { clack } from '../lib.js'

export default function Work({ lang, t, head }) {
  const [cat, setCat] = useState('all')
  const [at, setAt] = useState(0)
  const list = useMemo(() => projects.filter((p) => cat === 'all' || p.cat === cat), [cat])
  const drag = useRef(null)
  const go = (n) => { clack(1 + n * 0.02); setAt((n + list.length) % list.length) }
  const p = list[at]
  const two = (n) => String(n).padStart(2, '0')

  const down = (e) => { drag.current = { x: e.clientX, y: e.clientY, used: false } }
  const move = (e) => {
    const d = drag.current
    if (!d || d.used || !e.buttons) return
    const dx = e.clientX - d.x, dy = e.pointerType === 'mouse' ? e.clientY - d.y : 0
    const m = Math.abs(dx) > Math.abs(dy) ? dx : dy
    if (Math.abs(m) > 46) { d.used = true; go(at + (m < 0 ? 1 : -1)) }
  }

  return (
    <section className="sky work" id="work" data-part="work">
      <div className="container">
        <div className="text-center">
          {head}
          <h2 className="brackets">{t.work}</h2>
          <p className="sub">{t.workNote}</p>
          <div className="filters" role="group" aria-label={t.work}>
            {Object.keys(t.cats).map((c) => (
              <button key={c} type="button" className={`btn brick ${cat === c ? 'b-purple' : 'b-paper'}`} aria-pressed={cat === c} onClick={() => { clack(); setCat(c); setAt(0) }}>{t.cats[c]}</button>
            ))}
          </div>
        </div>
        <div className="row align-items-center gx-lg-5" onKeyDown={(e) => { if (e.key === 'ArrowRight') go(at + 1); if (e.key === 'ArrowLeft') go(at - 1) }}>
          <div className="col-lg-5 order-2 order-lg-1 work-info">
            <p className="count"><b>{two(at + 1)}</b> / {two(list.length)}</p>
            <div aria-live="polite" key={`${cat}${at}`} className="work-text">
              <p className="mb-1 fw-semibold">{t.cats[p.cat]}</p>
              <h3>{p.name[lang]}</h3>
              <p>{p.desc[lang]}</p>
              <ul className="tags">{p.tags.map((g) => <li key={g.id ?? g}>{g[lang] ?? g}</li>)}</ul>
            </div>
            <div className="d-flex flex-wrap gap-3 align-items-center">
              <button type="button" className="btn brick b-paper arrow" aria-label={t.prev} onClick={() => go(at - 1)}><Arrow flip /></button>
              <button type="button" className="btn brick b-paper arrow" aria-label={t.next} onClick={() => go(at + 1)}><Arrow /></button>
              {p.url && <a className="btn brick b-purple" href={p.url} target="_blank" rel="noreferrer">{t.visit}</a>}
            </div>
            <p className="hint">{t.drag}</p>
          </div>
          <div className="col-lg-7 order-1 order-lg-2">
            <div className="fan" onPointerDown={down} onPointerMove={move} onPointerUp={() => { setTimeout(() => { drag.current = null }) }}>
              {list.map((q, i) => {
                let d = i - at
                if (d > list.length / 2) d -= list.length
                if (d < -list.length / 2) d += list.length
                const far = Math.abs(d) > 2
                return (
                  <button
                    key={q.name.en} type="button" tabIndex={d ? -1 : 0} aria-label={q.name[lang]} aria-hidden={far || undefined}
                    className="card3 brick b-paper" style={{ '--o': d, '--a': Math.abs(d), zIndex: 20 - Math.abs(d), opacity: far ? 0 : 1 - Math.abs(d) * 0.12, visibility: far ? 'hidden' : 'visible' }}
                    onClick={() => { if (!drag.current?.used && d) go(i) }}
                  >
                    {q.photo ? <img src={q.photo} alt="" draggable="false" loading="lazy" /> : <Mosaic name={q.art} />}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export const Arrow = ({ flip }) => <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={flip && { transform: 'scaleX(-1)' }}><path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3.4" /></svg>
