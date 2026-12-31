// Abdest ve namaz hareketleri (Hanefî mezhebine göre)
export const ABDEST = [
  { cizim: 'niyet', ad: 'Niyet et', yazi: 'Kollarını dirseklerin üstüne kadar sıva. "Niyet ettim Allah rızası için abdest almaya" de, besmele çek.' },
  { cizim: 'eller', ad: 'Ellerini yıka', kez: 'Üç kez', yazi: 'Bileklerine kadar yıka. Parmak aralarını ve yüzüğün altını da ıslat.' },
  { cizim: 'agiz', ad: 'Ağzını çalkala', kez: 'Üç kez', yazi: 'Suyu sağ avucunla al, her seferinde iyice çalkala.' },
  { cizim: 'burun', ad: 'Burnuna su ver', kez: 'Üç kez', yazi: 'Suyu sağ avucunla çek, sol elinle temizle.' },
  { cizim: 'yuz', ad: 'Yüzünü yıka', kez: 'Üç kez', farz: true, yazi: 'Saç bitiminden çene altına, bir kulaktan ötekine kadar her yer ıslansın.' },
  { cizim: 'kollar', ad: 'Kollarını yıka', kez: 'Üçer kez', farz: true, yazi: 'Önce sağ, sonra sol kol. Dirsekler de yıkanır, kuru yer kalmasın.' },
  { cizim: 'bas', ad: 'Başını mesh et', kez: 'Bir kez', farz: true, yazi: 'Elini yeniden ıslat, içini başının üstüne sür. En az dörtte biri ıslanmalı.' },
  { cizim: 'kulak', ad: 'Kulaklarını mesh et', kez: 'Bir kez', yazi: 'İşaret parmağınla içini, başparmağınla arkasını sil.' },
  { cizim: 'boyun', ad: 'Boynunu mesh et', kez: 'Bir kez', yazi: 'Parmaklarının dış yüzüyle sil. Elini yeniden ıslatman gerekmez.' },
  { cizim: 'ayaklar', ad: 'Ayaklarını yıka', kez: 'Üçer kez', farz: true, yazi: 'Önce sağ, sonra sol ayak. Topuklar da yıkanır, parmak aralarını temizle.' },
]

export const BOZANLAR = [
  'Tuvalete gitmek, yellenmek',
  'Vücuttan kan ya da irin akması',
  'Ağız dolusu kusmak',
  'Yatarak uyumak',
  'Bayılmak, sarhoş olmak',
]

// yazi ve cizim erkek/kadın farkı varsa { e, k }
export const NAMAZ = [
  { cizim: 'tekbir', ad: 'Tekbir al', farz: true, yazi: { e: 'Ellerini kulak hizasına kaldır, avuç içleri öne baksın. "Allâhü ekber" de.', k: 'Ellerini göğüs hizasına kaldır, avuç içleri öne baksın. "Allâhü ekber" de.' } },
  { cizim: 'kiyam', ad: 'Ayakta dur', farz: true, bak: 'secde yerine', yazi: { e: 'Sağ elini sol elinin üstüne koy, göbeğinin altında bağla. Sağ elinin başparmağı ve serçe parmağı sol bileğini kavrasın.', k: 'Sağ elini sol elinin üstüne koy, göğsünün üzerinde tut. Bileğini kavraman gerekmez.' }, oku: ['subhaneke', 'euzu-besmele', 'fatiha'] },
  { cizim: 'ruku', ad: 'Rükûya eğil', farz: true, bak: 'ayaklarına', yazi: { e: 'Ellerinle dizlerini tut, parmakların açık olsun. Sırtın düz, dizlerin dik dursun.', k: 'Ellerini dizlerine koy, parmakların kapalı olsun. Erkeklerden daha az eğil, dizlerini hafif bük.' }, oku: ['ruku-tesbihi'] },
  { cizim: 'kavme', ad: 'Doğrul', yazi: 'Tamamen dik dur, ellerin yanlarda serbest kalsın. Hemen secdeye inme, kısa bir an bekle.', oku: ['kavme'] },
  { cizim: 'secde', ad: 'Secde et', farz: true, bak: 'burnunun ucuna', yazi: { e: 'Önce dizlerini, sonra ellerini, sonra alnını ve burnunu yere koy. Dirseklerin yerden ve yanlarından uzak dursun, ayakların yerden kalkmasın.', k: 'Önce dizlerini, sonra ellerini, sonra alnını ve burnunu yere koy. Kollarını yanlarına bitişik tut, ayakların yerden kalkmasın.' }, oku: ['secde-tesbihi'] },
  { cizim: 'oturus', ad: 'İki secde arasında otur', bak: 'kucağına', yazi: { e: 'Sol ayağının üstüne otur, sağ ayağını dik tut. Kısa bir an bekle, sonra ikinci kez secde et.', k: 'Ayaklarını sağ yanına çıkarıp otur. Kısa bir an bekle, sonra ikinci kez secde et.' } },
  { cizim: 'oturus', ad: 'Son oturuş', farz: true, bak: 'kucağına', yazi: 'Son rekatın secdelerinden sonra aynı şekilde otur. Ellerin dizlerinin üstünde dursun.', oku: ['ettehiyyatu', 'allahumme-salli', 'allahumme-barik', 'rabbena'] },
  { cizim: 'selam', ad: 'Selam ver', bak: 'omuzlarına', yazi: 'Başını önce sağa, sonra sola çevir. İki yanda da selamı söyle, namaz biter.', oku: ['selam'] },
]
