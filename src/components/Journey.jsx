import { useRef, useState } from 'react'
import { Build, CLOUD, SCENE } from './bricks.jsx'
import { stops } from '../data.js'
import { calm, clamp, useScroll } from '../lib.js'

export default function Journey({ lang, t, head }) {
  const root = useRef(), track = useRef(), far = useRef(), road = useRef(), van = useRef()
  const [now, setNow] = useState(-1)

  const metrics = () => {
    const travel = track.current.scrollWidth - innerWidth
    return { travel, start: root.current.offsetTop, run: root.current.offsetHeight - innerHeight }
  }
  useScroll(() => {
    if (calm() || !root.current) return
    const travel = Math.max(0, track.current.scrollWidth - innerWidth)
    root.current.style.height = `${travel + innerHeight}px`
    const p = clamp(-root.current.getBoundingClientRect().top / (travel || 1))
    const x = p * travel
    track.current.style.transform = `translate3d(${-x}px,0,0)`
    far.current.style.transform = `translate3d(${-x * 0.35}px,0,0)`
    road.current.style.setProperty('--x', `${-x}px`)
    van.current.style.setProperty('--turn', `${x * 1.4}deg`)
    const mid = x + innerWidth * 0.5
    let n = -1
    track.current.querySelectorAll('.stop').forEach((el, i) => { if (el.offsetLeft < mid) n = i })
    setNow(n)
  })
  const jump = (i) => {
    const el = track.current.querySelectorAll('.stop')[i]
    if (calm()) return el.scrollIntoView({ inline: 'center', block: 'nearest' })
    const { travel, start } = metrics()
    scrollTo({ top: start + clamp(el.offsetLeft + el.offsetWidth / 2 - innerWidth / 2, 0, travel), behavior: 'smooth' })
  }

  return (
    <section className="sky journey" id="journey" data-part="journey" ref={root}>
      <div className="stage">
        <div className="far" ref={far} aria-hidden="true">
          {[4, 34, 62, 96, 128, 160, 196].map((l, i) => <Build key={l} map={i % 2 ? CLOUD.mid : CLOUD.small} className="farcloud" />)}
        </div>
        <div className="track" ref={track}>
          <div className="opening">{head}<h2>{t.journey}</h2><p className="sub">{t.journeyNote}</p></div>
          <ol className="stops">
            {stops.map((s, i) => (
              <li key={s.title.en} className={`stop ${now >= i ? 'on' : ''}`}>
                <div className={`brick b-${s.color} sign`}>
                  <p className="when">{s.period[lang]}</p>
                  <h3>{s.title[lang]}</h3>
                  <p className="fw-semibold mb-2">{s.place[lang]}</p>
                  <p className="mb-0">{s.desc[lang]}</p>
                </div>
                {s.photo
                  ? <div className="brick b-paper stop-photo"><img src={s.photo} alt={s.alt[lang]} loading="lazy" /></div>
                  : <Build map={SCENE[s.art]} className="scene" />}
              </li>
            ))}
          </ol>
        </div>
        <div className="van" ref={van} aria-hidden="true">
          <Build map={SCENE.van}>
            {[52, 192].map((cx) => (
              <g key={cx} className="wheel" style={{ transformOrigin: `${cx}px 110px` }}>
                <circle cx={cx} cy="110" r="21" fill="#0c0815" stroke="#5d5670" strokeWidth="3" /><path d={`M${cx - 11} 107h22v6h-22zM${cx - 3} 99h6v22h-6z`} fill="#fff" />
              </g>
            ))}
          </Build>
        </div>
        <div className="road" ref={road}>
          <div className="years" role="group" aria-label={t.stops}>
            {stops.map((s, i) => <button key={i} type="button" className={now === i ? 'on' : ''} aria-label={`${s.year}, ${s.title[lang]}`} onClick={() => jump(i)}>{i && stops[i - 1].year === s.year ? '' : s.year}</button>)}
          </div>
        </div>
      </div>
    </section>
  )
}
