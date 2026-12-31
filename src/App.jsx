import { useEffect, useRef, useState } from 'react'
import data from './data.json'
import YolAnaEkran from './components/yol/YolAnaEkran'
import YolListe from './components/yol/YolListe'
import VitrayAnaEkran from './components/vitray/VitrayAnaEkran'
import VitrayListe from './components/vitray/VitrayListe'
import LearningMode from './components/LearningMode'
import useChecklist from './hooks/useChecklist'
import useVakitler from './hooks/useVakitler'
import useTasarim, { useRenkler } from './hooks/useTasarim'
import KadranAnaEkran from './components/kadran/KadranAnaEkran'
import TesbihSayfasi from './components/kadran/TesbihSayfasi'
import Aurora from './components/kadran/Aurora'
import Profil from './components/Profil'
import Rekatlar from './components/Rekatlar'
import Rehber from './components/rehber/Rehber'
import Tekrar from './components/Tekrar'
import useTekrar, { gunYaz } from './hooks/useTekrar'
import { rekatBolumleri } from './lib/rekatlar'
import useAyarlar, { useKaranlik } from './hooks/useAyarlar'
import useSeri from './hooks/useSeri'
import { say } from './lib/ilerleme'

const ANA = { tip: 'ana' }
const LISTELER = [...data.namazlar, ...(data.gruplar ?? [])]
const TUM_IDLER = [...new Set(LISTELER.flatMap((l) => l.okuma_sirasi))].filter((id) => data.dualar_detay[id])

export default function App() {
  const { bilinenMi, ayarla: ayarlaHam, degistir: degistirHam } = useChecklist()
  const seri = useSeri()
  // Ezberlendi işaretlendiğinde günlük seriye kaydet
  const ayarla = (id, deger) => {
    if (deger && !bilinenMi(id)) seri.kaydet()
    ayarlaHam(id, deger)
  }
  const degistir = (id) => {
    if (!bilinenMi(id)) seri.kaydet()
    degistirHam(id)
  }
  const v = useVakitler()
  const tekrar = useTekrar(TUM_IDLER, bilinenMi, gunYaz(v.simdi))
  const [tasarim, setTasarim] = useTasarim()
  const [ayarlar, onAyar] = useAyarlar()
  const karanlik = useKaranlik(ayarlar.mod)
  useRenkler(tasarim, karanlik)
  const AnaEkran = { yol: YolAnaEkran, vitray: VitrayAnaEkran, kadran: KadranAnaEkran }[tasarim]
  const ListeSayfasi = { yol: YolListe, vitray: VitrayListe, kadran: TesbihSayfasi }[tasarim]
  // view: { tip: 'ana' } | { tip: 'liste', id } | { tip: 'dua', id, listeId } | { tip: 'profil' } | { tip: 'rekat', id } | { tip: 'tekrar' } | { tip: 'rehber', bolum }
  const [view, setView] = useState(ANA)
  const dokunus = useRef(null)

  useEffect(() => {
    window.history.replaceState(null, '')
    const geriDinle = (e) => setView(e.state?.v ?? ANA)
    window.addEventListener('popstate', geriDinle)
    return () => window.removeEventListener('popstate', geriDinle)
  }, [])

  const git = (v) => {
    window.history.pushState({ v }, '')
    setView(v)
    window.scrollTo({ top: 0 })
  }
  const geri = () => {
    if (window.history.state?.v) window.history.back()
    else setView(ANA)
  }

  // Sağa kaydırarak geri dön
  const dokunusBasla = (e) => {
    const t = e.touches[0]
    dokunus.current = { x: t.clientX, y: t.clientY }
  }
  const dokunusBitir = (e) => {
    if (!dokunus.current || view.tip === 'ana') return
    const t = e.changedTouches[0]
    const dx = t.clientX - dokunus.current.x
    const dy = Math.abs(t.clientY - dokunus.current.y)
    dokunus.current = null
    if (dx > 90 && dy < 60) geri()
  }

  const liste = view.tip === 'liste' ? LISTELER.find((l) => l.id === view.id) : null
  const rekat = view.tip === 'rekat' && rekatBolumleri(view.id) ? LISTELER.find((l) => l.id === view.id) : null
  const dua = view.tip === 'dua' ? data.dualar_detay[view.id] : null

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100" onTouchStart={dokunusBasla} onTouchEnd={dokunusBitir}>
      <main className="mx-auto max-w-xl px-5 pb-12 pt-6">
        {dua ? (
          <>
          {tasarim === 'kadran' && <Aurora />}
          <div className="relative">
          <LearningMode
            key={view.id}
            dua={dua}
            temaId={tasarim === 'kadran' ? view.listeId : tasarim}
            bilinen={bilinenMi(view.id)}
            onBilinen={(deger) => ayarla(view.id, deger)}
            onGeri={geri}
            mealAcik={ayarlar.meal}
          />
          </div>
          </>
        ) : view.tip === 'profil' ? (
          <Profil
            ozet={{
              bilinen: TUM_IDLER.filter(bilinenMi).length,
              toplam: TUM_IDLER.length,
              vakit: data.namazlar.filter((n) => !say(n, data.dualar_detay, bilinenMi).ilkEksik).length,
            }}
            seri={seri.seri}
            ayarlar={ayarlar}
            onAyar={onAyar}
            tasarim={tasarim}
            onTasarimSec={setTasarim}
            onGeri={geri}
          />
        ) : view.tip === 'rehber' ? (
          <>
            {tasarim === 'kadran' && <Aurora />}
            <div className="relative">
              <Rehber
                ilkBolum={view.bolum}
                detay={data.dualar_detay}
                onDuaAc={(id) => git({ tip: 'dua', id, listeId: 'sabah' })}
                onGeri={geri}
                temaId={tasarim === 'kadran' ? 'sabah' : tasarim}
              />
            </div>
          </>
        ) : view.tip === 'tekrar' ? (
          <>
            {tasarim === 'kadran' && <Aurora />}
            <div className="relative">
              <Tekrar
                bekleyen={tekrar.bekleyen}
                sonraki={tekrar.sonraki}
                detay={data.dualar_detay}
                onCevap={(id, hatirladi) => {
                  seri.kaydet()
                  tekrar.cevapla(id, hatirladi)
                }}
                onDuaAc={(id) => git({ tip: 'dua', id, listeId: 'sabah' })}
                onGeri={geri}
                temaId={tasarim === 'kadran' ? 'sabah' : tasarim}
              />
            </div>
          </>
        ) : rekat ? (
          <>
            {tasarim === 'kadran' && <Aurora />}
            <div className="relative">
              <Rekatlar
                key={rekat.id}
                liste={rekat}
                detay={data.dualar_detay}
                bilinenMi={bilinenMi}
                cuma={v.cuma}
                onAc={(id) => git({ tip: 'dua', id, listeId: rekat.id })}
                onRehber={() => git({ tip: 'rehber', bolum: 'namaz' })}
                onGeri={geri}
              />
            </div>
          </>
        ) : liste ? (
          <ListeSayfasi
            liste={liste}
            detay={data.dualar_detay}
            bilinenMi={bilinenMi}
            onDegistir={degistir}
            onAc={(id) => git({ tip: 'dua', id, listeId: liste.id })}
            onRekat={() => git({ tip: 'rekat', id: liste.id })}
            onGeri={geri}
            vakitler={{ simdi: v.simdi, bugun: v.bugun, cuma: v.cuma }}
            havaAcik={ayarlar.hava}
            karanlik={karanlik}
          />
        ) : (
          <AnaEkran
            namazlar={data.namazlar}
            gruplar={data.gruplar}
            detay={data.dualar_detay}
            bilinenMi={bilinenMi}
            onAc={(id) => git({ tip: 'liste', id })}
            onDuaAc={(id, listeId) => git({ tip: 'dua', id, listeId })}
            seri={seri}
            tekrarlar={tekrar.bekleyen}
            onTekrar={() => git({ tip: 'tekrar' })}
            onRehber={() => git({ tip: 'rehber' })}
            vakitler={{ simdi: v.simdi, bugun: v.bugun, hata: v.hata, cuma: v.cuma, onTekrar: v.tekrarDene }}
            onProfil={() => git({ tip: 'profil' })}
            onMod={(m) => onAyar('mod', m)}
            havaAcik={ayarlar.hava}
            karanlik={karanlik}
          />
        )}
      </main>
    </div>
  )
}
