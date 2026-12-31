import ModDugmesi from '../ModDugmesi'
import ProfilDugmesi from '../ProfilDugmesi'
import TekrarKarti from '../TekrarKarti'
import VakitIzgara from '../VakitIzgara'
import { kisaAd, ozetle, rastgele } from '../../lib/ilerleme'
import { GulPencere, RENK, camlar } from './Vitray'

const STIL = { kutu: 'rounded-t-xl rounded-b', aktif: 'bg-[#ffb020] text-[#241500]', pasif: 'bg-(--v-kutu) text-(--v-yazi)' }

export default function VitrayAnaEkran({ namazlar, gruplar = [], detay, bilinenMi, onAc, onDuaAc, seri, tekrarlar, onTekrar, onRehber, vakitler, onProfil, onMod, karanlik }) {
  const o = ozetle({ namazlar, gruplar, detay, bilinenMi, vakitler })
  const g = camlar({ namazlar, gruplar, detay })
  const bitti = o.bilinen === o.toplam
  const [vakit, ...sure] = (o.baslik ?? '').split(' ')

  return (
    <div className="relative">
      <header className="-mt-1 flex items-center gap-3 text-[15px] font-semibold text-(--v-soluk)">
        <h1 className="text-xl font-bold text-(--v-yazi)">Nura</h1>
        <p className="ml-auto text-right leading-tight">{o.cuma ? 'Ankara, hayırlı cumalar' : `Ankara, ${o.tarih}`}</p>
        <div className="flex shrink-0 rounded-full bg-(--v-kutu) px-0.5 text-(--v-yazi)">
          <ModDugmesi karanlik={karanlik} onMod={onMod} />
          <ProfilDugmesi onClick={onProfil} />
        </div>
      </header>

      <div className="-mx-5">
        <GulPencere gruplar={g} detay={detay} bilinenMi={bilinenMi} onDuaAc={(id) => onDuaAc(id, 'vitray')}>
          <g textAnchor="middle" fill="#2B1A00" pointerEvents="none">
            {o.baslik ? (
              <>
                <text x="195" y="216" fontSize="15" fontWeight="600">{vakit}</text>
                <text x="195" y="239" fontSize={sure.length > 2 ? 17 : 25} fontWeight="700">{sure.join(' ')}</text>
              </>
            ) : (
              <text x="195" y="235" fontSize="25" fontWeight="700">{o.bilinen}/{o.toplam}</text>
            )}
          </g>
        </GulPencere>
      </div>

      <div className="relative z-10">
        {vakitler?.hata && (
          <button type="button" onClick={vakitler.onTekrar} className="mb-3 min-h-11 w-full rounded-xl bg-(--v-kutu) text-[15px] font-bold">
            Ezan saatleri alınamadı, tekrar dene
          </button>
        )}
        {bitti && <h2 className="mb-3 text-center text-2xl font-bold leading-tight">Pencerenin tamamı aydınlandı</h2>}

        <TekrarKarti bekleyen={tekrarlar} detay={detay} onAc={onTekrar} className="mb-4 min-h-14 rounded-b-lg rounded-t-[1.4rem] bg-(--v-kutu) px-5 py-3" />

        <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-[15px] font-semibold">
          {Object.entries(RENK).map(([k, r]) => (
            <div key={k} className="flex items-center">
              <span className="mr-2.5 h-3 w-3 shrink-0 rotate-45 rounded-[2px]" style={{ background: r.ana }} aria-hidden="true" />
              <dt>{r.ad}</dt>
              <dd className="ml-auto pl-1 font-bold tabular-nums">{g[k].filter(bilinenMi).length}/{g[k].length}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4">
          <VakitIzgara {...{ namazlar, detay, bilinenMi, o, onAc }} stil={STIL} />
        </div>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          {gruplar.map((gr) => (
            <button key={gr.id} type="button" onClick={() => onAc(gr.id)} className="min-h-11 rounded-t-xl rounded-b bg-(--v-kutu) px-3 text-left text-[15px] font-bold transition active:scale-[0.97]">
              {gr.ad}
            </button>
          ))}
          <button type="button" onClick={onRehber} className="col-span-2 min-h-11 rounded-t-xl rounded-b bg-(--v-kutu) px-3 text-left text-[15px] font-bold transition active:scale-[0.97]">
            Abdest ve namaz hareketleri
          </button>
        </div>

        <button
          type="button"
          onClick={() => (o.oneri ? onDuaAc(o.oneri.id, o.oneri.listeId) : onDuaAc(rastgele(o.idler), 'vitray'))}
          className="mt-4 flex w-full items-center justify-between gap-3 rounded-b-lg rounded-t-[1.6rem] bg-[#ffb020] px-5 py-3.5 text-left text-[#241500] shadow-[0_0_34px_rgb(255_176_32/0.3)] transition active:scale-[0.98]"
        >
          <span className="min-w-0">
            <span className="block text-sm font-semibold leading-tight">{o.oneri ? 'Sıradaki cam' : 'Unutmamak için'}</span>
            <span className="block text-xl font-bold leading-tight">{o.oneri ? kisaAd(o.oneri.id, detay) : 'Bir duayı tekrar et'}</span>
          </span>
          <span className="shrink-0 text-lg font-bold">{o.oneri ? 'Aydınlat' : 'Başla'}</span>
        </button>
        {seri?.seri > 0 && <p className="mt-4 text-center text-[15px] font-semibold text-(--v-soluk)">{seri.seri} gündür ışık yakıyorsun</p>}
      </div>
    </div>
  )
}
