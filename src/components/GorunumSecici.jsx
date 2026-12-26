// Profil sayfasında: üç görünüm arasında geçiş
const GORUNUMLER = [
  { id: 'yol', sira: '1. Görünüm', ad: 'Mekke yolu', Resim: YolResmi },
  { id: 'vitray', sira: '2. Görünüm', ad: 'Vitray', Resim: VitrayResmi },
  { id: 'kadran', sira: '3. Görünüm', ad: 'Kadran', Resim: KadranResmi },
]

function YolResmi() {
  return (
    <svg viewBox="0 0 90 70" className="block w-full" aria-hidden="true">
      <path d="M0 0h90v70H0z" fill="#ee8a5a" />
      <path d="M0 30Q40 22 90 30V70H0z" fill="#e9a35f" />
      <path d="M0 50Q45 42 90 52V70H0z" fill="#7fae62" />
      <path d="M62 70C70 56 16 56 26 46S58 40 46 27" fill="none" stroke="#fff3dc" strokeWidth="6" />
      <path d="M38 13h15v14H38z" fill="#15131a" />
      <path d="M38 16.500h15v2.500H38z" fill="#e7b544" />
    </svg>
  )
}
function VitrayResmi() {
  const renk = ['#ffb020', '#19c2ae', '#4d8dff', '#f0508f', '#ffb020', '#19c2ae', '#4d8dff', '#f0508f']
  return (
    <svg viewBox="0 0 90 70" className="block w-full" aria-hidden="true">
      <path d="M0 0h90v70H0z" fill="#17152b" />
      {renk.map((r, i) => (
        <ellipse key={i} cx="45" cy="18" rx="7.500" ry="12" fill={r} stroke="#07070f" strokeWidth="2" transform={`rotate(${i * 45} 45 35)`} />
      ))}
      <circle cx="45" cy="35" r="8" fill="#fff0bd" stroke="#07070f" strokeWidth="2" />
    </svg>
  )
}
function KadranResmi() {
  return (
    <svg viewBox="0 0 90 70" className="block w-full" aria-hidden="true">
      <path d="M0 0h90v70H0z" fill="#111a33" />
      <path d="M27 48A22 22 0 1 1 63 48" fill="none" stroke="#5eead4" strokeWidth="4" strokeLinecap="round" />
      <circle cx="45" cy="13" r="5" fill="#fbbf24" />
      <path d="M36 35h18" stroke="#f1f5f9" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export default function GorunumSecici({ tasarim, onSec }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {GORUNUMLER.map(({ id, sira, ad, Resim }) => {
        const aktif = id === tasarim
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSec(id)}
            aria-pressed={aktif}
            aria-label={`${sira}: ${ad}`}
            className={`overflow-hidden rounded-2xl text-center transition active:scale-[0.97] ${aktif ? 'bg-slate-100 text-slate-900 ring-3 ring-slate-100' : 'bg-slate-700 text-slate-100'}`}
          >
            <Resim />
            <span className="block px-1 pt-1.5 text-sm font-bold leading-tight">{ad}</span>
            <span className="block px-1 pb-2 text-xs">{aktif ? 'Mevcut' : sira}</span>
          </button>
        )
      })}
    </div>
  )
}
