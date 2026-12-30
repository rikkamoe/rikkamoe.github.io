function Row({ x, y, n, c }) {
  return (
    <g className={`sc-${c}`}>
      {Array.from({ length: n }, (_, k) => (
        <rect
          key={k}
          className="sc-stud"
          x={x + k * 16 + 3}
          y={y - 4}
          width="10"
          height="5"
          rx="1"
        />
      ))}
      <rect className="sc-body" x={x} y={y} width={n * 16} height="14" />
      <rect className="sc-shade" x={x} y={y + 11} width={n * 16} height="3" />
    </g>
  );
}

export function Cloud({ className }) {
  return (
    <svg
      className={`cloud ${className}`}
      viewBox="0 0 128 52"
      aria-hidden="true"
    >
      <Row x={0} y={34} n={8} c="cloud" />
      <Row x={16} y={20} n={5} c="cloud" />
      <Row x={32} y={6} n={3} c="cloud" />
    </svg>
  );
}

export function Van() {
  return (
    <svg className="van" viewBox="0 0 116 66" aria-hidden="true">
      <Row x={2} y={6} n={5} c="purple" />
      <Row x={2} y={20} n={5} c="sky" />
      <rect className="van-window" x="82" y="20" width="16" height="14" />
      <Row x={2} y={34} n={7} c="purple" />
      <Row x={2} y={46} n={7} c="ink" />
      {[26, 90].map((cx) => (
        <g key={cx} className="wheel">
          <circle cx={cx} cy="55" r="10" className="tyre" />
          <path
            className="hub"
            d={`M${cx - 5} 53.5h10v3h-10zM${cx - 1.5} 50h3v10h-3z`}
          />
        </g>
      ))}
    </svg>
  );
}
