import photo from '../bayu.jpg'

const COLS = 6, ROWS = 7
const tiles = Array.from({ length: COLS * ROWS }, (_, i) => {
  const c = i % COLS, r = Math.floor(i / COLS)
  return { c, r, delay: 500 + (ROWS - 1 - r) * 130 + ((c * 5) % COLS) * 45 }
})

export default function Photo({ alt }) {
  return (
    <div className="photo-frame brick b-paper">
      <div className="photo">
        <div className="photo-tiles" aria-hidden="true">
          {tiles.map((t) => (
            <i
              key={`${t.c}-${t.r}`}
              style={{
                backgroundImage: `url(${photo})`,
                backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                backgroundPosition: `${(t.c / (COLS - 1)) * 100}% ${(t.r / (ROWS - 1)) * 100}%`,
                '--d': `${t.delay}ms`,
              }}
            />
          ))}
        </div>
        <img src={photo} alt={alt} width="840" height="1007" />
      </div>
    </div>
  )
}
