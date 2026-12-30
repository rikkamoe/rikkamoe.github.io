import { useEffect, useRef, useState } from 'react'
import { BrickShape, toBricks, viewBox, word } from './bricks.jsx'
import { clack } from '../lib.js'

const MAP = word('BAYU', ['w', 'w', 'w', 'w'])
const BRICKS = toBricks(MAP, 3)
const CYCLE = ['w', 'p', 'k', 'l']

function One({ b, i, scatter }) {
  const [t, setT] = useState(b.t)
  const style = scatter
    ? { transform: `translate(${(Math.random() - 0.5) * 700}px, ${200 + Math.random() * 300}px) rotate(${(Math.random() - 0.5) * 540}deg)`, opacity: 0 }
    : { '--d': `${i * 22}ms` }
  const paint = () => { clack(1 + Math.random() * 0.5); setT(CYCLE[(CYCLE.indexOf(t) + 1) % CYCLE.length]) }
  return <g className={`nb n-${t} ${scatter ? 'nb-out' : 'nb-in'}`} style={style} onClick={paint}><BrickShape {...b} /></g>
}

export default function BrickName({ label }) {
  const [run, setRun] = useState(0)
  const [scatter, setScatter] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const rebuild = () => {
    if (scatter) return
    clack(0.7); setScatter(true)
    timer.current = setTimeout(() => { setScatter(false); setRun((n) => n + 1); clack(1.3) }, 750)
  }
  return (
    <>
      <svg className="bigname build" viewBox={viewBox(MAP)} aria-hidden="true">
        {BRICKS.map((b, i) => <One key={`${run}-${i}`} b={b} i={i} scatter={scatter} />)}
      </svg>
      <button type="button" className="btn btn-sm rebuild" onClick={rebuild}>{label}</button>
    </>
  )
}
