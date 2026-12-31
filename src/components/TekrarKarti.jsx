import { kisaAd } from '../lib/ilerleme'

// Ana ekranda: "Bugün tekrar et"
export default function TekrarKarti({ bekleyen, detay, onAc, className = '' }) {
  if (!bekleyen?.length) return null
  const adlar = bekleyen.slice(0, 2).map((id) => kisaAd(id, detay)).join(', ')
  const kalan = bekleyen.length - 2
  return (
    <button type="button" onClick={onAc} className={`flex w-full items-center justify-between gap-3 text-left transition active:scale-[0.98] ${className}`}>
      <span className="min-w-0">
        <span className="block text-base font-bold leading-tight">Bugün {bekleyen.length} tekrarın var</span>
        <span className="block text-[15px] font-medium leading-snug">
          {adlar}
          {kalan > 0 && ` ve ${kalan} dua daha`}
        </span>
      </span>
      <span className="shrink-0 text-base font-bold">Tekrar et</span>
    </button>
  )
}
