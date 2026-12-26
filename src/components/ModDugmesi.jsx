// Gökyüzü anahtarı: gündüz solda güneş ve bulutlar, gece sağda ay ve yıldızlar.
// Dokununca güneş kayarak aya dönüşür.
const BULUT = 'M-9 3a3.500 3.500 0 0 1 1-6.800 5 5 0 0 1 9.300-1.500 4.300 4.300 0 0 1 6.700 3.300A2.600 2.600 0 0 1 8 3z'
const YILDIZ = 'M0-3l.9 1.900 2.100.300-1.500 1.500.400 2.100L0 1.800l-1.900 1 .400-2.100L-3-.8l2.100-.300z'

export default function ModDugmesi({ karanlik, onMod, className = '' }) {
  const kay = 'transition-all duration-500 ease-in-out'
  return (
    <button
      type="button"
      role="switch"
      aria-checked={karanlik}
      aria-label="Karanlık mod"
      onClick={() => onMod(karanlik ? 'aydinlik' : 'karanlik')}
      className={`flex h-11 shrink-0 items-center justify-center px-1.5 active:scale-95 ${className}`}
    >
      <svg viewBox="0 0 70 34" className="h-[1.85rem] w-auto overflow-hidden rounded-full" aria-hidden="true">
        <rect width="70" height="34" fill="#5DB8F2" />
        <rect width="70" height="34" fill="#232C6B" className={kay} style={{ opacity: karanlik ? 1 : 0 }} />

        <g fill="#fff" className={kay} style={{ opacity: karanlik ? 1 : 0, transform: karanlik ? 'none' : 'translateY(-14px)' }}>
          <path d={YILDIZ} transform="translate(13 10)" />
          <path d={YILDIZ} transform="translate(27 23) scale(0.8)" />
          <circle cx="22" cy="7" r="1.100" />
          <circle cx="10" cy="24" r="1.300" />
          <circle cx="33" cy="12" r="1.100" />
        </g>
        <g className={kay} style={{ opacity: karanlik ? 0 : 1, transform: karanlik ? 'translateY(20px)' : 'none' }}>
          <path d={BULUT} fill="#EAF6FF" transform="translate(61 17)" />
          <path d={BULUT} fill="#fff" transform="translate(51 29) scale(1.500)" />
        </g>

        <g className={kay} style={{ transform: karanlik ? 'translateX(36px)' : 'none' }}>
          <circle cx="17" cy="17" r="25" fill="#fff" opacity="0.12" />
          <circle cx="17" cy="17" r="19" fill="#fff" opacity="0.14" />
          <circle cx="17" cy="17" r="13" fill="#FFC531" />
          <circle cx="13.500" cy="13" r="4" fill="#FFE08A" />
          <g className={kay} style={{ opacity: karanlik ? 1 : 0 }}>
            <circle cx="17" cy="17" r="13.200" fill="#E9ECF8" />
            <circle cx="13" cy="13" r="3" fill="#C3C9E3" />
            <circle cx="21" cy="19" r="4" fill="#C3C9E3" />
            <circle cx="14" cy="23" r="2" fill="#C3C9E3" />
          </g>
        </g>
      </svg>
    </button>
  )
}
