import { useEffect, useRef } from 'react'
import RekatDugmesi from '../RekatDugmesi'
import Tus from '../Tus'
import useHava from '../../hooks/useHava'
import { SAAT, dakikalar, kisaAd, listeAdi, say } from '../../lib/ilerleme'
import { FENER, cami, ev, servi } from './cizimler'
import { Gok, Ham, Yagis } from './Gok'
import { gokyuzu } from './renkler'

const ARA = 52
const UST = 300

export default function YolListe({ liste, detay, bilinenMi, onDegistir, onAc, onRekat, onGeri, vakitler, havaAcik, karanlik }) {
  const hava = useHava(havaAcik)
  const simdi = vakitler?.simdi ?? new Date()
  const g = gokyuzu(simdi.getHours() * 60 + simdi.getMinutes(), dakikalar(vakitler?.bugun), hava?.tur, karanlik)
  const s = say(liste, detay, bilinenMi)
  const cuma = Boolean(vakitler?.cuma)
  const namaz = Boolean(SAAT[liste.id]) || liste.id === 'vitir'
  const kalan = s.toplam - s.bilinen
  const saat = vakitler?.bugun?.[SAAT[liste.id]]
  const kar = hava?.tur === 'kar'

  const boy = UST + (s.toplam - 1) * ARA + 90
  const yer = s.idler.map((_, i) => [195 + Math.round((92 - Math.min(i, 12) * 4.5) * Math.sin(i * 1.02 + 2.9)), boy - 70 - i * ARA])
  const durak = [...yer, [195, 246]]
  let yol = `M${durak[0][0]} ${boy + 10}L${durak[0]}`
  for (let i = 1; i < durak.length; i++) {
    const [a, b] = durak[i - 1]
    const [c, d] = durak[i]
    const e = (b - d) / 2
    yol += `C${a} ${b - e} ${c} ${d + e} ${c} ${d}`
  }

  // Açılınca sıradaki duraya kaydır
  const kok = useRef(null)
  useEffect(() => {
    const el = kok.current?.querySelector('[data-siradaki]')
    if (!el) return
    const kare = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect()
      if (r.bottom > window.innerHeight - 40) window.scrollTo({ top: window.scrollY + r.top - window.innerHeight * 0.55 })
    })
    return () => cancelAnimationFrame(kare)
  }, [])

  const tikla = (id) => {
    navigator.vibrate?.(12)
    onDegistir(id)
  }

  const kenar = []
  for (let i = 0, yy = 372; yy < boy - 60; i++, yy += 96) {
    kenar.push(i % 2 ? ev(354, yy, 0.95, '#FFF0D2', ['#3F7FA6', '#D9573F'][(i >> 1) % 2]) : ev(34, yy, 0.95, '#FFE9D6', ['#D9573F', '#7A5AA6'][(i >> 1) % 2]))
    kenar.push(servi(i % 2 ? 20 : 370, yy + 34, 0.95, kar ? '#5E8F80' : undefined))
  }

  return (
    <div className="-mx-5 -mb-12 -mt-6" ref={kok}>
      <div className="sticky top-0 z-20 px-3 pt-3">
        <div className="rounded-2xl bg-(--y-panel) text-(--y-yazi) shadow-[0_3px_12px_rgb(18_63_56/0.25)]">
        <div className="flex items-center gap-1 py-1 pl-1 pr-4">
          <button type="button" onClick={onGeri} aria-label="Geri" className="flex h-11 w-11 shrink-0 items-center justify-center">
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5l-5 5 5 5" />
            </svg>
          </button>
          <h1 className="min-w-0 flex-1 text-xl font-bold leading-tight">
            {namaz ? `${listeAdi(liste, cuma)} yolu` : liste.ad}
          </h1>
          <p className="shrink-0 text-right text-[15px] font-semibold leading-tight">
            {namaz ? (kalan ? `Camiye ${kalan} dua` : 'Camiye vardın') : kalan ? `${kalan} dua kaldı` : 'Hepsi tamam'}
            {saat && <span className="block text-sm tabular-nums">{saat}</span>}
          </p>
        </div>
        <RekatDugmesi listeId={liste.id} cuma={cuma} onAc={onRekat} className="rounded-b-2xl bg-(--y-kutu) px-4" />
        </div>
      </div>

      <svg viewBox={`0 0 390 ${boy}`} className={`${namaz ? '-mt-[6.75rem]' : '-mt-16'} block w-full`}>
        <Gok g={g} hava={hava?.tur} boy={260} />
        <g style={{ isolation: 'isolate' }}>
          <path d={`M0 226Q80 200 195 214T390 218V${boy}H0z`} fill={kar ? '#E3ECF2' : '#8CC56B'} />
          <path d={`M0 400Q150 360 390 410V${boy}H0z`} fill={kar ? '#EEF3F7' : '#9CCF75'} />
          <path d={`M0 620Q180 580 390 630V${boy}H0z`} fill={kar ? '#F7FAFC' : '#8FC66C'} />
          <path d={yol} fill="none" stroke={kar ? '#7D93A8' : '#6D8F4C'} strokeWidth="32" opacity="0.35" transform="translate(0 5)" />
          <path d={yol} fill="none" stroke="#FFF6E3" strokeWidth="30" strokeLinecap="round" />
          <path d={yol} fill="none" stroke="#DCC59A" strokeWidth="2.5" strokeDasharray="1 10" strokeLinecap="round" />
          <path d={`M0 226Q80 200 195 214T390 218V${boy}H0z`} fill={g.ton} style={{ mixBlendMode: 'multiply' }} />
        </g>
        <Ham d={cami('#4E8FA8', '#FFFDF6', 64)} transform="translate(195 240) scale(1.6)" />
        <Ham d={servi(52, 262, 1.1) + servi(72, 268, 0.9) + servi(330, 262, 1.1) + servi(350, 270, 0.9) + kenar.join('')} />
        <Yagis hava={hava?.tur} />

        {s.idler.map((id, i) => {
          const [x, y] = yer[i]
          const ad = kisaAd(id, detay)
          const b = bilinenMi(id)
          const sira = id === s.ilkEksik
          const r = sira ? 20 : 15
          const w = ad.length * (sira ? 9 : 7.9) + 22
          const sol = x > 195
          const lx = sol ? x - r - 7 - w : x + r + 7
          return (
            <g key={id} data-siradaki={sira ? '' : undefined}>
              <Tus onClick={() => onAc(id)} etiket={`${detay[id].ad} çalış`}>
                <rect x={lx - 4} y={y - 24} width={w + 8} height="48" fill="transparent" />
                <rect x={lx} y={y - (sira ? 16 : 14)} width={w} height={sira ? 32 : 28} rx={sira ? 16 : 14} fill={sira ? '#D42A5F' : 'var(--y-panel)'} />
                <text x={lx + w / 2} y={y + (sira ? 6 : 5)} textAnchor="middle" fontSize={sira ? 17 : 15} fontWeight="600" fill={sira ? '#fff' : 'var(--y-yazi)'}>
                  {ad}
                </text>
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
                <circle cx={x} cy={y} r="24" fill="transparent" />
                {sira ? (
                  <Ham d={FENER} transform={`translate(${x} ${y + 6}) scale(0.95)`} />
                ) : (
                  <>
                    <circle cx={x} cy={y + 3} r={r} fill={b ? '#07604C' : '#CDB78C'} />
                    <circle cx={x} cy={y} r={r} fill={b ? '#0E8F72' : '#fff'} />
                    {b ? (
                      <path className="k-pop" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} d={`M${x - 5.5} ${y}l4 4 7-8`} stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    ) : (
                      <circle cx={x} cy={y} r="4" fill="#CDB78C" />
                    )}
                  </>
                )}
              </g>
            </g>
          )
        })}
      </svg>
      <p className="bg-[#123f38] px-5 py-4 text-center text-[15px] font-semibold text-white">Yuvarlağa dokun: ezberledim. İsme dokun: çalış.</p>
    </div>
  )
}
