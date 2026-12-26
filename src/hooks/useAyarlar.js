import { useCallback, useLayoutEffect, useState, useSyncExternalStore } from 'react'

// Profil sayfasındaki ayarlar. Bu cihazda saklanır.
export const AYAR_ANAHTARI = 'namaz-pratik:ayarlar:v1'
export const YAZI = [
  { ad: 'Küçük', boy: '1.25rem' },
  { ad: 'Normal', boy: '1.5rem' },
  { ad: 'Büyük', boy: '1.9rem' },
  { ad: 'Çok büyük', boy: '2.35rem' },
]
export const MOD = [
  { id: 'oto', ad: 'Telefona göre' },
  { id: 'aydinlik', ad: 'Aydınlık' },
  { id: 'karanlik', ad: 'Karanlık' },
]
const VARSAYILAN = { mod: 'oto', yazi: 1, meal: false, hareket: true, hava: true }

export function ayarDenetle(v) {
  const a = { ...VARSAYILAN }
  if (v === null || typeof v !== 'object') return a
  if (YAZI[v.yazi]) a.yazi = v.yazi
  if (MOD.some((m) => m.id === v.mod)) a.mod = v.mod
  for (const k of ['meal', 'hareket', 'hava']) if (typeof v[k] === 'boolean') a[k] = v[k]
  return a
}

function oku() {
  try {
    return ayarDenetle(JSON.parse(localStorage.getItem(AYAR_ANAHTARI)))
  } catch {
    return VARSAYILAN
  }
}

export default function useAyarlar() {
  const [ayarlar, setAyarlar] = useState(oku)

  useLayoutEffect(() => {
    const kok = document.documentElement
    kok.style.setProperty('--arapca-boy', YAZI[ayarlar.yazi].boy)
    kok.dataset.hareket = ayarlar.hareket ? 'acik' : 'kapali'
    try {
      localStorage.setItem(AYAR_ANAHTARI, JSON.stringify(ayarlar))
    } catch {
      // kayıt yapılamazsa sorun değil
    }
  }, [ayarlar])

  const degistir = useCallback((k, deger) => setAyarlar((a) => ({ ...a, [k]: deger })), [])
  return [ayarlar, degistir]
}

export const hareketAcik = () =>
  document.documentElement.dataset.hareket !== 'kapali' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Telefonun kendi karanlık mod ayarı; değişince uygulama da değişir
const SORGU = '(prefers-color-scheme: dark)'
const dinle = (f) => {
  const m = window.matchMedia(SORGU)
  m.addEventListener('change', f)
  return () => m.removeEventListener('change', f)
}
const telefonKaranlik = () => window.matchMedia(SORGU).matches

export function useKaranlik(mod) {
  const telefon = useSyncExternalStore(dinle, telefonKaranlik)
  return mod === 'oto' ? telefon : mod === 'karanlik'
}
