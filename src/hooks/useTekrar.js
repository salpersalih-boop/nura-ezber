import { useCallback, useEffect, useMemo, useState } from 'react'

// Aralıklı tekrar: ezberlenen dua 1, 3, 7, 21, 45 gün sonra yeniden sorulur.
export const TEKRAR_ANAHTARI = 'namaz-pratik:tekrar:v1'
const ARALIK = [1, 3, 7, 21, 45]
const ESKI_GUNLUK = 3 // tekrar gelmeden önce ezberlenenler günlere bölünür

export const gunYaz = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const gunEkle = (gun, n) => {
  const [y, a, g] = gun.split('-').map(Number)
  return gunYaz(new Date(y, a - 1, g + n))
}
export const gunFarki = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000)

// Yedekten ya da kayıttan gelen veriyi denetler
export function tekrarDenetle(v) {
  if (v === null || typeof v !== 'object' || Array.isArray(v)) return null
  return Object.fromEntries(
    Object.entries(v).filter(
      ([, k]) => k && Number.isInteger(k.asama) && k.asama >= 0 && k.asama < ARALIK.length && /^\d{4}-\d{2}-\d{2}$/.test(k.gun),
    ),
  )
}

function oku() {
  try {
    return tekrarDenetle(JSON.parse(localStorage.getItem(TEKRAR_ANAHTARI)))
  } catch {
    return null
  }
}

// Kayıtları ezber listesiyle eşitler; değişiklik yoksa aynı nesneyi döndürür
function esitle(kayit, idler, bilinenMi, bugun) {
  const ilkKez = kayit === null
  const yeni = {}
  let degisti = ilkKez
  let sira = 0
  for (const id of idler) {
    if (!bilinenMi(id)) continue
    if (kayit?.[id]) yeni[id] = kayit[id]
    else {
      yeni[id] = { asama: 0, gun: gunEkle(bugun, ilkKez ? Math.floor(sira++ / ESKI_GUNLUK) : ARALIK[0]) }
      degisti = true
    }
  }
  if (!degisti && Object.keys(kayit).length === Object.keys(yeni).length) return kayit
  return yeni
}

export default function useTekrar(idler, bilinenMi, bugun) {
  const [kayit, setKayit] = useState(() => esitle(oku(), idler, bilinenMi, bugun))

  useEffect(() => {
    setKayit((k) => esitle(k, idler, bilinenMi, bugun))
  }, [idler, bilinenMi, bugun])

  useEffect(() => {
    try {
      localStorage.setItem(TEKRAR_ANAHTARI, JSON.stringify(kayit))
    } catch {
      // kayıt yapılamazsa sorun değil
    }
  }, [kayit])

  // Bugün sorulacaklar, en çok bekleyen önce
  const bekleyen = useMemo(
    () => idler.filter((id) => bilinenMi(id) && kayit[id] && kayit[id].gun <= bugun).sort((a, b) => kayit[a].gun.localeCompare(kayit[b].gun)),
    [idler, bilinenMi, kayit, bugun],
  )

  const cevapla = useCallback(
    (id, hatirladi) => {
      setKayit((k) => {
        const asama = hatirladi ? Math.min((k[id]?.asama ?? 0) + 1, ARALIK.length - 1) : 0
        return { ...k, [id]: { asama, gun: gunEkle(bugun, ARALIK[asama]) } }
      })
    },
    [bugun],
  )

  // Bugünden sonraki ilk tekrar günü
  const sonraki = useMemo(() => {
    const gunler = Object.values(kayit).map((k) => k.gun).filter((g) => g > bugun).sort()
    return gunler.length ? { gun: gunFarki(bugun, gunler[0]), adet: gunler.filter((g) => g === gunler[0]).length } : null
  }, [kayit, bugun])

  return { bekleyen, cevapla, sonraki }
}
