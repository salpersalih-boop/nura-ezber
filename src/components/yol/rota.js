// Ankara'dan (0) Mekke'ye (1) kıvrılan yol. Uzaklaştıkça daralır.
const N = 200
export const x = (t) => 195 + (118 - 62 * t) * Math.sin(t * 10.6 + 2.6)
export const y = (t) => 598 - 338 * t ** 0.9
const genislik = (t) => 38 - 25 * t

const sol = []
const sag = []
const uzunluk = [0]
for (let i = 0; i <= N; i++) {
  const t = i / N
  const dx = x(t + 0.002) - x(t - 0.002)
  const dy = y(Math.min(1, t + 0.002)) - y(Math.max(0, t - 0.002))
  const m = Math.hypot(dx, dy) || 1
  const g = genislik(t) / 2
  sol.push([x(t) - (dy / m) * g, y(t) + (dx / m) * g])
  sag.unshift([x(t) + (dy / m) * g, y(t) - (dx / m) * g])
  if (i) uzunluk.push(uzunluk[i - 1] + Math.hypot(x(t) - x((i - 1) / N), y(t) - y((i - 1) / N)) / (1 - 0.45 * t))
}
export const YOL = `M${[...sol, ...sag].map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}z`

// Yolun yüzde kaçında olunduğundan (0-1) eğri parametresine
export function konum(oran) {
  const h = uzunluk[N] * Math.min(1, Math.max(0, oran))
  const i = Math.max(1, uzunluk.findIndex((v) => v >= h - 1e-9))
  const t = (i - 1 + (h - uzunluk[i - 1]) / (uzunluk[i] - uzunluk[i - 1])) / N
  return { x: x(t), y: y(t), t }
}

export const SEHIRLER = [
  { ad: 'Ankara', oran: 0, burada: "Ankara'dasın" },
  { ad: 'Konya', oran: 0.2, burada: "Konya'dasın", yonelme: "Konya'ya" },
  { ad: 'Adana', oran: 0.36, burada: "Adana'dasın", yonelme: "Adana'ya" },
  { ad: 'Şam', oran: 0.56, burada: "Şam'dasın", yonelme: "Şam'a" },
  { ad: 'Medine', oran: 0.8, burada: "Medine'desin", yonelme: "Medine'ye" },
  { ad: 'Mekke', oran: 1, burada: "Mekke'desin", yonelme: "Mekke'ye" },
]

export function neredesin(adim, toplam) {
  const durak = SEHIRLER.map((s) => ({ ...s, adim: Math.round(s.oran * toplam) }))
  const burada = durak.find((s) => s.adim === adim)
  const sonraki = durak.find((s) => s.adim > adim)
  return {
    baslik: burada ? burada.burada : `${sonraki.ad} yolundasın`,
    kalan: sonraki ? `${sonraki.yonelme} ${sonraki.adim - adim} dua kaldı` : '',
  }
}
