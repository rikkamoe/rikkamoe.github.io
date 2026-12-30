import { memo } from 'react'
export const U = 30, H = 27, D = 11

export function toBricks(map, max = 4) {
  const out = []
  for (let r = map.length - 1; r >= 0; r--) {
    let c = 0
    while (c < map[r].length) {
      const t = map[r][c]
      if (t === '.') { c++; continue }
      let run = 1
      while (map[r][c + run] === t) run++
      let first = r % 2 && run > 2 ? 2 : max
      while (run > 0) {
        const w = Math.min(first, run)
        out.push({ x: c * U, y: r * H, w, t })
        c += w; run -= w; first = max
      }
    }
  }
  return out
}

export function BrickShape({ x, y, w }) {
  const W = w * U
  return (
    <>
      <path className="n-hi" d={`M${x} ${y}l${D} ${-D}h${W}l${-D} ${D}z`} />
      <path className="n-lo" d={`M${x + W} ${y}l${D} ${-D}v${H}l${-D} ${D}z`} />
      {Array.from({ length: w }, (_, k) => {
        const cx = x + k * U + U / 2 + D / 2, cy = y - D / 2
        return (
          <g key={k}>
            <path className="n-lo" d={`M${cx - 8.5} ${cy - 6}v6a8.5 3.2 0 0 0 17 0v-6z`} />
            <ellipse className="n-hi" cx={cx} cy={cy - 6} rx="8.5" ry="3.2" />
          </g>
        )
      })}
      <rect className="n-f" x={x} y={y} width={W} height={H} />
      <path className="n-shine" d={`M${x + 2} ${y + 2.5}h${W - 4}`} />
    </>
  )
}

export const viewBox = (map) => {
  const cols = Math.max(...map.map((r) => r.length))
  return `-2 -24 ${cols * U + D + 4} ${map.length * H + 26}`
}

export const Build = memo(function Build({ map, className = '', label, children }) {
  return (
    <svg className={`bld ${className}`} viewBox={viewBox(map)} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      {toBricks(map).map((b, i) => <g key={i} className={`n-${b.t}`} style={{ '--i': i }}><BrickShape {...b} /></g>)}
      {children}
    </svg>
  )
})

const FONT = {
  B: ['1111.', '1...1', '1...1', '1111.', '1...1', '1...1', '1111.'],
  A: ['.111.', '1...1', '1...1', '11111', '1...1', '1...1', '1...1'],
  Y: ['1...1', '1...1', '.1.1.', '..1..', '..1..', '..1..', '..1..'],
  U: ['1...1', '1...1', '1...1', '1...1', '1...1', '1...1', '.111.'],
  0: ['.111.', '1...1', '1...1', '1...1', '1...1', '1...1', '.111.'],
  1: ['..1..', '.11..', '..1..', '..1..', '..1..', '..1..', '.111.'],
  2: ['.111.', '1...1', '....1', '..11.', '.1...', '1....', '11111'],
  3: ['1111.', '....1', '....1', '.111.', '....1', '....1', '1111.'],
  4: ['1..1.', '1..1.', '1..1.', '11111', '...1.', '...1.', '...1.'],
  5: ['11111', '1....', '1111.', '....1', '....1', '....1', '1111.'],
  6: ['.111.', '1....', '1....', '1111.', '1...1', '1...1', '.111.'],
  7: ['11111', '....1', '...1.', '..1..', '..1..', '..1..', '..1..'],
  8: ['.111.', '1...1', '1...1', '.111.', '1...1', '1...1', '.111.'],
  9: ['.111.', '1...1', '1...1', '.1111', '....1', '....1', '.111.'],
  '+': ['.....', '..1..', '..1..', '11111', '..1..', '..1..', '.....'],
}
export const word = (s, tones) =>
  Array.from({ length: 7 }, (_, r) => [...s].map((ch, i) => FONT[ch][r].replaceAll('1', tones[i % tones.length])).join('.'))

export const CLOUD = {
  tall: ['.....cccc.....', '...cccccccc...', '..cccccccccc..', '.cccccccccccc.', 'cccccccccccccc', 'cccccccccccccc', 'cccccccccccccc'],
  big: ['....cccc.......', '..ccccccc..cc..', '.cccccccccccccc', 'ccccccccccccccc'],
  mid: ['...ccc....', '.cccccccc.', 'cccccccccc'],
  small: ['..ccc.', 'cccccc'],
}
export const SCENE = {
  school: ['.....p.....', '....ppp....', '..ppppppp..', 'wwwwwwwwwww', 'wsswwkwwssw', 'wsswwkwwssw'],
  computer: ['kkkkkkkkk', 'ksssssssk', 'kswwwsssk', 'ksssssssk', 'kkkkkkkkk', '...kkk...', '..kkkkk..'],
  browser: ['ppppppppp', 'pwpwppppp', 'wwwwwwwww', 'wsswkkkkw', 'wsswwwwww', 'wsswkkkww', 'wwwwwwwww'],
  atm: ['.ssssss.', 'sswwwwss', 'sskkkkss', 'sskkkkss', 'ssssssss', 'sswkkwss', 'ssssssss'],
  robot: ['.p....p.', 'ssssssss', 'swwsswws', 'swkssw' + 'ks', 'ssssssss', 'sskkkkss', 'ssssssss', '..pppp..'],
  rocket: ['...p...', '..www..', '..wsw..', '..www..', '.pwwwp.', 'ppwwwpp', 'p.kkk.p'],
  house: ['....pp....', '...pppp...', '..pppppp..', '.pppppppp.', '..wwwwww..', '..wsswkw..', '..wsswkw..'],
  boat: ['....w......', '....ww.....', '....www....', '....wwww...', '....k......', 'ppppppppppp', '.ppppppppp.'],
  van: ['pppppp..', 'ppppplw.', 'pppppppp', 'kkkkkkkk'],
  plane: ['p........', 'pp..ll...', 'wwwwwwwww', '...ppp...'],
}

// Mosaik 16 x 10 untuk kartu proyek
export const ART = {
  gov: ['sssssssppsssssss', 'ssssssppppssssss', 'sssssppppppsssss', 'ssswwwwwwwwwwsss', 'ssswkwwkkwwkwsss', 'ssswkwwkkwwkwsss', 'ssswkwwkkwwkwsss', 'sswwwwwwwwwwwwss', 'swwwwwwwwwwwwwws', 'dddddddddddddddd'],
  palm: ['llllllllllllwwll', 'llppllppllllwwll', 'lppppppppplllll', 'pplpkkplppllllll', 'plllkkllplllllll', 'lllllkklllllllll', 'lllllkklllllllll', 'ddddwkkwwwdddddd', 'dddwwwwwwwwddddd', 'dddddddddddddddd'],
  bank: ['vvvvvvvvvvvvvvvv', 'vvvvvvvwwvvvvvvv', 'vvvvvwwwwwwvvvvv', 'vvvwwwwkkwwwwvvv', 'vvwwwwwwwwwwwwvv', 'vvvwwvwwwwvwwvvv', 'vvvwwvwwwwvwwvvv', 'vvvwwvwwwwvwwvvv', 'vvwwwwwwwwwwwwvv', 'pppppppppppppppp'],
  hills: ['llllllllllllllll', 'llllllllllwwllll', 'lllllvlllwwwwlll', 'llllvvvlllllllll', 'lllvvvvvllllplll', 'llvvvvvvvllppplll', 'lvvvvvvvvvpppppl', 'vvvvwwwwwwwppppp', 'ddddwkwkwkwddddd', 'dddddddddddddddd'],
  plane: ['ssssssssssssssss', 'spssssssswwsssss', 'sppssssswwwwssss', 'spppssssssssssss', 'swwwwwwwwwwwwwss', 'swlwlwlwlwlwwkws', 'ssswwwppwwwwwwss', 'ssssssppppssssss', 'ssssssspppppssss', 'ssssssssssssssss'],
  news: ['pppppppppppppppp', 'ppwwwwwwwwwwwwpp', 'ppwkkkkkkkkkkwpp', 'ppwwwwwwwwwwwwpp', 'ppwsssswkkkkkwpp', 'ppwsssswwwwwwwpp', 'ppwsssswkkkkwwpp', 'ppwwwwwwwwwwwwpp', 'ppwkkkkkkkkwwwpp', 'pppppppppppppppp'],
  cart: ['llllllllllllllll', 'lkklllllllllllll', 'llkllllsslsslll', 'llkpppppppppplll', 'lllkpvpvpvpvplll', 'lllkpvpvpvpvplll', 'lllkppppppppplll', 'llllkkkkkkkkklll', 'lllllkklllkkllll', 'llllllllllllllll'],
  cap: ['ssssssssssssssss', 'sssssssskksssssss', 'sssskkkkkkkksss', 'sskkkkkkkkkkkkss', 'sssskkkkkkkkwsss', 'sssskkkkkkkkwsss', 'sssspppppppswwss', 'sssssssssssswwss', 'swwwwwwwswwwwwws', 'dddddddddddddddd'],
  chart: ['kkkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkwkk', 'kkkkkkkkkkkkppkk', 'kkkkkkkkkkkkppkk', 'kkkkkkkksskkppkk', 'kkkkkkkksskkppkk', 'kkkkvvkksskkppkk', 'kkkkvvkksskkppkk', 'kkkkvvkksskkppkk', 'kwwwwwwwwwwwwwwk'],
  pin: ['llllllllllllllll', 'lllllppppplllll', 'llllpppppppllll', 'llllppwwwppllll', 'llllppwwwppllll', 'lllllppppplllll', 'llwwwwpppwwwsswl', 'lwsswwwpwwwwssww', 'lwsswwwwwwwwwwww', 'llllllllllllllll'],
  temple: ['llllllllpplllll', 'lllllllppppllll', 'llllllllkklllll', 'llllllppppppllll', 'llllllllkklllll', 'lllllppppppppll', 'lllllkwwkkwwklll', 'llkkkkkkkkkkkkll', 'ddkkkkddddkkkkdd', 'dddwwdddddddwwdd'],
}

export const Mosaic = memo(function Mosaic({ name }) {
  const cells = {}
  ART[name].forEach((row, y) => {
    for (let x = 0; x < 16; x++) (cells[row[x] ?? row.at(-1)] ??= []).push([x, y])
  })
  return (
    <svg className="mosaic" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Object.entries(cells).map(([t, list]) => (
        <g key={t} className={`n-${t}`}>
          <path className="n-f" d={list.map(([x, y]) => `M${x * 10} ${y * 10}h10v10h-10z`).join('')} />
          <path className="n-lo" d={list.map(([x, y]) => `M${x * 10} ${y * 10 + 9.4}h10v.6h-10zM${x * 10 + 9.4} ${y * 10}h.6v10h-.6zM${x * 10 + 2} ${y * 10 + 5.7}a3 3 0 0 0 6 0z`).join('')} />
          <path className="n-hi" d={list.map(([x, y]) => `M${x * 10 + 2} ${y * 10 + 4.8}a3 3 0 0 1 6 0a3 3 0 0 1 -6 0`).join('')} />
        </g>
      ))}
    </svg>
  )
})
