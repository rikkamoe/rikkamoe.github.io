import { useEffect, useRef, useState } from "react";

const FONT = {
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  1: ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  0: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  3: ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
};
const TONES = ["sky", "purple", "ink", "sky"];
const CYCLE = ["sky", "purple", "ink", "paper"];
const U = 30,
  H = 27,
  D = 11;

function makeBricks(word, tones) {
  const out = [];
  for (let r = 6; r >= 0; r--) {
    [...word].forEach((ch, li) => {
      const rows = FONT[ch];
      let c = 0;
      while (c < 5) {
        if (rows[r][c] === "0") {
          c++;
          continue;
        }
        let run = 0;
        while (c + run < 5 && rows[r][c + run] === "1") run++;
        const first = run <= 2 ? run : r % 2 ? 2 : run - 2 || 1;
        const sizes = run <= 2 ? [run] : [first, run - first];
        for (const w of sizes) {
          out.push({
            x: (li * 6 + c) * U,
            y: r * H,
            w,
            tone: tones[li % tones.length],
          });
          c += w;
        }
      }
    });
  }
  return out;
}
const BRICKS = makeBricks("BAYU", TONES);
const viewBox = (n) => `-2 -24 ${(n * 6 - 1) * U + D + 4} ${7 * H + 26}`;

function Brick({ b, i, scatter }) {
  const [tone, setTone] = useState(b.tone);
  const W = b.w * U;
  const style = scatter
    ? {
        transform: `translate(${(Math.random() - 0.5) * 700}px, ${260 + Math.random() * 300}px) rotate(${(Math.random() - 0.5) * 540}deg)`,
        opacity: 0,
      }
    : { "--d": `${i * 22}ms` };
  return (
    <g
      className={`nb nb-${tone} ${scatter ? "nb-scatter" : "nb-drop"}`}
      style={style}
      onClick={() => setTone(CYCLE[(CYCLE.indexOf(tone) + 1) % CYCLE.length])}
    >
      <path
        className="nb-top"
        d={`M${b.x} ${b.y}l${D} ${-D}h${W}l${-D} ${D}z`}
      />
      <path
        className="nb-side"
        d={`M${b.x + W} ${b.y}l${D} ${-D}v${H}l${-D} ${D}z`}
      />
      {Array.from({ length: b.w }, (_, k) => {
        const cx = b.x + k * U + U / 2 + D / 2;
        const cy = b.y - D / 2;
        return (
          <g key={k}>
            <path
              className="nb-studside"
              d={`M${cx - 8.5} ${cy - 6}v6a8.5 3.2 0 0 0 17 0v-6z`}
            />
            <ellipse
              className="nb-stud"
              cx={cx}
              cy={cy - 6}
              rx="8.5"
              ry="3.2"
            />
          </g>
        );
      })}
      <rect className="nb-front" x={b.x} y={b.y} width={W} height={H} />
      <path className="nb-shine" d={`M${b.x + 2} ${b.y + 2.5}h${W - 4}`} />
    </g>
  );
}

export default function BrickName({ label }) {
  const [run, setRun] = useState(0);
  const [scatter, setScatter] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const rebuild = () => {
    if (scatter) return;
    setScatter(true);
    timer.current = setTimeout(() => {
      setScatter(false);
      setRun((n) => n + 1);
    }, 750);
  };

  return (
    <div className="brickname">
      <svg viewBox={viewBox(4)} aria-hidden="true">
        {BRICKS.map((b, i) => (
          <Brick key={`${run}-${i}`} b={b} i={i} scatter={scatter} />
        ))}
      </svg>
      <button type="button" className="btn btn-sm rebuild" onClick={rebuild}>
        {label}
      </button>
    </div>
  );
}

const NUMBERS = {};
export function BrickNumber({ value }) {
  const bricks = (NUMBERS[value] ??= makeBricks(value, ["sky"]));
  return (
    <svg
      className="bricknumber"
      viewBox={viewBox(value.length)}
      role="img"
      aria-label={value}
    >
      {bricks.map((b, i) => (
        <Brick key={i} b={b} i={i} />
      ))}
    </svg>
  );
}
