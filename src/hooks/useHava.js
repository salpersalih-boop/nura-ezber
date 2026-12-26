import { useEffect, useState } from 'react'

// Ankara'nın anlık havası (Open-Meteo, anahtar gerekmez). Alınamazsa null döner, sahne yalnızca saate göre çizilir.
const ADRES =
  'https://api.open-meteo.com/v1/forecast?latitude=39.93&longitude=32.86&current=temperature_2m,weather_code&timezone=Europe%2FIstanbul'
const DEPO = 'namaz-pratik:hava:v1'
const TAZE = 30 * 60 * 1000 // yarım saatte bir yenile
const ESKI = 3 * 60 * 60 * 1000 // daha eskisini gösterme

// Dünya Meteoroloji Örgütü hava kodları
function turBul(kod) {
  if (kod <= 1) return ['acik', 'açık']
  if (kod === 2) return ['parcali', 'parçalı bulutlu']
  if (kod === 3) return ['bulutlu', 'bulutlu']
  if (kod <= 48) return ['sisli', 'sisli']
  if ((kod >= 71 && kod <= 77) || kod === 85 || kod === 86) return ['kar', 'karlı']
  return ['yagmur', kod >= 95 ? 'fırtınalı' : 'yağmurlu']
}

function oku() {
  try {
    const k = JSON.parse(localStorage.getItem(DEPO))
    return k && Number.isFinite(k.kod) && Number.isFinite(k.derece) && Date.now() - k.an < ESKI ? k : null
  } catch {
    return null
  }
}

export default function useHava(acik = true) {
  const [kayit, setKayit] = useState(oku)

  useEffect(() => {
    if (!acik) return
    let iptal = false
    const yenile = () => {
      const eldeki = oku()
      if (eldeki && Date.now() - eldeki.an < TAZE) return
      if (!eldeki) setKayit(null)
      fetch(ADRES)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error('http'))))
        .then((j) => {
          const yeni = { kod: j.current.weather_code, derece: Math.round(j.current.temperature_2m), an: Date.now() }
          if (iptal || !Number.isFinite(yeni.kod) || !Number.isFinite(yeni.derece)) return
          try {
            localStorage.setItem(DEPO, JSON.stringify(yeni))
          } catch {
            // kayıt yapılamazsa sorun değil
          }
          setKayit(yeni)
        })
        .catch(() => {})
    }
    yenile()
    const z = setInterval(yenile, 5 * 60 * 1000)
    return () => {
      iptal = true
      clearInterval(z)
    }
  }, [acik])

  if (!acik || !kayit) return null
  const [tur, ad] = turBul(kayit.kod)
  return { tur, yazi: `${ad} ${kayit.derece}°` }
}
