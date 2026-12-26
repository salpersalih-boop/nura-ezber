import { useEffect, useState } from 'react'
import Tus from '../Tus'

export const RENK = {
  ortak: { ad: 'Her namazda', ana: '#FFB020', acik: '#FFE59A', koyu: '#FF8A00', sonuk: 'var(--v-ortak)' },
  sure: { ad: 'Sureler', ana: '#19C2AE', acik: '#A8FFE9', koyu: '#00907F', sonuk: 'var(--v-sure)' },
  sonra: { ad: 'Namaz sonrası', ana: '#4D8DFF', acik: '#B9DCFF', koyu: '#1C4FE0', sonuk: 'var(--v-sonra)' },
  kunut: { ad: 'Kunut', ana: '#F0508F', acik: '#FFC1DC', koyu: '#C41762', sonuk: 'var(--v-kunut)' },
}

export function camlar({ namazlar, gruplar, detay }) {
  const hepsi = [...new Set([...namazlar, ...gruplar].flatMap((l) => l.okuma_sirasi))].filter((id) => detay[id])
  const sonrasi = gruplar.find((l) => l.id === 'namaz-sonrasi')?.okuma_sirasi ?? []
  const turu = (id) =>
    namazlar.every((n) => n.okuma_sirasi.includes(id)) ? 'ortak' : sonrasi.includes(id) ? 'sonra' : id.startsWith('kunut') ? 'kunut' : 'sure'
  return Object.fromEntries(Object.keys(RENK).map((k) => [k, hepsi.filter((id) => turu(id) === k)]))
}

const CX = 195
const CY = 226
const W = 172
const ALT = CY + W + 36
const CERCEVE = `M${CX - W} ${ALT}V${CY}A${W} ${W} 0 0 1 ${CX + W} ${CY}V${ALT}z`
const P = (r, a) => {
  const x = ((a - 90) * Math.PI) / 180
  return `${(CX + r * Math.cos(x)).toFixed(2)} ${(CY + r * Math.sin(x)).toFixed(2)}`
}
const yaprak = (r1, r2, a1, a2) => {
  const o = (a1 + a2) / 2
  const rm = r1 + (r2 - r1) * 0.6
  const k = (o - a1) * 0.3
  return `M${P(r1, a1)}L${P(rm, a1)}Q${P(r2 - 2, a1 + k)} ${P(r2, o)}Q${P(r2 - 2, a2 - k)} ${P(rm, a2)}L${P(r1, a2)}A${r1} ${r1} 0 0 0 ${P(r1, a1)}z`
}
const BAKLAVA = Array.from({ length: 9 }, (_, i) =>
  Array.from({ length: 4 }, (_, j) => [CX - W + (i * W) / 4, CY + 70 + j * 38 + (i % 2 ? 19 : 0), (i + j) % 2]),
).flat()

// Bu oturumda en son yanık görülen camlar; yenileri yavaşça aydınlanır
let sonYanan = null
export function useYeniYanan(yanan) {
  const anahtar = yanan.join()
  const [yeni] = useState(() => new Set(sonYanan ? yanan.filter((id) => !sonYanan.has(id)) : []))
  useEffect(() => {
    sonYanan = new Set(anahtar.split(','))
  }, [anahtar])
  return yeni
}

export function GulPencere({ gruplar, detay, bilinenMi, onDuaAc, children }) {
  const ic = gruplar.ortak.map((id) => [id, 'ortak'])
  const dis = ['sure', 'sonra', 'kunut'].flatMap((k) => gruplar[k].map((id) => [id, k]))
  const yanan = [...ic, ...dis].filter(([id]) => bilinenMi(id)).map(([id]) => id)
  const yeni = useYeniYanan(yanan)
  const cam = (dizi, r1, r2) =>
    dizi.map(([id, k], i) => ({ id, k, d: yaprak(r1, r2, (i * 360) / dizi.length, ((i + 1) * 360) / dizi.length) }))
  const parca = [...cam(dis, 92, 154), ...cam(ic, 44, 106)]
  const isik = parca.filter((p) => bilinenMi(p.id)).map((p) => <path key={p.id} d={p.d} fill={RENK[p.k].ana} />)

  return (
    <svg viewBox="0 20 390 440" className="relative z-0 block w-full overflow-visible" aria-label="Ezber penceresi">
      <defs>
        <filter id="v-par" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" /></filter>
        <filter id="v-yer" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30" /></filter>
        <linearGradient id="v-tas" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--v-tas1)" /><stop offset="1" stopColor="var(--v-tas2)" /></linearGradient>
        <clipPath id="v-kes"><path d={CERCEVE} /></clipPath>
        {Object.entries(RENK).map(([k, r]) => (
          <radialGradient key={k} id={`v-${k}`} gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="158">
            <stop offset="0.22" stopColor={r.acik} />
            <stop offset="0.62" stopColor={r.ana} />
            <stop offset="1" stopColor={r.koyu} />
          </radialGradient>
        ))}
      </defs>
      <g transform="translate(0 560) scale(1 0.7) translate(0 -226)" filter="url(#v-yer)" opacity="0.4" pointerEvents="none">{isik}</g>
      <path d={CERCEVE} fill="none" stroke="url(#v-tas)" strokeWidth="24" />
      <path d={CERCEVE} fill="var(--v-dip)" />
      <g clipPath="url(#v-kes)">
        {BAKLAVA.map(([x, y, t], i) => (
          <path key={i} d={`M${x} ${y - 19}l${W / 8} 19-${W / 8} 19-${W / 8}-19z`} fill={t ? 'var(--v-bak2)' : 'var(--v-bak1)'} stroke="#07070F" strokeWidth="2.5" />
        ))}
        <circle cx={CX} cy={CY} r="160" fill="var(--v-daire)" />
        <g filter="url(#v-par)" opacity="0.75" pointerEvents="none">{isik}</g>
        {parca.map(({ id, k, d }) => {
          const b = bilinenMi(id)
          return (
            <Tus key={id} onClick={() => onDuaAc(id)} etiket={`${detay[id].ad}, ${b ? 'ezberlendi' : 'ezberlenmedi'}`}>
              <path d={d} fill={RENK[k].sonuk} />
              {b && <path d={d} fill={`url(#v-${k})`} className={yeni.has(id) ? 'v-yak' : ''} />}
              <path d={d} fill="none" stroke="#07070F" strokeWidth="4.5" strokeLinejoin="round" />
            </Tus>
          )
        })}
        {/* cam yüzeyindeki yansıma */}
        <path d="M60 60L150 60 20 320V140zM250 60h34L110 400H76z" fill="#fff" opacity="0.06" pointerEvents="none" />
        <circle cx={CX} cy={CY} r="45" fill="#FFF0BD" stroke="#07070F" strokeWidth="4.5" />
      </g>
      <path d={CERCEVE} fill="none" stroke="#07070F" strokeWidth="4" pointerEvents="none" />
      {children}
    </svg>
  )
}
