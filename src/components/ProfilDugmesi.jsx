export default function ProfilDugmesi({ onClick, className = '' }) {
  return (
    <button type="button" onClick={onClick} aria-label="Profil ve ayarlar" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition active:scale-95 ${className}`}>
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="8.500" r="3.800" />
        <path d="M4.500 20c.8-3.800 3.800-5.800 7.500-5.800s6.700 2 7.500 5.800" />
      </svg>
    </button>
  )
}
