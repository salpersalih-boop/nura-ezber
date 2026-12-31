import { useState, useSyncExternalStore } from 'react'
import { dinle, iphoneMu, istemAl, kur, kuruluMu } from '../lib/kurulum'
import { temaAl } from '../tema'

const ciz = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.1, strokeLinecap: 'round', strokeLinejoin: 'round', className: 'h-6 w-6', 'aria-hidden': true }
const PAYLAS = <svg {...ciz}><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2" /></svg>
const MENU = <svg {...ciz} fill="currentColor"><circle cx="12" cy="5" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="19" r="1" /></svg>
const EKLE = <svg {...ciz}><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M12 8.500v7M8.500 12h7" /></svg>
const TAMAM = <svg {...ciz}><path d="M5 12.500l4.500 4.500L19 7.500" /></svg>

const ADIM = {
  iphone: [
    [PAYLAS, <><b>Paylaş</b> düğmesine dokun. Görmüyorsan önce üç noktaya dokun.</>],
    [EKLE, <><b>Ana Ekrana Ekle</b> seç</>],
    [TAMAM, <><b>Ekle</b> de, bitti</>],
  ],
  diger: [
    [MENU, <>Tarayıcının <b>menüsünü</b> aç</>],
    [EKLE, <><b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b> seç</>],
    [TAMAM, <>Çıkan pencerede <b>onayla</b></>],
  ],
}

function Telefon() {
  return (
    <svg viewBox="0 0 120 176" className="w-[31%] max-w-30 shrink-0 self-end" aria-hidden="true">
      <defs>
        <linearGradient id="kur-gok" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d93d6" />
          <stop offset="1" stopColor="#a9dcf2" />
        </linearGradient>
      </defs>
      <rect width="120" height="210" rx="20" fill="#0b1a2b" stroke="#7f97ab" strokeOpacity="0.5" />
      <rect x="6" y="6" width="108" height="198" rx="15" fill="url(#kur-gok)" />
      {[0, 1, 2, 3, 5, 6, 7, 8].map((i) => (
        <rect key={i} x={16 + (i % 3) * 32} y={26 + Math.floor(i / 3) * 36} width="25" height="25" rx="7" fill="#fff" opacity="0.45" />
      ))}
      <image href={`${import.meta.env.BASE_URL}icon-192.png`} x="41" y="55" width="39" height="39" />
    </svg>
  )
}

export default function TelefonaKur({ temaId }) {
  const istem = useSyncExternalStore(dinle, istemAl)
  const [adimlar, setAdimlar] = useState(false)
  const [kuruldu, setKuruldu] = useState(false)
  if (kuruluMu()) return null
  const iphone = iphoneMu()

  const bas = async () => {
    if (!istem) return setAdimlar((a) => !a)
    try {
      setKuruldu(await kur())
    } catch {
      setAdimlar(true)
    }
  }

  return (
    <section className="mt-4 overflow-hidden rounded-3xl bg-slate-800">
      <div className="flex gap-4 px-4 pt-4">
        <Telefon />
        <div className="flex min-w-0 flex-1 flex-col justify-center pb-4">
          <h2 className="text-xl font-bold leading-tight">{kuruldu ? 'Nura telefonunda' : 'Ana ekranında dursun'}</h2>
          <p className="mt-1 leading-snug text-slate-200">{kuruldu ? 'Artık ana ekranından açabilirsin.' : 'Uygulama gibi açılır, internet olmadan da çalışır.'}</p>
          {!kuruldu && (
            <button type="button" onClick={bas} aria-expanded={istem ? undefined : adimlar} className={`mt-3 min-h-12 w-full rounded-2xl px-3 text-lg font-bold transition active:scale-[0.98] ${temaAl(temaId).dugme}`}>
              Telefona kur
            </button>
          )}
        </div>
      </div>
      {adimlar && !kuruldu && (
        <div className="border-t border-slate-500/30 p-4">
          <ol className="space-y-3">
            {ADIM[iphone ? 'iphone' : 'diger'].map(([simge, yazi], i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-700">{simge}</span>
                <span className="leading-snug">{yazi}</span>
              </li>
            ))}
          </ol>
          {iphone && (
            <p className="mt-4 text-[15px] leading-snug text-slate-200">
              iPhone'da ezberlerin ana ekrandaki Nura'ya kendiliğinden geçmez. Önce aşağıdan <b>Yedeği indir</b>, kurduktan sonra oradan <b>Yedekten yükle</b>.
            </p>
          )}
        </div>
      )}
    </section>
  )
}
