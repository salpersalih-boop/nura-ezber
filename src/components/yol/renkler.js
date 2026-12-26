// Gökyüzü renkleri: ezan vakitleri arasında yavaşça karışır, havaya göre grileşir.
const cozumle = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const karis = (a, b, k) => {
  const [x, y] = [cozumle(a), cozumle(b)]
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('')
}

// gok: üst, orta, ufuk; ton: yeryüzünün üstüne çarpılan renk; gunduz: 0 gece, 1 gündüz
const GECE = { gok: ['#0a1038', '#1c2360', '#3b3f86'], ton: '#646fae', yildiz: 1, nur: 0.8, gunduz: 0 }
const SEHER = { gok: ['#2c3a78', '#8a6aa0', '#f0a58a'], ton: '#a7a0cc', yildiz: 0.4, nur: 0.6, gunduz: 0.35 }
const SABAH = { gok: ['#4b7fc2', '#f6b7b2', '#ffe3b0'], ton: '#ffeeea', yildiz: 0, nur: 0.5, gunduz: 0.9 }
const OGLE = { gok: ['#1f76be', '#6dbdeb', '#cbebf7'], ton: '#ffffff', yildiz: 0, nur: 0.35, gunduz: 1 }
const AKSAMUSTU = { gok: ['#5b3a86', '#ee6c4d', '#ffc46b'], ton: '#ffd5b6', yildiz: 0, nur: 0.95, gunduz: 0.8 }
const ALACA = { gok: ['#2b2a6b', '#c4577f', '#ffb27a'], ton: '#cf9fb4', yildiz: 0.5, nur: 0.9, gunduz: 0.3 }

const KAPALI = {
  yagmur: { oran: 0.85, gunduz: ['#4b5d73', '#8296a8', '#b9c6ce'], ton: '#b9c8d2' },
  kar: { oran: 0.8, gunduz: ['#56708f', '#a9bed2', '#e3ecf2'], ton: '#dde6f0' },
  sisli: { oran: 0.7, gunduz: ['#66788a', '#a9b6bf', '#d3dadd'], ton: '#ccd5da' },
  bulutlu: { oran: 0.55, gunduz: ['#56718c', '#94abba', '#cbd6db'], ton: '#d3dce2' },
}
const KAPALI_GECE = ['#121829', '#262e49', '#414a66']

const araKarisim = (a, b, k) => ({
  gok: a.gok.map((r, i) => karis(r, b.gok[i], k)),
  ton: karis(a.ton, b.ton, k),
  yildiz: a.yildiz + (b.yildiz - a.yildiz) * k,
  nur: a.nur + (b.nur - a.nur) * k,
  gunduz: a.gunduz + (b.gunduz - a.gunduz) * k,
})

// Karanlık modda sahne aynı saati ve havayı gösterir, yalnızca ışığı kısılır
const kis = (g) => ({
  ...g,
  gok: g.gok.map((r, i) => karis(r, ['#0b1030', '#141a40', '#232a5c'][i], 0.5)),
  ton: karis(g.ton, '#59629c', 0.5),
  bulut: g.bulut && karis(g.bulut, '#1a2140', 0.45),
})

export function gokyuzu(su, t, hava, karanlik = false) {
  const g = hesapla(su, t, hava)
  return karanlik && g.gunduz > 0.2 ? kis(g) : g
}

function hesapla(su, t, hava) {
  const duraklar = [
    [t.imsak - 20, GECE],
    [t.imsak + 25, SEHER],
    [t.gunes + 5, SABAH],
    [t.gunes + 110, OGLE],
    [t.ikindi, OGLE],
    [t.aksam - 40, AKSAMUSTU],
    [t.aksam - 5, AKSAMUSTU],
    [t.aksam + 25, ALACA],
    [t.yatsi, GECE],
  ]
  let g = GECE
  for (let i = 0; i < duraklar.length - 1; i++) {
    const [a, ga] = duraklar[i]
    const [b, gb] = duraklar[i + 1]
    if (su >= a && su < b) g = araKarisim(ga, gb, (su - a) / (b - a))
  }
  // Güneş doğudan (sağ) batıya (sol) yay çizer; gece ay sabit durur
  const p = (su - t.gunes) / (t.aksam - t.gunes)
  const gunes = p > -0.03 && p < 1.03 ? { x: 345 - 285 * Math.max(0, p) ** 1.8, y: 214 - 112 * Math.sin(Math.PI * Math.min(1, Math.max(0, p)) ** 0.8) } : null

  const k = KAPALI[hava]
  if (!k) return { ...g, gunes, ay: !gunes && g.yildiz > 0.45 }
  const gri = KAPALI_GECE.map((r, i) => karis(r, k.gunduz[i], g.gunduz))
  return {
    ...g,
    gok: g.gok.map((r, i) => karis(r, gri[i], k.oran)),
    ton: karis(g.ton, karis('#5a6488', k.ton, g.gunduz), k.oran),
    yildiz: 0,
    gunes: null,
    ay: false,
    bulut: karis('#2c3550', { yagmur: '#6e8194', kar: '#e6edf3', sisli: '#b4c0c8', bulutlu: '#c3ced6' }[hava], g.gunduz),
  }
}
