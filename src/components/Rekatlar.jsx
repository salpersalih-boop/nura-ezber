import { useState } from 'react'
import { kisaAd, listeAdi } from '../lib/ilerleme'
import { rekatBolumleri, toplamRekat } from '../lib/rekatlar'

// Duaya gidip dönünce aynı bölüm açık kalsın
const sonBolum = {}

export default function Rekatlar({ liste, detay, bilinenMi, cuma, onAc, onRehber, onGeri }) {
  const bolumler = rekatBolumleri(liste.id, cuma)
  const anahtar = `${liste.id}${cuma}`
  const [secili, setSecili] = useState(sonBolum[anahtar] ?? 0)
  const bolum = bolumler[secili]
  const sureId = liste.okuma_sirasi.find((id) => detay[id]?.tur === 'sure' && id !== 'fatiha')

  const sec = (i) => {
    sonBolum[anahtar] = i
    setSecili(i)
  }

  // Dokununca duayı açan etiket; ezberlenenlerde tik
  const Dua = ({ id }) => {
    const gercek = id === 'sure' ? sureId : id === 'besmele' ? 'euzu-besmele' : id
    if (!detay[gercek]) return null
    const b = bilinenMi(gercek)
    return (
      <button
        type="button"
        onClick={() => onAc(gercek)}
        aria-label={`${detay[gercek].ad}, ${b ? 'ezberlendi' : 'ezberlenmedi'}`}
        className="flex min-h-10 items-center gap-1.5 rounded-xl bg-slate-700 px-3 text-left text-[15px] font-semibold leading-tight transition active:scale-95"
      >
        {b && (
          <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8.500l3.400 3.400L13 5" />
          </svg>
        )}
        {id === 'besmele' ? 'Besmele' : id === 'sure' ? `Bir sure (${kisaAd(sureId, detay).replace(' Suresi', '')})` : kisaAd(id, detay)}
      </button>
    )
  }
  const Satir = ({ ad, idler }) => (
    <div className="mt-3">
      <p className="mb-1.5 text-sm font-semibold text-slate-400">{ad}</p>
      <div className="flex flex-wrap gap-1.5">
        {idler.map((id) => (
          <Dua key={id} id={id} />
        ))}
      </div>
    </div>
  )

  return (
    <div className="pb-4">
      <div className="flex items-center gap-1">
        <button type="button" onClick={onGeri} aria-label="Geri" className="-ml-3 flex h-11 w-11 shrink-0 items-center justify-center">
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5l-5 5 5 5" />
          </svg>
        </button>
        <h1 className="flex-1 text-2xl font-bold leading-tight">{listeAdi(liste, cuma)} namazı</h1>
        <p className="shrink-0 text-lg font-bold">{toplamRekat(bolumler)} rekat</p>
      </div>

      {bolumler.length > 1 && (
        <div className="mt-3 flex gap-1.5">
          {bolumler.map((b, i) => (
            <button
              key={b.ad}
              type="button"
              aria-pressed={i === secili}
              onClick={() => sec(i)}
              className={`min-w-0 flex-1 rounded-2xl px-1 pb-2.5 pt-2 text-center leading-tight transition active:scale-[0.97] ${i === secili ? 'bg-slate-100 text-slate-900' : 'bg-slate-800 text-slate-100'}`}
            >
              <span className="block text-2xl font-bold tabular-nums">{b.rekatlar.length}</span>
              <span className={`block text-sm ${b.tur === 'farz' ? 'font-bold' : 'font-semibold'}`}>{b.ad}</span>
            </button>
          ))}
        </div>
      )}

      {bolum.not && <p className="mt-4 text-[15px] leading-snug text-slate-200">{bolum.not}</p>}

      <ol className="mt-4 space-y-2.5" key={secili}>
        {bolum.rekatlar.map((rk, i) => (
          <li key={i} className="rounded-3xl bg-slate-800 p-4">
            <h2 className="text-lg font-bold leading-tight">{i + 1}. rekat</h2>
            <Satir ad="Ayakta" idler={rk.oku} />
            {rk.kunut && <Satir ad="Tekbirden sonra, yine ayakta" idler={rk.kunut} />}
            {rk.oturus && (
              <div className="mt-4 border-t border-slate-500/30">
                <Satir ad={i === bolum.rekatlar.length - 1 ? 'Son oturuş, sonra selam' : 'İlk oturuş, sonra ayağa kalkılır'} idler={rk.oturus} />
              </div>
            )}
          </li>
        ))}
      </ol>

      <section className="mt-6 px-1">
        <h2 className="text-lg font-bold">Her rekatta</h2>
        <p className="mt-0.5 text-[15px] leading-snug text-slate-200">Rükû ve secde tesbihleri en az üçer kez söylenir. Her rekatta iki secde vardır.</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {['ruku-tesbihi', 'kavme', 'secde-tesbihi'].map((id) => (
            <Dua key={id} id={id} />
          ))}
        </div>
        <button type="button" onClick={onRehber} className="mt-3 min-h-12 w-full rounded-2xl bg-slate-700 px-4 text-left font-bold transition active:scale-[0.98]">
          Hareketleri çizimle gör
        </button>
        {bolum.tur === 'farz' && (
          <>
            <h2 className="mt-5 text-lg font-bold">Cemaatle kılarken</h2>
            <p className="mt-0.5 text-[15px] leading-snug text-slate-200">Ayaktayken yalnızca Sübhâneke'yi okursun, Fâtiha ve sureyi imam okur. Tesbihleri ve oturuştaki duaları yine sen okursun.</p>
          </>
        )}
        <p className="mt-5 text-sm leading-snug text-slate-400">
          Parantezdeki sure örnektir, bildiğin başka bir sureyi de okuyabilirsin. Anlatım Hanefî mezhebine göredir, Şâfiî mezhebinde bazı yerler farklıdır.
        </p>
      </section>
    </div>
  )
}
