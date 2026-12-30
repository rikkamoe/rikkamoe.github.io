import { useEffect, useRef, useState } from 'react'
import { Build, SCENE } from './bricks.jsx'
import { calm, clamp } from '../lib.js'

const XS = [0.9, 0.62, 0.95, 0.5, 0.04, 0.4, 0.96, 0.55, 0.05, 0.5, 0.95, 0.5]
const STEP = 620

export default function Flight() {
  const box = useRef(), clip = useRef(), plane = useRef()
  const [size, setSize] = useState({ w: 0, h: 0, d: '' })
  const pts = useRef([])

  useEffect(() => {
    const parent = box.current.parentElement
    const measure = () => {
      const w = parent.clientWidth, h = parent.offsetHeight
      const p = []
      for (let i = 0, y = 380; y < h - 120; i++, y += STEP) p.push([XS[i % XS.length] * w, y])
      p.push([w * 0.62, h - 150])
      const d = p.reduce((s, [x, y], i) => {
        if (!i) return `M${x} ${y}`
        const [px, py] = p[i - 1], m = (y - py) / 2
        return `${s}C${px} ${py + m} ${x} ${y - m} ${x} ${y}`
      }, '')
      pts.current = p
      setSize({ w, h, d })
    }
    const ro = new ResizeObserver(measure)
    ro.observe(parent)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (calm()) return
    let id, cur = null, last = 0
    const at = (y) => {
      const p = pts.current
      if (p.length < 2) return 0
      let i = 1
      while (i < p.length - 1 && p[i][1] < y) i++
      const [x0, y0] = p[i - 1], [x1, y1] = p[i], g = clamp((y - y0) / (y1 - y0))
      let a = 0, b = 1
      for (let k = 0; k < 14; k++) { const t = (a + b) / 2; if (1.5 * t * (1 - t) + t * t * t < g) a = t; else b = t }
      const t = (a + b) / 2
      return x0 + (x1 - x0) * t * t * (3 - 2 * t)
    }
    const loop = () => {
      id = requestAnimationFrame(loop)
      const p = pts.current
      if (!p.length || !plane.current) return
      const top = box.current.parentElement.getBoundingClientRect().top
      const goal = clamp(innerHeight * 0.56 - top, p[0][1], p.at(-1)[1])
      cur = cur === null ? goal : cur + (goal - cur) * 0.12
      if (Math.abs(cur - last) < 0.05) return
      const x = at(cur), dx = at(cur + 6) - at(cur - 6)
      const dir = (dx * (cur >= last ? 1 : -1)) < 0 ? -1 : 1
      last = cur
      plane.current.style.transform = `translate(${x - 48}px, ${cur - 30}px) scaleX(${dir}) rotate(${clamp(26 - Math.abs(dx) * 2, 4, 26)}deg)`
      clip.current.setAttribute('height', Math.max(0, cur - 26))
    }
    loop()
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <div className="flight" ref={box} aria-hidden="true">
      <svg width={size.w} height={size.h}>
        <clipPath id="trail"><rect ref={clip} width={size.w} height="0" /></clipPath>
        <path d={size.d} clipPath="url(#trail)" className="trail" />
      </svg>
      <div className="plane" ref={plane}><Build map={SCENE.plane} /><i /></div>
    </div>
  )
}
