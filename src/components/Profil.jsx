import { useState } from 'react'
import { MOD, YAZI } from '../hooks/useAyarlar'
import GorunumSecici from './GorunumSecici'
import TelefonaKur from './TelefonaKur'
import Yedek from './Yedek'

function Bolum({ baslik, children }) {
  return (
    <section className="mt-7">
      <h2 className="mb-2 px-1 text-lg font-bold">{baslik}</h2>
      <div className="rounded-3xl bg-slate-800 p-4">{children}</div>
    </section>
  )
}

function Anahtar({ ad, aciklama, acik, onDegis }) {
  return (
    <button type="button" role="switch" aria-checked={acik} onClick={() => onDegis(!acik)} className="flex min-h-14 w-full items-center justify-between gap-4 py-2 text-left">
      <span>
        <span className="block font-semibold leading-tight">{ad}</span>
        <span className="block text-sm leading-snug text-slate-400">{aciklama}</span>
      </span>
      <span className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition ${acik ? 'bg-emerald-600' : 'bg-neutral-500'}`} aria-hidden="true">
        <span className={`h-5 w-5 rounded-full bg-neutral-50 transition-transform ${acik ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  )
}

function Secenek({ secenekler, deger, onSec }) {
  return (
    <div className="flex gap-1 rounded-2xl bg-slate-700 p-1">
      {secenekler.map((s) => (
        <button
          key={s.id}
          type="button"
          aria-pressed={deger === s.id}
          onClick={() => onSec(s.id)}
          className={`min-h-11 flex-1 rounded-xl px-1 text-sm leading-tight transition ${deger === s.id ? 'bg-slate-100 font-bold text-slate-900' : 'text-slate-100'}`}
        >
          {s.ad}
        </button>
      ))}
    </div>
  )
}

export default function Profil({ ozet, seri, ayarlar, onAyar, tasarim, onTasarimSec, onGeri }) {
  const [sor, setSor] = useState(false)

  const sifirla = () => {
    try {
      localStorage.removeItem('namaz-pratik:ezber:v2')
      localStorage.removeItem('namaz-pratik:seri:v1')
      sessionStorage.removeItem('namaz-pratik:yol-adim')
    } catch {
      return
    }
    window.location.reload()
  }

  return (
    <div className="pb-6">
      <div className="flex items-center gap-1">
        <button type="button" onClick={onGeri} aria-label="Geri" className="-ml-3 flex h-11 w-11 shrink-0 items-center justify-center">
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5l-5 5 5 5" />
          </svg>
        </button>
        <h1 className="text-2xl font-bold">Profil</h1>
      </div>

      <dl className="mt-3 grid grid-cols-3 divide-x divide-slate-600/50 rounded-3xl bg-slate-800 py-4 text-center">
        {[
          [`${ozet.bilinen}/${ozet.toplam}`, 'dua ezberinde'],
          [ozet.vakit, 'vakit tamam'],
          [seri, 'gün üst üste'],
        ].map(([sayi, ad]) => (
          <div key={ad} className="flex flex-col-reverse px-1">
            <dt className="text-sm text-slate-400">{ad}</dt>
            <dd className="text-2xl font-bold tabular-nums">{sayi}</dd>
          </div>
        ))}
      </dl>

      <TelefonaKur temaId={tasarim === 'kadran' ? 'sabah' : tasarim} />

      <Bolum baslik="Görünüm">
        <GorunumSecici tasarim={tasarim} onSec={onTasarimSec} />
        <p className="mb-2 mt-4 font-semibold">Renk modu</p>
        <Secenek secenekler={MOD} deger={ayarlar.mod} onSec={(v) => onAyar('mod', v)} />
      </Bolum>

      <Bolum baslik="Okuma">
        <p className="font-semibold">Arapça yazı boyutu</p>
        <p dir="rtl" lang="ar" className="my-2 text-center font-arabic leading-loose" style={{ fontSize: 'var(--arapca-boy)' }}>
          الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
        </p>
        <Secenek secenekler={YAZI.map((y, i) => ({ id: i, ad: y.ad }))} deger={ayarlar.yazi} onSec={(v) => onAyar('yazi', v)} />
        <div className="mt-3">
          <Anahtar ad="Meali hep göster" aciklama="Dua açılınca Türkçe anlamı da görünür" acik={ayarlar.meal} onDegis={(v) => onAyar('meal', v)} />
        </div>
      </Bolum>

      <Bolum baslik="Ekran">
        <Anahtar ad="Hareketler" aciklama="Yürüyen işaretçi, yağmur, aydınlanan camlar" acik={ayarlar.hareket} onDegis={(v) => onAyar('hareket', v)} />
        <Anahtar ad="Ankara'nın havası" aciklama="Mekke yolunda yağmur, kar ve bulut görünür" acik={ayarlar.hava} onDegis={(v) => onAyar('hava', v)} />
      </Bolum>

      <Bolum baslik="Yedek">
        <Yedek />
      </Bolum>

      <Bolum baslik="İlerleme">
        {sor ? (
          <div role="alert">
            <p className="font-semibold">{ozet.bilinen} ezberin ve gün serin silinecek. Geri alınamaz.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setSor(false)} className="min-h-11 rounded-xl bg-slate-700 font-semibold">Vazgeç</button>
              <button type="button" onClick={sifirla} className="min-h-11 rounded-xl bg-rose-700 font-semibold text-neutral-50">Sıfırla</button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setSor(true)} className="min-h-11 w-full text-left font-semibold text-uyari">İlerlemeyi sıfırla</button>
        )}
      </Bolum>

      <p className="mt-7 text-center text-sm text-slate-400">
        Ezan saatleri: Aladhan. Hava durumu:{' '}
        <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="underline">Open-Meteo</a>.
      </p>
    </div>
  )
}
