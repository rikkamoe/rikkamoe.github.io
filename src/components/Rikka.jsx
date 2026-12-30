import { useEffect, useRef } from 'react'

export default function Rikka({ className = '' }) {
  const eyes = useRef(), root = useRef()
  useEffect(() => {
    const look = (e) => {
      const r = root.current.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.5)
      const m = Math.hypot(dx, dy) || 1, k = Math.min(1, m / 260)
      eyes.current.style.transform = `translate(${(dx / m) * 11 * k}px, ${(dy / m) * 8 * k}px)`
    }
    addEventListener('pointermove', look, { passive: true })
    return () => removeEventListener('pointermove', look)
  }, [])
  return (
    <svg ref={root} className={`rikka ${className}`} viewBox="0 0 260 270" aria-hidden="true">
      <g className="n-p">
        {[62, 140].map((x) => (
          <g key={x}>
            <path className="n-lo" d={`M${x} 26v24a30 9 0 0 0 60 0V26z`} />
            <ellipse className="n-hi" cx={x + 30} cy="26" rx="30" ry="9" />
          </g>
        ))}
      </g>
      <g className="n-w">
        <path className="n-hi" d="M14 72l24-24h208l-24 24z" />
        <path className="n-lo" d="M222 72l24-24v126l-24 24z" />
        <rect className="n-f" x="14" y="72" width="208" height="126" />
      </g>
      <g className="n-p">
        {[62, 140].map((x) => (
          <g key={x}>
            <path className="n-f" d={`M${x} 30v26a30 9 0 0 0 60 0V30a30 9 0 0 1 -60 0z`} />
            <ellipse className="n-hi" cx={x + 30} cy="30" rx="30" ry="9" />
          </g>
        ))}
      </g>
      <rect x="34" y="90" width="168" height="88" rx="16" fill="#120b24" />
      <g ref={eyes} className="rikka-eyes">
        <g className="rikka-blink"><circle cx="88" cy="128" r="17" fill="#6fd0ff" /><circle cx="148" cy="128" r="17" fill="#6fd0ff" /><circle cx="94" cy="122" r="5" fill="#fff" /><circle cx="154" cy="122" r="5" fill="#fff" /></g>
        <path d="M104 155q14 11 28 0" fill="none" stroke="#6fd0ff" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g className="n-s">
        <path className="n-hi" d="M46 206l16-8h128l-16 8z" /><path className="n-lo" d="M174 206l16-8v38l-16 14z" />
        <rect className="n-f" x="46" y="198" width="128" height="52" />
        <circle className="n-lo" cx="110" cy="224" r="11" /><circle className="n-hi" cx="110" cy="221" r="11" />
      </g>
    </svg>
  )
}
