import { useEffect, useLayoutEffect, useState } from 'react'

// Hangi görünümün açık olduğunu telefonda hatırlar: 'yol' (varsayılan), 'vitray' veya 'kadran'
const ANAHTAR = 'namaz-pratik:tasarim'
const GECERLI = ['yol', 'vitray', 'kadran']
// Eski görünümlerin yerine geçenler (telefondaki kayıtlar ve eski yedekler için)
const ESKI = { renkli: 'yol', zarif: 'vitray', bento: 'kadran' }

export default function useTasarim() {
  const [tasarim, setTasarim] = useState(() => {
    try {
      const kayit = localStorage.getItem(ANAHTAR)
      const k = ESKI[kayit] ?? kayit
      return GECERLI.includes(k) ? k : 'yol'
    } catch {
      return 'yol'
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(ANAHTAR, tasarim)
    } catch {
      // kayıt yapılamazsa sorun değil
    }
  }, [tasarim])
  return [tasarim, setTasarim]
}

// Telefonun üst çubuğu da görünüm ve moda uysun: [aydınlık, karanlık]
const ZEMIN = { yol: ['#d5f2e8', '#0c2421'], vitray: ['#eceaf6', '#17152b'], kadran: ['#eef2f9', '#0f172a'] }

export function useRenkler(tasarim, karanlik) {
  useLayoutEffect(() => {
    const kok = document.documentElement
    kok.dataset.tema = tasarim
    kok.dataset.mod = karanlik ? 'karanlik' : 'aydinlik'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', ZEMIN[tasarim][karanlik ? 1 : 0])
  }, [tasarim, karanlik])
}
