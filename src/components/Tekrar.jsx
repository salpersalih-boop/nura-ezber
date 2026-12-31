import { useState } from 'react'
import { temaAl } from '../tema'

// Günün tekrarları: önce ezberden oku, sonra metni açıp kontrol et
export default function Tekrar({ bekleyen, sonraki, detay, onCevap, onDuaAc, onGeri, temaId }) {
  const t = temaAl(temaId)
  const [sira] = useState(bekleyen) // oturum boyunca sabit kalır
  const [no, setNo] = useState(0)
  const [acik, setAcik] = useState(false)
  const [unutulan, setUnutulan] = useState([])
  const id = sira[no]
  const dua = id ? detay[id] : null

  const cevap = (hatirladi) => {
    onCevap(id, hatirladi)
    if (!hatirladi) setUnutulan((u) => [...u, id])
    setAcik(false)
    setNo((n) => n + 1)
    window.scrollTo({ top: 0 })
  }

  const buyuk = 'min-h-14 w-full rounded-2xl px-4 text-lg font-bold transition active:scale-[0.98]'

  return (
    <div className="pb-32">
      <div className="flex items-center gap-1">
        <button type="button" onClick={onGeri} aria-label="Geri" className="-ml-3 flex h-11 w-11 shrink-0 items-center justify-center">
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5l-5 5 5 5" />
          </svg>
        </button>
        <p className="flex-1 text-lg font-bold">Bugünün tekrarı</p>
        {dua && <p className="text-lg font-bold tabular-nums">{no + 1}/{sira.length}</p>}
      </div>

      {dua ? (
        <>
          <h1 className="mt-6 text-3xl font-bold leading-tight">{dua.ad}</h1>
          {acik ? (
            <ol className="mt-5 space-y-4 rounded-3xl bg-slate-800 p-5">
              {dua.ayetler.map((a) => (
                <li key={a.no}>
                  <p dir="rtl" lang="ar" className="font-arabic leading-loose" style={{ fontSize: 'var(--arapca-boy)' }}>{a.arapca}</p>
                  <p className="mt-1 text-lg leading-snug">{a.okunus}</p>
                </li>
              ))}
            </ol>
          ) : (
            <>
              <p className="mt-2 text-lg leading-snug text-slate-200">Baştan sona ezberinden oku. Bitince metni açıp kontrol et.</p>
              <p className="mt-6 rounded-3xl bg-slate-800 p-5 text-lg leading-snug">
                <span className="block text-[15px] text-slate-400">Şöyle başlıyor</span>
                {dua.ayetler[0].okunus.split(' ')[0]}…
              </p>
            </>
          )}
          <div className="alt-cubuk fixed inset-x-0 bottom-0 z-10 px-5 pb-5 pt-10">
            <div className="mx-auto max-w-xl">
              {acik ? (
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => cevap(false)} className={`${buyuk} bg-slate-700`}>Unuttum</button>
                  <button type="button" onClick={() => cevap(true)} className={`${buyuk} ${t.dugme}`}>Hatırladım</button>
                </div>
              ) : (
                <button type="button" onClick={() => setAcik(true)} className={`${buyuk} ${t.dugme}`}>Metni aç</button>
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          <h1 className="mt-6 text-3xl font-bold leading-tight">Bugünlük tekrar bitti</h1>
          <p className="mt-2 text-lg leading-snug text-slate-200">
            {sira.length > 0 && `${sira.length} duadan ${sira.length - unutulan.length} tanesini hatırladın. `}
            {sonraki && `Sıradaki tekrar ${sonraki.gun === 1 ? 'yarın' : `${sonraki.gun} gün sonra`}, ${sonraki.adet} dua.`}
          </p>
          {unutulan.length > 0 && (
            <section className="mt-6">
              <h2 className="text-lg font-bold">Bunlara bir daha bak</h2>
              <p className="text-[15px] text-slate-300">Yarın yeniden sorulacaklar.</p>
              <div className="mt-3 space-y-2">
                {unutulan.map((u) => (
                  <button key={u} type="button" onClick={() => onDuaAc(u)} className="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl bg-slate-800 px-4 text-left text-lg font-bold transition active:scale-[0.98]">
                    {detay[u].ad}
                    <span className="shrink-0 text-base">Çalış</span>
                  </button>
                ))}
              </div>
            </section>
          )}
          <button type="button" onClick={onGeri} className={`mt-6 ${buyuk} ${t.dugme}`}>Ana ekrana dön</button>
        </>
      )}
    </div>
  )
}
