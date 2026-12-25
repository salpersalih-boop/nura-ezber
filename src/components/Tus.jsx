// SVG içindeki dokunulabilir parça (klavyeyle de çalışır)
export default function Tus({ onClick, etiket, className = '', children, ...diger }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={etiket}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick()
        }
      }}
      className={`svg-tus ${className}`}
      {...diger}
    >
      {children}
    </g>
  )
}
