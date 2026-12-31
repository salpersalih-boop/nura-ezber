import { useState } from 'react'
import { ABDEST, BOZANLAR, NAMAZ } from '../../lib/rehber'
import { kisaAd } from '../../lib/ilerleme'
import { temaAl } from '../../tema'
import Cizim from './Cizim'

// Duaya gidip dönünce aynı adımda kalsın
const son = { bolum: 'abdest', abdest: 0, namaz: 0, kim: 'e' }

const Secim = ({ secenekler, deger, onSec }) => (
  <div className="flex gap-1 rounded-2xl bg-slate-800 p-1">
    {secenekler.map(([id, ad]) => (
      <button key={id} type="button" aria-pressed={deger === id} onClick={() => onSec(id)} className={`min-h-11 flex-1 rounded-xl px-2 font-bold transition ${deger === id ? 'bg-slate-100 text-slate-900' : 'text-slate-100'}`}>
        {ad}
      </button>
    ))}
  </div>
)

export default function Rehber({ ilkBolum, detay, onDuaAc, onGeri, temaId }) {
  const [d, setD] = useState(() => ({ ...son, bolum: ilkBolum ?? son.bolum }))
  const degis = (yeni) =>
    setD((e) => {
      const s = { ...e, ...yeni }
      Object.assign(son, s)
      return s
    })
  const t = temaAl(temaId)
  const adimlar = d.bolum === 'abdest' ? ABDEST : NAMAZ
  const no = d[d.bolum]
  const a = adimlar[no]
  const yazi = typeof a.yazi === 'string' ? a.yazi : a.yazi[d.kim]
  const git = (n) => {
    degis({ [d.bolum]: n })
    window.scrollTo({ top: 0 })
  }
  const sonuncu = no === adimlar.length - 1
  const dugme = 'min-h-14 rounded-2xl px-4 text-lg font-bold transition active:scale-[0.98]'

  const ileri = () => {
    if (!sonuncu) return git(no + 1)
    if (d.bolum === 'abdest') {
      degis({ abdest: 0, bolum: 'namaz', namaz: 0 })
      return window.scrollTo({ top: 0 })
    }
    degis({ namaz: 0 })
    onGeri()
  }

  return (
    <div className="pb-28">
      <div className="mb-3 flex items-center gap-1">
        <button type="button" onClick={onGeri} aria-label="Geri" className="-ml-3 flex h-11 w-11 shrink-0 items-center justify-center">
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5l-5 5 5 5" />
          </svg>
        </button>
        <h1 className="flex-1 text-2xl font-bold leading-tight">Nasıl yapılır?</h1>
        <p className="text-lg font-bold tabular-nums">{no + 1}/{adimlar.length}</p>
      </div>

      <Secim secenekler={[['abdest', 'Abdest'], ['namaz', 'Namaz']]} deger={d.bolum} onSec={(bolum) => degis({ bolum })} />

      <div className="mt-3">
        <Cizim ad={a.cizim} kadin={d.kim === 'k'} etiket={a.ad} />
      </div>
      <div className="mt-3 flex gap-1" aria-hidden="true">
        {adimlar.map((_, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= no ? 'bg-slate-100' : 'bg-slate-700'}`} />
        ))}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h2 className="text-2xl font-bold leading-tight">{a.ad}</h2>
        {a.kez && <p className="shrink-0 text-lg font-bold">{a.kez}</p>}
      </div>
      <p className="mt-1.5 text-lg leading-snug text-slate-200">{yazi}</p>
      {(a.farz || a.bak) && (
        <p className="mt-2 text-[15px] font-semibold leading-snug">
          {a.farz && 'Bu adım farzdır. '}
          {a.bak && `Gözün ${a.bak} baksın.`}
        </p>
      )}

      {a.oku && (
        <div className="mt-4">
          <p className="mb-1.5 text-[15px] font-semibold text-slate-400">Burada okunur</p>
          <div className="flex flex-wrap gap-1.5">
            {a.oku.map((id) => (
              <button key={id} type="button" onClick={() => onDuaAc(id)} className="min-h-11 rounded-xl bg-slate-800 px-3.5 text-left font-semibold leading-tight transition active:scale-95">
                {kisaAd(id, detay)}
              </button>
            ))}
          </div>
        </div>
      )}

      {d.bolum === 'namaz' ? (
        <div className="mt-6">
          <Secim secenekler={[['e', 'Erkek'], ['k', 'Kadın']]} deger={d.kim} onSec={(kim) => degis({ kim })} />
        </div>
      ) : (
        <section className="mt-7 rounded-3xl bg-slate-800 p-4">
          <h2 className="text-lg font-bold">Abdesti ne bozar?</h2>
          <ul className="mt-1 list-disc space-y-1 pl-5 leading-snug">
            {BOZANLAR.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      )}
      <p className="mt-4 text-sm leading-snug text-slate-400">Anlatım Hanefî mezhebine göredir, Şâfiî mezhebinde bazı yerler farklıdır.</p>

      <div className="alt-cubuk fixed inset-x-0 bottom-0 z-10 px-5 pb-5 pt-10">
        <div className="mx-auto flex max-w-xl gap-2">
          {no > 0 && (
            <button type="button" onClick={() => git(no - 1)} className={`${dugme} bg-slate-700`}>Önceki</button>
          )}
          <button type="button" onClick={ileri} className={`${dugme} flex-1 ${t.dugme}`}>
            {!sonuncu ? 'Sonraki' : d.bolum === 'abdest' ? 'Namaza geç' : 'Bitir'}
          </button>
        </div>
      </div>
    </div>
  )
}
