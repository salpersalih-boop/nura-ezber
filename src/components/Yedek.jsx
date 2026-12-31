import { useRef, useState } from 'react'
import data from '../data.json'
import { AYAR_ANAHTARI, ayarDenetle } from '../hooks/useAyarlar'
import { TEKRAR_ANAHTARI, tekrarDenetle } from '../hooks/useTekrar'

// Ezber ilerlemesini dosyaya kaydeder ve dosyadan geri yükler.
const EZBER = 'namaz-pratik:ezber:v2'
const SERI = 'namaz-pratik:seri:v1'
const TASARIM = 'namaz-pratik:tasarim'
const SON_YEDEK = 'namaz-pratik:son-yedek'

const nesneMi = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

function okuJson(anahtar) {
  try {
    const v = JSON.parse(localStorage.getItem(anahtar))
    return nesneMi(v) ? v : {}
  } catch {
    return {}
  }
}

function okuYazi(anahtar) {
  try {
    return localStorage.getItem(anahtar)
  } catch {
    return null
  }
}

const say = (ezber) => Object.values(ezber).filter((d) => d === true).length

// Dosyayı denetler; yalnızca tanıdığı kayıtları alır. Geçersizse null döner.
function coz(metin) {
  let ham
  try {
    ham = JSON.parse(metin)
  } catch {
    return null
  }
  if (!nesneMi(ham) || ham.uygulama !== 'nura-ezber' || ham.surum !== 1 || !nesneMi(ham.ezber)) return null
  const ezber = Object.fromEntries(
    Object.entries(ham.ezber).filter(([id, d]) => Object.hasOwn(data.dualar_detay, id) && typeof d === 'boolean'),
  )
  const seri = Object.fromEntries(
    Object.entries(nesneMi(ham.seri) ? ham.seri : {}).filter(
      ([gun, n]) => /^\d{4}-\d{2}-\d{2}$/.test(gun) && Number.isInteger(n) && n > 0,
    ),
  )
  return { ezber, seri, tasarim: typeof ham.tasarim === 'string' ? ham.tasarim : null, ayarlar: nesneMi(ham.ayarlar) ? ayarDenetle(ham.ayarlar) : null, tekrar: tekrarDenetle(ham.tekrar ?? null), tarih: ham.tarih }
}

const tarihYaz = (t) => {
  const d = new Date(t ?? NaN)
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function Yedek() {
  const secici = useRef(null)
  const [mesaj, setMesaj] = useState(null) // { hata, metin }
  const [bekleyen, setBekleyen] = useState(null)
  const [sonYedek, setSonYedek] = useState(() => okuYazi(SON_YEDEK))

  const indir = async () => {
    setBekleyen(null)
    const simdi = new Date()
    const ezber = okuJson(EZBER)
    const icerik = JSON.stringify(
      { uygulama: 'nura-ezber', surum: 1, tarih: simdi.toISOString(), ezber, seri: okuJson(SERI), tekrar: okuJson(TEKRAR_ANAHTARI), tasarim: okuYazi(TASARIM), ayarlar: okuJson(AYAR_ANAHTARI) },
      null,
      2,
    )
    const gun = [simdi.getFullYear(), simdi.getMonth() + 1, simdi.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
    const dosya = new File([icerik], `nura-yedek-${gun}.json`, { type: 'application/json' })

    // iPhone'da ana ekrandan açılınca indirme güvenilir değil; paylaşım menüsü "Dosyalara Kaydet" sunar.
    const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent)
    if (iphone && navigator.canShare?.({ files: [dosya] })) {
      try {
        await navigator.share({ files: [dosya] })
      } catch {
        return // kullanıcı vazgeçti
      }
    } else {
      const adres = URL.createObjectURL(dosya)
      const a = document.createElement('a')
      a.href = adres
      a.download = dosya.name
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(adres), 10000)
    }
    try {
      localStorage.setItem(SON_YEDEK, simdi.toISOString())
    } catch {
      // kayıt yapılamazsa sorun değil
    }
    setSonYedek(simdi.toISOString())
    setMesaj({ metin: `Yedek hazır: ${say(ezber)} ezber kaydedildi.` })
  }

  const dosyaSecildi = async (e) => {
    const dosya = e.target.files?.[0]
    e.target.value = ''
    if (!dosya) return
    setMesaj(null)
    setBekleyen(null)
    let yedek = null
    try {
      yedek = coz(await dosya.text())
    } catch {
      // okunamadı: aşağıda hata gösterilir
    }
    if (yedek) setBekleyen(yedek)
    else setMesaj({ hata: true, metin: 'Bu dosya bir Nura yedeği değil ya da bozulmuş. İlerlemen değişmedi.' })
  }

  const yukle = () => {
    try {
      localStorage.setItem(EZBER, JSON.stringify(bekleyen.ezber))
      localStorage.setItem(SERI, JSON.stringify(bekleyen.seri))
      // Eski yedekte tekrar bilgisi yok: silinince yeniden günlere bölünür
      if (bekleyen.tekrar) localStorage.setItem(TEKRAR_ANAHTARI, JSON.stringify(bekleyen.tekrar))
      else localStorage.removeItem(TEKRAR_ANAHTARI)
      if (bekleyen.ayarlar) localStorage.setItem(AYAR_ANAHTARI, JSON.stringify(bekleyen.ayarlar))
      if (bekleyen.tasarim) localStorage.setItem(TASARIM, bekleyen.tasarim)
    } catch {
      setBekleyen(null)
      setMesaj({ hata: true, metin: 'Yedek yüklenemedi: tarayıcı kayda izin vermiyor.' })
      return
    }
    window.location.reload()
  }

  const dugme = 'min-h-11 rounded-xl px-3 py-2 text-sm font-semibold transition'

  return (
    <section aria-label="Yedek">
      <div>
        {bekleyen ? (
          <div role="alert">
            <p className="text-sm text-slate-200">
              {tarihYaz(bekleyen.tarih) && `${tarihYaz(bekleyen.tarih)} tarihli yedek. `}
              İçinde <b>{say(bekleyen.ezber)}</b> ezber var, şu an <b>{say(okuJson(EZBER))}</b> ezberin var. Yüklersen şu anki
              ilerlemenin yerine yedek geçer.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setBekleyen(null)} className={`${dugme} bg-slate-700 text-slate-100 hover:bg-slate-600`}>
                Vazgeç
              </button>
              <button type="button" onClick={yukle} className={`${dugme} bg-emerald-400 text-neutral-950 hover:bg-emerald-300`}>
                Yedeği yükle
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={indir} className={`${dugme} bg-slate-700 text-slate-100 hover:bg-slate-600`}>
                Yedeği indir
              </button>
              <button type="button" onClick={() => secici.current?.click()} className={`${dugme} bg-slate-700 text-slate-100 hover:bg-slate-600`}>
                Yedekten yükle
              </button>
            </div>
            <p role="status" className={`mt-2 text-center text-sm ${mesaj?.hata ? 'font-semibold text-uyari' : 'text-slate-400'}`}>
              {mesaj?.metin ?? (tarihYaz(sonYedek) ? `Son yedek: ${tarihYaz(sonYedek)}` : 'Henüz yedek almadın.')}
            </p>
          </>
        )}
        <input ref={secici} type="file" accept=".json,application/json" onChange={dosyaSecildi} className="hidden" aria-label="Yedek dosyası" />
      </div>
    </section>
  )
}
