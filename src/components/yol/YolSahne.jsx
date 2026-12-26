import { useEffect, useState } from 'react'
import { hareketAcik } from '../../hooks/useAyarlar'
import { Gok, Ham, Yagis } from './Gok'
import { YOL, SEHIRLER, konum } from './rota'
import { FENER, ankara, cami, hurma, kabe, konya, kopru, minare, sam, servi } from './cizimler'

const TAK = 'namaz-pratik:yol-adim'
const DAG = 'M0 262L40 228 84 252 130 216 170 246H230L268 214 318 250 352 226 390 256'
const m = konum(1)
const HAREM = `<g transform="translate(${m.x} ${m.y + 2})">${minare(-66, 66, '#FFF6E2', '#DCC9A5')}${minare(-44, 54, '#FFF6E2', '#DCC9A5')}${minare(44, 54, '#FFF6E2', '#DCC9A5')}${minare(66, 66, '#FFF6E2', '#DCC9A5')}</g>${kabe(m.x, m.y + 4, 1.05)}`
const REVAK = `<path d="M-76 2V-14H76V2z" fill="#F6EEDC"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${-74 + i * 11.6} 2v-8a4 4 0 0 1 8 0v8z" fill="#C9A878"/>`).join('')}`

// Şehir yapıları: yola göre kayma ve ölçek
const YAPI = {
  Ankara: [64, -6, 0.95, ankara],
  Konya: [-60, 4, 0.95, konya],
  Adana: [92, 14, 0.8, kopru],
  Şam: [-86, 30, 0.72, sam],
  Medine: [66, 7, 0.46, cami('#1E9E62', '#FFF6E2', 58)],
}

// Son bakıştan beri ezberlenen adımları yürüyerek gösterir
function useYuruyus(adim) {
  const [yer, setYer] = useState(() => {
    try {
      const k = sessionStorage.getItem(TAK)
      return k === null ? adim : Number(k) || 0
    } catch {
      return adim
    }
  })
  useEffect(() => {
    try {
      sessionStorage.setItem(TAK, String(adim))
    } catch {
      // kayıt yapılamazsa sorun değil
    }
    const bas = yer
    if (bas === adim) return
    if (!hareketAcik()) {
      setYer(adim)
      return
    }
    let kare
    const t0 = performance.now() + 350
    const sure = Math.min(2600, 900 + Math.abs(adim - bas) * 250)
    const cal = (an) => {
      const p = Math.min(1, Math.max(0, (an - t0) / sure))
      setYer(bas + (adim - bas) * (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2))
      if (p < 1) kare = requestAnimationFrame(cal)
    }
    kare = requestAnimationFrame(cal)
    return () => cancelAnimationFrame(kare)
    // yalnızca adım değişince
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adim])
  return yer
}

export default function YolSahne({ g, hava, adim, toplam }) {
  const yer = useYuruyus(adim)
  const isaret = konum(yer / toplam)
  const kar = hava === 'kar'
  const cam = kar ? '#5E8F80' : undefined
  const gece = g.gunduz < 0.35

  return (
    <svg viewBox="0 36 390 622" className="block w-full" role="img" aria-label={`Mekke yolunda ${toplam} adımın ${adim} tanesi tamam`}>
      <Gok g={g} hava={hava} />
      <defs>
        <radialGradient id="y-nur">
          <stop offset="0" stopColor="#fff1c2" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={m.x} cy={m.y - 24} r="105" fill="url(#y-nur)" opacity={g.nur} />

      <g style={{ isolation: 'isolate' }}>
        <path d={`${DAG}V320H0z`} fill="#8E4568" />
        <path d="M0 268Q100 244 195 256T390 262V660H0z" fill="#F0B577" />
        <path d="M0 330Q90 292 210 322T390 306V660H0z" fill="#E9A35F" />
        <path d="M0 392Q120 356 240 388T390 374V660H0z" fill={kar ? '#E6CBA0' : '#D9A45B'} />
        <path d="M0 452L50 412 96 440 150 404 206 446 262 408 318 442 390 404V660H0z" fill={kar ? '#B4C4D2' : '#7F9A86'} />
        <path d="M50 412l12 9-8 3-9-2-9 2zM150 404l14 11-9 1-8-3-10 2zM262 408l13 9-9 2-8-3-8 1z" fill="#fff" />
        <path d="M0 470Q130 440 250 470T390 462V660H0z" fill={kar ? '#EAF1F6' : '#9DBB6B'} />
        <path d="M0 540Q140 508 260 538T390 526V660H0z" fill={kar ? '#F7FAFC' : '#7FAE62'} />
        <Ham d={REVAK} transform={`translate(${m.x} ${m.y + 2})`} />
        <path d={YOL} fill={kar ? '#7D93A8' : '#8B6A48'} opacity="0.35" transform="translate(0 5)" />
        <path d={YOL} fill="#FFF3DC" />
        <circle cx={konum(0).x} cy={konum(0).y} r="19" fill="#FFF3DC" />
        <path d={`${DAG}V660H0z`} fill={g.ton} style={{ mixBlendMode: 'multiply' }} />
      </g>

      <Ham d={HAREM} />
      <Ham d={hurma(330, 398, 0.7) + hurma(346, 404, 0.55) + servi(352, 520, 0.8, cam) + servi(366, 526, 0.65, cam) + servi(20, 604, 0.8, cam)} />

      {Array.from({ length: toplam - 1 }, (_, i) => {
        const k = i + 1
        const p = konum(k / toplam)
        const r = 8 - 3.6 * p.t
        const tamam = k <= yer + 0.01
        if (Math.abs(k - yer) < 0.4) return null
        return (
          <g key={k}>
            <circle cx={p.x} cy={p.y} r={r} fill={tamam ? '#0E8F72' : '#E3CDA6'} />
            {tamam && (
              <path
                d="M-6 0l4.5 4.5 8-9"
                transform={`translate(${p.x} ${p.y}) scale(${r / 13})`}
                stroke="#fff"
                strokeWidth="3.4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </g>
        )
      })}

      {SEHIRLER.slice(0, 5).map((s) => {
        const [dx, dy, olcek, cizim] = YAPI[s.ad]
        const p = konum(s.oran)
        const vardi = Math.round(s.oran * toplam) <= adim
        const w = s.ad.length * 8.6 + 16
        return (
          <g key={s.ad} transform={`translate(${p.x + dx} ${p.y + dy})`}>
            <Ham d={cizim} transform={`scale(${olcek})`} />
            <rect x={-w / 2} y="3" width={w} height="19" rx="9.5" fill={vardi ? '#0B5F4D' : '#5A2B4B'} />
            <text y="17.5" textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff">{s.ad}</text>
          </g>
        )
      })}
      {gece && (
        <g fill="#FFD56B">
          {[-29, -14, 4, 20, 31].map((dx) => (
            <g key={dx} transform={`translate(${konum(0).x + 68 + dx} ${konum(0).y - 10})`}>
              <circle r="6" opacity="0.3" />
              <rect x="-2" y="-2" width="4" height="4" />
            </g>
          ))}
        </g>
      )}
      <Yagis hava={hava} />
      <Ham d={FENER} transform={`translate(${isaret.x} ${isaret.y}) scale(${0.95 - isaret.t * 0.25})`} />
    </svg>
  )
}

// 25 duanın hepsi bitince: Kâbe'nin önü
export function VarisSahne({ g }) {
  return (
    <svg viewBox="0 36 390 604" className="block w-full" role="img" aria-label="Kâbe">
      <Gok g={{ ...g, gunes: null, bulut: null, ay: false }} boy={450} />
      <defs>
        <radialGradient id="y-nur2">
          <stop offset="0" stopColor="#ffe9ae" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
        <clipPath id="y-avlu"><rect y="414" width="390" height="226" /></clipPath>
      </defs>
      <circle cx="195" cy="360" r="250" fill="url(#y-nur2)" />
      <path d="M0 410V358H390V410z" fill="#EADDC2" />
      <path d="M0 358V351H390V358z" fill="#FFF6E2" />
      {Array.from({ length: 17 }, (_, i) => (
        <path key={i} d={`M${2 + i * 23} 410v-24a8.500 10 0 0 1 17 0v24z`} fill="#A98456" />
      ))}
      <Ham d={minare(0, 84, '#FFF6E2', '#DCC9A5')} transform="translate(38 360) scale(2.3)" />
      <Ham d={minare(0, 84, '#FFF6E2', '#DCC9A5')} transform="translate(352 360) scale(2.3)" />
      <path d="M0 410H390V660H0z" fill="#F3ECDF" />
      <g clipPath="url(#y-avlu)" fill="none" stroke="#D6C7AB" strokeWidth="3">
        {[70, 108, 150, 196, 246].map((r) => (
          <ellipse key={r} cx="195" cy="490" rx={r * 1.35} ry={r * 0.5} />
        ))}
      </g>
      <ellipse cx="195" cy="494" rx="118" ry="30" fill="#8E7A5E" opacity="0.35" />
      <Ham d={kabe(195, 490, 3.6)} />
    </svg>
  )
}
