// Vakit namazlarının rekatları ve her rekatta okunanlar (Hanefî mezhebine göre).
// 'sure' yerine o vaktin listesindeki kısa sure gösterilir.
const ILK = ['subhaneke', 'euzu-besmele', 'fatiha', 'sure']
const ARA = ['besmele', 'fatiha', 'sure']
const KISA = ['besmele', 'fatiha'] // farzların 3. ve 4. rekatı
const SON_OTURUS = ['ettehiyyatu', 'allahumme-salli', 'allahumme-barik', 'rabbena', 'selam']
const ILK_OTURUS = ['ettehiyyatu']
const UZUN_ILK_OTURUS = ['ettehiyyatu', 'allahumme-salli', 'allahumme-barik']

const r = (oku, oturus) => ({ oku, oturus })
const IKI = [r(ILK), r(ARA, SON_OTURUS)]
const KALIP = {
  iki: IKI,
  // öğlenin ilk sünneti, cumanın sünnetleri (müekked)
  dortSunnet: [r(ILK), r(ARA, ILK_OTURUS), r(ARA), r(ARA, SON_OTURUS)],
  // ikindi ve yatsının ilk sünneti (gayr-i müekked): 3. rekat baştan başlar gibi
  dortHafif: [r(ILK), r(ARA, UZUN_ILK_OTURUS), r(ILK), r(ARA, SON_OTURUS)],
  dortFarz: [r(ILK), r(ARA, ILK_OTURUS), r(KISA), r(KISA, SON_OTURUS)],
  ucFarz: [r(ILK), r(ARA, ILK_OTURUS), r(KISA, SON_OTURUS)],
  vitir: [r(ILK), r(ARA, ILK_OTURUS), { oku: ARA, kunut: ['kunut-1', 'kunut-2'], oturus: SON_OTURUS }],
}

const HAFIF_NOT = "İlk oturuşta Salli ve Bârik de okunur, 3. rekata Sübhâneke ile başlanır. Öğlenin sünnetinden farkı budur."
const VITIR_NOT = '3. rekatta sureden sonra tekbir alınır, eller yeniden bağlanır ve Kunut duaları okunur.'
const p = (ad, tur, kalip, not) => ({ ad, tur, rekatlar: KALIP[kalip], not })
const VITIR = p('Vitir', 'vacip', 'vitir', VITIR_NOT)

const NAMAZ = {
  sabah: [p('Sünnet', 'sunnet', 'iki'), p('Farz', 'farz', 'iki')],
  ogle: [p('İlk sünnet', 'sunnet', 'dortSunnet'), p('Farz', 'farz', 'dortFarz'), p('Son sünnet', 'sunnet', 'iki')],
  cuma: [
    p('İlk sünnet', 'sunnet', 'dortSunnet'),
    p('Farz', 'farz', 'iki', 'Hutbeden sonra cemaatle kılınır, tek başına kılınmaz. Kaçırırsan öğle namazını kılarsın.'),
    p('Son sünnet', 'sunnet', 'dortSunnet', 'Bazı camilerde bundan sonra zuhr-i âhir ve vaktin son sünneti de kılınır.'),
  ],
  ikindi: [p('Sünnet', 'sunnet', 'dortHafif', HAFIF_NOT), p('Farz', 'farz', 'dortFarz')],
  aksam: [p('Farz', 'farz', 'ucFarz'), p('Sünnet', 'sunnet', 'iki')],
  yatsi: [p('İlk sünnet', 'sunnet', 'dortHafif', HAFIF_NOT), p('Farz', 'farz', 'dortFarz'), p('Son sünnet', 'sunnet', 'iki'), VITIR],
  vitir: [VITIR],
}

export const rekatBolumleri = (id, cuma) => NAMAZ[id === 'ogle' && cuma ? 'cuma' : id] ?? null
export const toplamRekat = (bolumler) => bolumler.reduce((t, b) => t + b.rekatlar.length, 0)
