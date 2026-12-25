import { useEffect, useLayoutEffect, useState } from 'react'

// Hangi görünümün açık olduğunu telefonda hatırlar: 'yol' (varsayılan), 'vitray' veya 'kadran'
const ANAHTAR = 'namaz-pratik:tasarim'
const GECERLI = ['yol', 'vitray', 'kadran']
// Eski görünümlerin yerine geçenler (telefondaki kayıtlar ve eski yedekler için)
const ESKI = { renkli: 'yol', zarif: 'vitray', bento: 'kadran' }
const ZEMIN = { yol: '#d5f2e8', vitray: '#17152b', kadran: '#0f172a' }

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
  useLayoutEffect(() => {
    document.documentElement.dataset.tema = tasarim
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', ZEMIN[tasarim])
  }, [tasarim])
  useEffect(() => {
    try {
      localStorage.setItem(ANAHTAR, tasarim)
    } catch {
      // kayıt yapılamazsa sorun değil
    }
  }, [tasarim])
  return [tasarim, setTasarim]
}
