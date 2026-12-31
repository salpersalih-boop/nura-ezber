import RekatDugmesi from '../RekatDugmesi'
import Tus from '../Tus'
import { SAAT, kisaAd, listeAdi, say } from '../../lib/ilerleme'
import { useYeniYanan } from './Vitray'

const CAM = [['#FFE08A', '#FFA51F'], ['#A6F5E4', '#17B8A4'], ['#BFDCFF', '#4583F5'], ['#FFC4D9', '#EE4F8C'], ['#DCC8FF', '#8F63EA'], ['#D4F5A6', '#77BE3B']]
const SIRA = [0, 4, 2, 3, 1, 5, 2, 0, 3, 4, 1, 5, 0, 2]
const SOL = 27
const EN = 336
const BOY = 134
const UST = 96

// Uzun adı iki satıra böl
function satirla(ad, sutun) {
  if (sutun < 3 || ad.length < 11 || !ad.includes(' ')) return [ad]
  const k = ad.split(' ')
  let en = [ad]
  let fark = Infinity
  for (let i = 1; i < k.length; i++) {
    const [a, b] = [k.slice(0, i).join(' '), k.slice(i).join(' ')]
    if (Math.abs(a.length - b.length) < fark) {
      fark = Math.abs(a.length - b.length)
      en = [a, b]
    }
  }
  return en
}

export default function VitrayListe({ liste, detay, bilinenMi, onDegistir, onAc, onRekat, onGeri, vakitler }) {
  const s = say(liste, detay, bilinenMi)
  const yeni = useYeniYanan(s.idler.filter(bilinenMi))
  const saat = vakitler?.bugun?.[SAAT[liste.id]]
  const sira = Math.ceil(s.toplam / 3)
  const alt = UST + sira * BOY - 14
  const cerceve = `M${SOL} ${alt}V164A168 128 0 0 1 ${SOL + EN} 164V${alt}z`

  const parca = s.idler.map((id, i) => {
    const j = Math.floor(i / 3)
    const adet = j === sira - 1 ? s.toplam - j * 3 : 3
    const w = EN / adet
    const x = SOL + (i % 3) * w
    const y = UST + j * BOY
    const o = x + w / 2
    const tepe = j ? `M${x} ${y}Q${x + w * 0.07} ${y - 24} ${o} ${y - 34}Q${x + w * 0.93} ${y - 24} ${x + w} ${y}` : `M${x} ${y - 70}H${x + w}V${y}`
    return { id, adet, o, y: y + BOY / 2 - 22 + (j ? 0 : 1), d: `${tepe}V${y + BOY}H${x}z`, renk: SIRA[i % SIRA.length] }
  })

  const tikla = (id) => {
    navigator.vibrate?.(12)
    onDegistir(id)
  }

  return (
    <div className="-mt-2">
      <div className="flex items-center gap-1">
        <button type="button" onClick={onGeri} aria-label="Geri" className="-ml-3 flex h-11 w-11 shrink-0 items-center justify-center">
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5l-5 5 5 5" />
          </svg>
        </button>
        <h1 className="min-w-0 flex-1 text-xl font-bold leading-tight">
          {listeAdi(liste, vakitler?.cuma)}
          {saat && <span className="ml-2 text-base font-semibold tabular-nums text-(--v-soluk)">{saat}</span>}
        </h1>
        <p className="shrink-0 text-[15px] font-semibold">{s.bilinen === s.toplam ? 'Hepsi yanıyor' : `${s.bilinen} cam yanıyor, ${s.toplam - s.bilinen} kaldı`}</p>
      </div>

      <RekatDugmesi listeId={liste.id} cuma={Boolean(vakitler?.cuma)} onAc={onRekat} className="mb-3 mt-1 rounded-b rounded-t-xl bg-(--v-kutu) px-3.5" />

      <svg viewBox={`0 14 390 ${alt + 10}`} className="-mx-5 block w-[calc(100%+2.5rem)] max-w-none">
        <defs>
          <filter id="l-par" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
          <linearGradient id="l-tas" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--v-tas1)" /><stop offset="1" stopColor="var(--v-tas2)" /></linearGradient>
          <clipPath id="l-kes"><path d={cerceve} /></clipPath>
          {CAM.map(([a, b], i) => (
            <linearGradient key={i} id={`l-${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
          ))}
        </defs>
        <path d={cerceve} fill="#07070F" stroke="url(#l-tas)" strokeWidth="22" />
        <g clipPath="url(#l-kes)">
          {parca.map(({ id, adet, o, y, d, renk }) => {
            const b = bilinenMi(id)
            const simdiki = id === s.ilkEksik
            const satir = satirla(kisaAd(id, detay), adet)
            const yazi = b ? '#1A1030' : simdiki ? 'var(--v-sirayazi)' : 'var(--v-bosyazi)'
            return (
              <g key={id}>
                <Tus onClick={() => onAc(id)} etiket={`${detay[id].ad} çalış`}>
                  <path d={d} fill={simdiki ? 'var(--v-sira)' : 'var(--v-bos)'} />
                  {b && <path d={d} fill={`url(#l-${renk})`} className={yeni.has(id) ? 'v-yak' : ''} />}
                  <path d={d} fill="none" stroke="#07070F" strokeWidth="5" strokeLinejoin="round" />
                  {satir.map((t, n) => (
                    <text key={n} x={o} y={y + (n - (satir.length - 1) / 2) * 19} textAnchor="middle" fontSize="16" fontWeight="700" fill={yazi}
                      {...(t.length > 12 && adet === 3 ? { textLength: 98, lengthAdjust: 'spacingAndGlyphs' } : {})}>
                      {t}
                    </text>
                  ))}
                </Tus>
                <g
                  role="checkbox"
                  aria-checked={b}
                  aria-label={`${detay[id].ad} ezberlendi`}
                  tabIndex={0}
                  className="svg-tus"
                  onClick={() => tikla(id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      tikla(id)
                    }
                  }}
                >
                  <circle cx={o} cy={y + 34} r="22" fill="transparent" />
                  <circle cx={o} cy={y + 34} r="11" fill={b ? '#1A1030' : 'transparent'} stroke={yazi} strokeWidth="2" />
                  {b && <path d={`M${o - 4.5} ${y + 34}l3.300 3.300 5.800-6.600`} fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
                </g>
              </g>
            )
          })}
        </g>
        <path d={cerceve} fill="none" stroke="#07070F" strokeWidth="4" pointerEvents="none" />
      </svg>
      <p className="mt-4 text-center text-[15px] font-semibold text-(--v-soluk)">Cama dokun: çalış. Yuvarlağa dokun: ezberledim.</p>
    </div>
  )
}
