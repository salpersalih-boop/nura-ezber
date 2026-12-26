import { bulut } from './cizimler'

const Ham = ({ d, ...p }) => <g dangerouslySetInnerHTML={{ __html: d }} {...p} />
export { Ham }

const YILDIZ = Array.from({ length: 34 }, (_, i) => [(i * 97 + 20) % 390, 42 + ((i * 41) % 160), i % 4 ? 0.9 : 1.6])
// Damlalar iki kat çizilir; bir kat boyu kayınca başa sarar ve kesinti görünmez.
const DAMLA = Array.from({ length: 58 }, (_, i) => [(i * 67 + 11) % 400, (i * 113) % 640, 0.3 + (i % 4) * 0.1])
const TANE = Array.from({ length: 60 }, (_, i) => [(i * 71 + 9) % 390, (i * 97) % 640, 1.4 + (i % 4) * 0.7])

// Gökyüzü: renk, yıldız, güneş ya da ay, bulutlar. y genişliği: 0-boy
export function Gok({ g, hava, boy = 300 }) {
  const kapali = Boolean(g.bulut)
  const acikBulut = g.gunduz > 0.6 ? g.gok[2] : g.gok[1]
  return (
    <>
      <defs>
        <linearGradient id="y-gok" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={g.gok[0]} />
          <stop offset="0.6" stopColor={g.gok[1]} />
          <stop offset="1" stopColor={g.gok[2]} />
        </linearGradient>
      </defs>
      <rect width="390" height={boy} fill="url(#y-gok)" />
      {g.yildiz > 0 && (
        <g fill="#fff" opacity={g.yildiz * 0.75}>
          {YILDIZ.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} />
          ))}
        </g>
      )}
      {g.gunes && (
        <g fill="#ffe08a">
          <circle cx={g.gunes.x} cy={g.gunes.y} r="50" opacity="0.18" />
          <circle cx={g.gunes.x} cy={g.gunes.y} r="33" opacity="0.28" />
          <circle cx={g.gunes.x} cy={g.gunes.y} r="19" fill="#fff3b8" />
        </g>
      )}
      {g.ay && (
        <>
          <circle cx="318" cy="132" r="44" fill="#fff3cc" opacity="0.1" />
          <path d="M326 108a25 25 0 1 0 14 40 21 21 0 0 1-14-40z" fill="#fff3cc" />
        </>
      )}
      {kapali ? (
        <Ham className="y-bulut" d={bulut(66, 158, 1.2, g.bulut) + bulut(196, 138, 1.4, g.bulut) + bulut(328, 160, 1.2, g.bulut)} opacity="0.92" />
      ) : (
        g.gunduz > 0.25 && (
          <Ham
            className="y-bulut"
            d={bulut(78, 156, 0.8, hava === 'parcali' ? '#ffffff' : acikBulut) + bulut(hava === 'parcali' ? 210 : 300, 146, hava === 'parcali' ? 1.1 : 0.55, hava === 'parcali' ? '#ffffff' : acikBulut)}
            opacity="0.85"
          />
        )
      )}
    </>
  )
}

export function Yagis({ hava }) {
  if (hava === 'yagmur')
    return (
      <g className="y-yagmur" stroke="#eaf4fa" strokeWidth="1.5" strokeLinecap="round" pointerEvents="none" aria-hidden="true">
        {[0, -640].flatMap((kat) => DAMLA.map(([x, y, o], i) => <path key={`${kat}${i}`} d={`M${x - kat * 0.094} ${y + kat}l-4 15`} opacity={o} />))}
      </g>
    )
  if (hava === 'kar')
    return (
      <g className="y-kar" fill="#fff" pointerEvents="none" aria-hidden="true">
        {[0, -640].flatMap((kat) => TANE.map(([x, y, r], i) => <circle key={`${kat}${i}`} cx={x} cy={y + kat} r={r} opacity="0.9" />))}
      </g>
    )
  return null
}
