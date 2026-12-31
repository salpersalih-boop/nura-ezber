import { useState } from 'react'
import ModDugmesi from '../ModDugmesi'
import ProfilDugmesi from '../ProfilDugmesi'
import TekrarKarti from '../TekrarKarti'
import VakitIzgara from '../VakitIzgara'
import useHava from '../../hooks/useHava'
import { kisaAd, ozetle, rastgele, say } from '../../lib/ilerleme'
import { gokyuzu } from './renkler'
import { neredesin } from './rota'
import YolSahne, { VarisSahne } from './YolSahne'

const STIL = { kutu: 'rounded-xl', aktif: 'bg-[#ffd25c] text-[#123f38]', pasif: 'bg-(--y-kutu) text-(--y-yazi)' }

export default function YolAnaEkran({ namazlar, gruplar = [], detay, bilinenMi, onAc, onDuaAc, seri, tekrarlar, onTekrar, onRehber, vakitler, onProfil, onMod, havaAcik, karanlik }) {
  const hava = useHava(havaAcik)
  const [yoluGez, setYoluGez] = useState(false)
  const o = ozetle({ namazlar, gruplar, detay, bilinenMi, vakitler })
  const g = gokyuzu(o.su, o.t, hava?.tur, karanlik)
  const bitti = o.bilinen === o.toplam
  const varis = bitti && !yoluGez
  const nere = neredesin(o.bilinen, o.toplam)
  const tekrarEt = () => onDuaAc(rastgele(o.idler), 'yol')

  return (
    <div className="-mx-5 -mb-12 -mt-6 flex min-h-dvh flex-col">
      <div className="relative">
        {varis ? <VarisSahne g={g} /> : <YolSahne g={g} hava={hava?.tur} adim={o.bilinen} toplam={o.toplam} />}
        <div className="absolute right-4 top-5 z-10 flex rounded-full bg-(--y-panel) px-0.5 text-(--y-yazi) shadow-[0_2px_8px_rgb(10_16_56/0.3)]">
          <ModDugmesi karanlik={karanlik} onMod={onMod} />
          <ProfilDugmesi onClick={onProfil} />
        </div>
        <header className={`absolute inset-x-5 top-6 text-white [text-shadow:0_1px_8px_rgb(10_16_56/0.45)] ${varis ? 'pt-12 text-center' : 'pr-32'}`}>
          <h1 className="whitespace-nowrap text-[min(1.7rem,5.8vw)] font-bold leading-tight">{varis ? "Mekke'ye vardın" : (o.baslik ?? 'Nura')}</h1>
          <p className="text-[15px] font-semibold leading-snug">
            {varis ? `${o.toplam} duanın hepsi ezberinde` : `Ankara${hava ? `, ${hava.yazi}` : ''}`}
          </p>
          {varis ? (
            <p className="text-sm font-semibold">{o.baslik}</p>
          ) : (
            <p className="text-sm font-semibold">{o.cuma ? `Hayırlı cumalar, ${o.simdi.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })}` : o.tarih}</p>
          )}
          {vakitler?.hata && (
            <button type="button" onClick={vakitler.onTekrar} className="mt-2 min-h-10 rounded-full bg-white px-4 text-sm font-bold text-[#123f38] [text-shadow:none]">
              Ezan saatleri alınamadı, tekrar dene
            </button>
          )}
        </header>
      </div>

      <section className="relative -mt-7 grow rounded-t-[1.75rem] bg-(--y-panel) px-4 pb-8 pt-4 text-(--y-yazi)">
        <div className="mb-2.5 flex items-baseline justify-between gap-3 px-1">
          <h2 className="text-2xl font-bold leading-tight">{nere.baslik}</h2>
          <p className="text-right text-[15px] font-semibold leading-tight">{nere.kalan || 'Yol tamamlandı'}</p>
        </div>
        <button
          type="button"
          onClick={() => (o.oneri ? onDuaAc(o.oneri.id, o.oneri.listeId) : tekrarEt())}
          className="flex w-full items-center justify-between gap-3 rounded-[1.25rem] bg-[#d42a5f] px-5 py-3 text-left text-white shadow-[0_4px_0_#9c1a44] transition active:translate-y-0.5 active:shadow-[0_2px_0_#9c1a44]"
        >
          <span className="min-w-0">
            <span className="block text-sm font-semibold leading-tight">{o.oneri ? 'Sıradaki adım' : 'Unutmamak için'}</span>
            <span className="block text-xl font-bold leading-tight">{o.oneri ? kisaAd(o.oneri.id, detay) : 'Bir duayı tekrar et'}</span>
          </span>
          <span className="shrink-0 text-xl font-bold">{o.oneri ? 'Yürü' : 'Başla'}</span>
        </button>
        <TekrarKarti bekleyen={tekrarlar} detay={detay} onAc={onTekrar} className="mt-3 min-h-14 rounded-[1.25rem] bg-[#ffd25c] px-5 py-2.5 text-[#123f38]" />
        {bitti && (
          <button type="button" onClick={() => setYoluGez((v) => !v)} className="mt-3 min-h-11 w-full text-center text-base font-bold">
            {varis ? 'Yolu gez' : "Kâbe'ye dön"}
          </button>
        )}

        <div className="mt-4">
          <VakitIzgara {...{ namazlar, detay, bilinenMi, o, onAc }} stil={STIL} />
        </div>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          {gruplar.map((gr) => {
            const s = say(gr, detay, bilinenMi)
            return (
              <button
                key={gr.id}
                type="button"
                onClick={() => onAc(gr.id)}
                className="flex min-h-12 items-center justify-between gap-2 rounded-xl bg-(--y-kutu) px-3 text-left text-[15px] font-bold leading-tight transition active:scale-[0.97]"
              >
                {gr.ad}
                <span className="shrink-0 font-semibold tabular-nums">{s.bilinen}/{s.toplam}</span>
              </button>
            )
          })}
          <button type="button" onClick={onRehber} className="col-span-2 min-h-12 rounded-xl bg-(--y-kutu) px-3 text-left text-[15px] font-bold transition active:scale-[0.97]">
            Abdest ve namaz hareketleri
          </button>
        </div>
        {seri?.seri > 0 && <p className="mt-3 text-center text-[15px] font-semibold">{seri.seri} gündür yoldasın</p>}
      </section>
    </div>
  )
}
