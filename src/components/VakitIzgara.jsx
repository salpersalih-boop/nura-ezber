import Ikon from './Ikon'
import { SAAT, listeAdi, say } from '../lib/ilerleme'

// Altı vakit; dokununca o vaktin duaları açılır
export default function VakitIzgara({ namazlar, detay, bilinenMi, o, onAc, stil }) {
  return (
    <div className="grid grid-cols-3 gap-1.5 max-[359px]:grid-cols-2">
      {namazlar.map((n) => {
        const s = say(n, detay, bilinenMi)
        const aktif = o.bugun && n.id === o.siradaki.id
        const cuma = o.cuma && n.id === 'ogle'
        return (
          <button
            key={n.id}
            type="button"
            onClick={() => onAc(n.id)}
            className={`min-w-0 px-2 py-1.5 text-left leading-tight transition active:scale-[0.97] ${stil.kutu} ${aktif ? stil.aktif : stil.pasif}`}
          >
            <span className="flex items-center justify-between gap-1">
              <span className="flex min-w-0 items-center gap-1 text-[15px] font-bold">
                {cuma && <Ikon ad="cuma" className="h-3.5 w-3.5 shrink-0" />}
                {listeAdi(n, o.cuma)}
              </span>
              <span className="text-[13px] tabular-nums">{SAAT[n.id] ? (o.bugun?.[SAAT[n.id]] ?? '--:--') : ''}</span>
            </span>
            <span className="block text-xs tabular-nums opacity-85">{s.bilinen === s.toplam ? 'Tamam' : `${s.toplam - s.bilinen} dua kaldı`}</span>
          </button>
        )
      })}
    </div>
  )
}
