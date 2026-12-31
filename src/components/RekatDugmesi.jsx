import { rekatBolumleri, toplamRekat } from '../lib/rekatlar'

// Vakit sayfalarında: "10 rekat, nasıl kılınır?"
export default function RekatDugmesi({ listeId, cuma, onAc, className = '' }) {
  const b = rekatBolumleri(listeId, cuma)
  if (!b) return null
  return (
    <button type="button" onClick={onAc} className={`flex min-h-11 w-full items-center justify-between gap-3 py-1.5 text-left text-[15px] leading-tight transition active:scale-[0.98] ${className}`}>
      <span>
        <b>{toplamRekat(b)} rekat</b>
        {b.length > 1 && <span className="opacity-80">: {b.map((x) => `${x.rekatlar.length} ${x.ad.toLocaleLowerCase('tr')}`).join(', ')}</span>}
      </span>
      <span className="shrink-0 font-bold">Nasıl kılınır?</span>
    </button>
  )
}
