// Yol ve Vitray görünümlerinin ortak hesapları
export const SAAT = { sabah: 'imsak', ogle: 'ogle', ikindi: 'ikindi', aksam: 'aksam', yatsi: 'yatsi' }
const VARSAYILAN = { imsak: '06:00', gunes: '07:30', ogle: '12:00', ikindi: '15:00', aksam: '17:30', yatsi: '19:00' }
const AD = { sabah: 'Sabah', ogle: 'Öğle', ikindi: 'İkindi', aksam: 'Akşam', yatsi: 'Yatsı', vitir: 'Vitir' }
const YONELME = { sabah: 'Sabaha', ogle: 'Öğleye', ikindi: 'İkindiye', aksam: 'Akşama', yatsi: 'Yatsıya' }

const KISA = {
  'euzu-besmele': 'Eûzü Besmele',
  subhaneke: 'Sübhâneke',
  kavme: 'Rabbenâ Lekel Hamd',
  rabbena: 'Rabbenâ Duaları',
  'allahumme-entes-selam': 'Allâhümme Entesselâm',
  tesbihat: 'Tesbihat',
  tevhid: 'Tevhid',
  'kunut-1': 'Kunut 1',
  'kunut-2': 'Kunut 2',
  'ayetel-kursi': "Âyetü'l-Kürsî",
}
export const kisaAd = (id, detay) => KISA[id] ?? detay[id].ad

export const dk = (t) => {
  const [h, m] = t.split(':')
  return Number(h) * 60 + Number(m)
}
const kalanYaz = (d) => (d >= 60 ? `${Math.floor(d / 60)} sa ${d % 60} dk` : `${d} dk`)

export const listeAdi = (l, cuma) => (l.id === 'ogle' && cuma ? 'Cuma' : (AD[l.id] ?? l.ad))

export function say(liste, detay, bilinenMi) {
  const idler = liste.okuma_sirasi.filter((id) => detay[id])
  const bilinen = idler.filter(bilinenMi).length
  return { idler, bilinen, toplam: idler.length, ilkEksik: idler.find((id) => !bilinenMi(id)) }
}

export function dakikalar(bugun) {
  const s = bugun ?? VARSAYILAN
  return Object.fromEntries(Object.entries(VARSAYILAN).map(([k, v]) => [k, dk(s[k] || v)]))
}

export function ozetle({ namazlar, gruplar = [], detay, bilinenMi, vakitler }) {
  const simdi = vakitler?.simdi ?? new Date()
  const bugun = vakitler?.bugun
  const cuma = Boolean(vakitler?.cuma)
  const su = simdi.getHours() * 60 + simdi.getMinutes()
  const t = dakikalar(bugun)
  const bes = namazlar.filter((n) => SAAT[n.id])
  const i = bes.findIndex((n) => t[SAAT[n.id]] > su)
  const siradaki = i === -1 ? bes[0] : bes[i]
  const hedef = t[SAAT[siradaki.id]] + (i === -1 ? 1440 : 0)

  const idler = [...new Set([...namazlar, ...gruplar].flatMap((l) => l.okuma_sirasi))].filter((id) => detay[id])
  const bilinen = idler.filter(bilinenMi).length
  const eksikli = [siradaki, ...namazlar, ...gruplar].find((l) => say(l, detay, bilinenMi).ilkEksik)

  let baslik = null
  if (bugun) {
    baslik =
      su >= t.imsak && su < t.gunes
        ? `Güneşe ${kalanYaz(t.gunes - su)}`
        : `${siradaki.id === 'ogle' && cuma ? 'Cumaya' : YONELME[siradaki.id]} ${kalanYaz(hedef - su)}`
  }
  return {
    simdi, su, t, bugun, cuma, siradaki, idler, bilinen, toplam: idler.length, baslik,
    tarih: simdi.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }),
    oneri: eksikli ? { listeId: eksikli.id, id: say(eksikli, detay, bilinenMi).ilkEksik } : null,
  }
}

export const rastgele = (dizi) => dizi[Math.floor(Math.random() * dizi.length)]
