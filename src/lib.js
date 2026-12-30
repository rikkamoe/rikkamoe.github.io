import { playMusic } from './music.js'
import { useEffect, useRef } from 'react'

export const save = (k, v) => { try { localStorage.setItem(k, v) } catch { /* penyimpanan diblokir */ } }
export const load = (k) => { try { return localStorage.getItem(k) } catch { return null } }
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n))

export function useScroll(fn) {
  const ref = useRef(fn)
  ref.current = fn
  useEffect(() => {
    let id = 0
    const run = () => { id = 0; ref.current() }
    const ask = () => { id ||= requestAnimationFrame(run) }
    ask()
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', ask)
    const ro = new ResizeObserver(ask)
    ro.observe(document.body)
    return () => { cancelAnimationFrame(id); ro.disconnect(); removeEventListener('scroll', ask); removeEventListener('resize', ask) }
  }, [])
}

let ctx, on = false, stopMusic
export async function setSound(v) {
  if (!v) { on = false; stopMusic?.(); stopMusic = null; return true }
  if (!ctx) {
    ctx = new AudioContext()
    document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend(); else if (on) ctx.resume() })
  }
  await ctx.resume()
  if (ctx.state !== 'running') return false
  on = true
  stopMusic ||= playMusic(ctx)
  return true
}
export function clack(pitch = 1) {
  if (!on) return
  const n = Math.floor(ctx.sampleRate * 0.05)
  const buf = ctx.createBuffer(1, n, ctx.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (n * 0.14))
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain()
  src.buffer = buf; f.type = 'bandpass'; f.frequency.value = 1900 * pitch; f.Q.value = 1.4; g.gain.value = 0.7
  src.connect(f).connect(g).connect(ctx.destination)
  src.start()
}
