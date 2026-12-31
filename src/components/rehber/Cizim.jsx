// Abdest ve namaz çizimleri. Hepsi 320x220 alanda.
const TEN = '#e9b48c'
const TEN2 = '#c98f66'
const SU = '#2f9be0'
const ISLAK = '#54b9f7' // yıkanan yerin üstüne
const E = { ust: '#13806b', ust2: '#0d6151', alt: '#34506b', bas: '#fffaf0' }
const K = { ust: '#a43b68', ust2: '#7f2a4f', alt: '#a43b68', bas: '#fff3dc' }

const Hat = ({ d, r, w, ...d2 }) => <path d={d} fill="none" stroke={r} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...d2} />
const Damla = ({ x, y, s = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-9C5-2 7 1 7 5A7 7 0 0 1-7 5C-7 1-5-2 0-9Z" fill={SU} />

/* ---------- Namaz ---------- */
const Hali = () => (
  <>
    <rect x="34" y="206" width="252" height="9" rx="4.500" fill="#c4483d" />
    <path d="M50 210.500H270" stroke="#f2c14e" strokeWidth="2" strokeDasharray="7 6" />
  </>
)

// Yandan baş; yon derece cinsinden eğim (0 = karşıya bakar)
const YanBas = ({ x, y, yon = 0, k }) => (
  <g transform={`translate(${x} ${y}) rotate(${yon})`}>
    <circle r="17" fill={TEN} />
    <path d="M15-3L22 4L15 7Z" fill={TEN} />
    {k ? (
      <path d="M9-17C-10-27-26-10-22 8C-21 20-22 30-24 36Q-2 46 14 34C12 26 10 20 7 14C2 6 3-6 11-12Z" fill={K.bas} />
    ) : (
      <path d="M-17-3C-17-18-6-20 1-20C10-20 15-14 16-7Q0-1-17-3Z" fill={E.bas} />
    )}
    <circle cx="9.500" cy="-0.500" r="1.800" fill="#3a2a20" />
  </g>
)
const OnBas = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y})`}>
    {k && <path d="M-24 4C-26-30 26-30 24 4C24 20 27 30 30 40Q0 54-30 40C-27 30-24 20-24 4Z" fill={K.bas} />}
    {!k && <path d="M-20 0a4 5 0 1 0 1 6M20 0a4 5 0 1 1-1 6" fill={TEN2} />}
    <ellipse cy={k ? 3 : 0} rx={k ? 15 : 18} ry={k ? 17 : 20} fill={TEN} />
    {!k && <path d="M-18-3C-19-24 19-24 18-3Q0-10-18-3Z" fill={E.bas} />}
    <g transform={k ? 'translate(0 3)' : undefined}>
      <circle cx="-6" cy="0" r="1.900" fill="#3a2a20" /><circle cx="6" cy="0" r="1.900" fill="#3a2a20" />
      <Hat d="M-4 9Q0 11.500 4 9" r="#8a5236" w="1.800" />
    </g>
  </g>
)

function Ayakta({ k, children }) {
  const r = k ? K : E
  return (
    <>
      <path d={k ? 'M134 84Q160 72 186 84L204 202H116Z' : 'M133 84Q160 73 187 84L189 150H131Z'} fill={r.ust} />
      {!k && <><Hat d="M146 154V196" r={r.alt} w="25" /><Hat d="M174 154V196" r={r.alt} w="25" /></>}
      <Hat d="M140 204H148M172 204H180" r={TEN} w="9" />
      <path d="M152 66H168V82Q160 88 152 82Z" fill={TEN2} />
      <OnBas x={160} y={50} k={k} />
      {children}
    </>
  )
}
const Kol = ({ d, k, el, w = 15 }) => (
  <>
    <Hat d={d} r={k ? K.ust2 : E.ust2} w={w} />
    <circle cx={el[0]} cy={el[1]} r="8" fill={TEN} />
  </>
)

const Tekbir = ({ k }) => {
  const y = k ? 94 : 54
  const el = (x) => <g key={x}><rect x={x - 7} y={y - 13} width="14" height="22" rx="6.500" fill={TEN} /><path d={`M${x - 2.500} ${y - 11}v8M${x + 2.500} ${y - 11}v8`} stroke={TEN2} strokeWidth="1.300" /></g>
  return (
    <Ayakta k={k}>
      <Hat d={k ? 'M138 94L112 128L122 104' : 'M138 94L108 108L125 68'} r={k ? K.ust2 : E.ust2} w="15" />
      <Hat d={k ? 'M182 94L208 128L198 104' : 'M182 94L212 108L195 68'} r={k ? K.ust2 : E.ust2} w="15" />
      {el(k ? 124 : 127)}{el(k ? 196 : 193)}
    </Ayakta>
  )
}
const Kiyam = ({ k }) => {
  const y = k ? 108 : 138
  return (
    <Ayakta k={k}>
      <Hat d={`M138 94L118 ${y - 2}L150 ${y + 1}`} r={k ? K.ust2 : E.ust2} w="15" />
      <Hat d={`M182 94L202 ${y - 2}L170 ${y + 1}`} r={k ? K.ust2 : E.ust2} w="15" />
      <Hat d={`M172 ${y + 3}H150`} r={TEN2} w="13" />
      <Hat d={`M148 ${y - 1}H168`} r={TEN} w="13" />
    </Ayakta>
  )
}
const Ruku = ({ k }) => {
  const r = k ? K : E
  return (
    <>
      <Hat d={k ? 'M126 194L136 164L122 128' : 'M126 194V132'} r={r.alt} w={k ? 36 : 27} />
      <Hat d="M122 204H142" r={TEN} w="9" />
      {!k && <Hat d="M200 122H222" r={TEN2} w="15" />}
      <Hat d={k ? 'M124 126L182 100' : 'M127 122H196'} r={r.ust} w="36" />
      <YanBas x={k ? 213 : 230} y={k ? 88 : 122} yon={k ? 52 : 74} k={k} />
      <Kol d={k ? 'M182 106L150 156' : 'M194 128L144 162'} el={k ? [147, 160] : [139, 165]} k={k} />
    </>
  )
}
const Kavme = ({ k }) => {
  const r = k ? K : E
  return (
    <>
      {!k && <Hat d="M160 84V66" r={TEN2} w="15" />}
      {k ? <path d="M144 82Q160 72 176 82L186 202H134Z" fill={r.ust} /> : <><Hat d="M160 194V144" r={r.alt} w="28" /><Hat d="M160 134V96" r={r.ust} w="36" /></>}
      <Hat d="M156 204H176" r={TEN} w="9" />
      <YanBas x={162} y={56} k={k} />
      <Kol d="M160 94L158 142" el={[158, 150]} k={k} />
    </>
  )
}
const Secde = ({ k }) => {
  const r = k ? K : E
  return (
    <>
      <Hat d="M82 183L78 200" r={TEN} w="10" />
      <Hat d={k ? 'M88 190L138 193L112 170' : 'M88 190L132 193L122 152'} r={r.alt} w={k ? 28 : 24} />
      {!k && <Hat d="M190 172L208 182" r={TEN2} w="15" />}
      <Hat d={k ? 'M114 164L182 176' : 'M124 146L186 170'} r={r.ust} w="34" />
      <YanBas x={216} y={187} yon={78} k={k} />
      <Kol d={k ? 'M184 180L176 194L202 199' : 'M184 174L168 190L200 199'} el={[208, 200]} k={k} w="13" />
    </>
  )
}
const Oturus = ({ k }) => {
  const r = k ? K : E
  return (
    <>
      {k ? <Hat d="M106 200H122" r={TEN} w="10" /> : <Hat d="M104 201L106 178" r={TEN} w="10" />}
      <Hat d="M122 194H196" r={r.alt} w="22" />
      <Hat d="M130 178L194 184" r={r.alt} w="28" />
      {!k && <Hat d="M139 112L142 94" r={TEN2} w="15" />}
      <Hat d="M132 170L138 122" r={r.ust} w="36" />
      <YanBas x={144} y={82} yon={18} k={k} />
      <Kol d="M140 122L150 158L176 166" el={[184, 168]} k={k} />
    </>
  )
}
// Arkadan görünür: sağ, bakanın da sağıdır
const Selam = ({ k }) => {
  const r = k ? K : E
  const biri = (x, yon, no, yazi) => (
    <g transform={`translate(${x} 0)`}>
      <path d="M-46 206V150Q-44 122 0 118Q44 122 46 150V206Z" fill={r.ust} />
      {!k && <path d="M-9 100H9V122Q0 128-9 122Z" fill={TEN2} />}
      <g transform={`scale(${yon} 1)`}><g transform="translate(0 86) scale(1.35)"><YanBas x={0} y={0} yon={8} k={k} /></g></g>
      <text x="0" y="36" textAnchor="middle" fontSize="18" fontWeight="700" fill="#123f38">{no}. {yazi}</text>
    </g>
  )
  return <>{biri(88, 1, 1, 'sağa')}{biri(232, -1, 2, 'sola')}</>
}

/* ---------- Abdest ---------- */
const Yuz = ({ children, alt }) => (
  <>
    <path d="M70 220Q74 176 134 168H186Q246 176 250 220Z" fill={E.ust} />
    <path d="M138 138H182V170Q160 186 138 170Z" fill={TEN2} />
    {alt}
    <ellipse cx="107" cy="98" rx="10" ry="15" fill={TEN2} /><ellipse cx="213" cy="98" rx="10" ry="15" fill={TEN2} />
    <ellipse cx="160" cy="96" rx="52" ry="62" fill={TEN} />
    <path d="M106 90C98 6 222 6 214 90C206 66 190 58 160 58C130 58 114 66 107 90Z" fill="#4a3226" />
    <circle cx="141" cy="94" r="4" fill="#3a2a20" /><circle cx="179" cy="94" r="4" fill="#3a2a20" />
    <Hat d="M132 81Q141 76 149 80M171 80Q179 76 188 81" r="#4a3226" w="4" />
    <Hat d="M160 98L155 113H163" r={TEN2} w="3.500" />
    <Hat d="M147 130Q160 138 173 130" r="#9c4f3c" w="4" />
    {children}
  </>
)
// Avuç: suyu yüze getirir
const Avuc = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <Hat d="M26 28L62 74" r={TEN2} w="24" />
    <path d="M-30-4Q-28 30 6 34Q34 34 36 10Q36-2 26-4Q12 8-6 4Q-20 2-30-4Z" fill={TEN} stroke={TEN2} strokeWidth="2.500" />
    <path d="M-24-1Q-10 9 8 7Q18 4 24-2Q0-9-24-1Z" fill={SU} />
  </g>
)
const Musluk = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M-70 26H-14Q16 26 16 54V62H-10V56Q-10 50-18 50H-70Z" fill="#8fa3b3" />
    <path d="M-44 26V12M-58 10H-30" stroke="#6c8090" strokeWidth="9" strokeLinecap="round" />
    <rect x="-13" y="60" width="32" height="8" rx="3" fill="#6c8090" />
  </g>
)
const Akan = ({ x, y1, y2 }) => <><path d={`M${x} ${y1}V${y2}`} stroke={SU} strokeWidth="16" strokeLinecap="round" opacity="0.85" /><path d={`M${x - 3} ${y1 + 4}V${y2 - 8}`} stroke="#d5efff" strokeWidth="3" strokeLinecap="round" /></>
const Parmaklar = ({ r }) => <Hat d="M200 118H252M203 131H262M203 144H258M199 157H244" r={r} w="12.500" />

const ABDEST_CIZIM = {
  niyet: () => (
    <Yuz>
      <path d="M160 212C138 196 142 178 152 180Q158 181 160 187Q162 181 168 180C178 178 182 196 160 212Z" fill="#ffd25c" />
    </Yuz>
  ),
  eller: () => (
    <>
      <Hat d="M30 138H60" r={E.ust} w="56" strokeLinecap="butt" />
      <Hat d="M62 138H150" r={TEN} w="40" strokeLinecap="butt" />
      <Hat d="M168 116L196 92" r={TEN} w="15" />
      <Parmaklar r={TEN} />
      <rect x="140" y="110" width="68" height="55" rx="20" fill={TEN} />
      <g opacity="0.75"><Hat d="M168 116L196 92" r={ISLAK} w="15" /><Parmaklar r={ISLAK} /><rect x="140" y="110" width="68" height="55" rx="20" fill={ISLAK} /></g>
      <Musluk x={186} /><Akan x={189} y1={74} y2={112} />
      <Damla x={176} y={186} /><Damla x={206} y={198} s={0.8} /><Damla x={234} y={182} s={0.9} />
    </>
  ),
  agiz: () => <Yuz><ellipse cx="160" cy="132" rx="19" ry="10" fill={SU} opacity="0.8" /><Avuc x={166} y={150} /></Yuz>,
  burun: () => <Yuz><ellipse cx="160" cy="111" rx="13" ry="12" fill={SU} opacity="0.75" /><Avuc x={166} y={130} /></Yuz>,
  yuz: () => (
    <Yuz>
      <path d="M109 92C116 68 134 59 160 59C186 59 204 68 211 92C214 128 192 158 160 158C128 158 106 128 109 92Z" fill={ISLAK} opacity="0.62" />
      <Hat d="M118 78Q124 64 142 62" r="#fff" w="5" opacity="0.8" />
      <Damla x={132} y={172} /><Damla x={160} y={184} /><Damla x={190} y={172} s={0.85} />
    </Yuz>
  ),
  kollar: () => (
    <>
      <Hat d="M36 52L62 96" r={E.ust} w="52" strokeLinecap="butt" />
      <Hat d="M64 98L82 136H186" r={TEN} w="38" />
      <Hat d="M206 120L232 98" r={TEN} w="14" />
      <g transform="translate(34 2)"><Parmaklar r={TEN} /></g>
      <rect x="180" y="113" width="62" height="54" rx="20" fill={TEN} />
      <g opacity="0.75"><Hat d="M72 116L82 136H186" r={ISLAK} w="38" /><Hat d="M206 120L232 98" r={ISLAK} w="14" /><rect x="180" y="113" width="62" height="54" rx="20" fill={ISLAK} /><g transform="translate(34 2)"><Parmaklar r={ISLAK} /></g></g>
      <Musluk x={140} /><Akan x={143} y1={74} y2={114} />
      <Damla x={84} y={180} /><Damla x={130} y={184} s={0.9} /><Damla x={176} y={180} />
    </>
  ),
  bas: () => (
    <Yuz>
      <path d="M109 74C112 14 208 14 211 74C200 62 186 58 160 58C134 58 120 62 111 74Z" fill={SU} opacity="0.65" />
      <Hat d="M250 92Q262 40 214 40" r={TEN} w="24" /><Hat d="M212 40Q182 28 146 38" r={TEN} w="19" /><Hat d="M190 33L148 37" r={TEN2} w="2.500" />
      <Hat d="M250 220V96" r={E.ust} w="32" strokeLinecap="butt" />
    </Yuz>
  ),
  kulak: () => (
    <Yuz>
      {[1, -1].map((s) => (
        <g key={s} transform={s < 0 ? 'translate(320 0) scale(-1 1)' : undefined}>
          <ellipse cx="214" cy="98" rx="12" ry="17" fill={SU} opacity="0.8" />
          <Hat d="M262 220V150" r={E.ust} w="30" strokeLinecap="butt" />
          <circle cx="258" cy="130" r="19" fill={TEN} /><Hat d="M250 120L218 98" r={TEN} w="12" /><Hat d="M250 138L226 116" r={TEN2} w="12" />
        </g>
      ))}
    </Yuz>
  ),
  boyun: () => (
    <Yuz alt={<path d="M138 146H182V170Q160 186 138 170Z" fill={ISLAK} opacity="0.85" />}>
      {[1, -1].map((s) => (
        <g key={s} transform={s < 0 ? 'translate(320 0) scale(-1 1)' : undefined}>
          <Hat d="M270 226L236 176" r={E.ust2} w="28" /><Hat d="M232 170L190 160" r={TEN} w="20" /><Hat d="M224 164L188 156M222 173L187 166" r={TEN2} w="2" />
        </g>
      ))}
    </Yuz>
  ),
  ayaklar: () => {
    const ayak = 'M96 40H146V112Q150 132 184 140Q228 148 238 162Q242 178 226 180H112Q90 180 90 156Q90 140 96 124Z'
    return (
      <>
        <path d={ayak} fill={TEN} />
        <path d="M88 0H154V58H88Z" fill={E.alt} />
        <path d="M94 116H147Q152 132 184 140Q228 148 238 162Q242 178 226 180H112Q90 180 90 156Q90 140 94 128Z" fill={ISLAK} opacity="0.75" />
        <path d="M212 152Q218 158 216 166M224 156Q229 161 227 168" fill="none" stroke={TEN2} strokeWidth="3" strokeLinecap="round" />
        <Musluk x={226} /><Akan x={223} y1={74} y2={142} />
        <Damla x={120} y={202} s={0.9} /><Damla x={160} y={204} /><Damla x={206} y={200} s={0.85} />
      </>
    )
  },
}
const NAMAZ_CIZIM = { tekbir: Tekbir, kiyam: Kiyam, ruku: Ruku, kavme: Kavme, secde: Secde, oturus: Oturus, selam: Selam }

export default function Cizim({ ad, kadin = false, etiket }) {
  const Namaz = NAMAZ_CIZIM[ad]
  const Abdest = ABDEST_CIZIM[ad]
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label={etiket} className="cizim block w-full rounded-3xl bg-[#c5e6df]">
      {Namaz ? (
        <>
          {ad !== 'selam' && <Hali />}
          <Namaz k={kadin} />
        </>
      ) : (
        <Abdest />
      )}
    </svg>
  )
}
