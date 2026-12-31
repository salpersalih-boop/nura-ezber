// Nura'nın internetsiz açılması için. Sayfa önce internetten, olmazsa kayıttan gelir.
const KAYIT = 'nura-v1'
const KOK = new URL('./', self.location).href
const FONT = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com']
const SABIT = ['favicon.svg', 'icon-192.png', 'manifest.webmanifest'].map((a) => KOK + a)

// Sayfayı saklar, kullandığı dosyaları indirir, eski sürümün dosyalarını siler
async function sayfayiSakla(yanit) {
  const kayit = await caches.open(KAYIT)
  const html = await yanit.clone().text()
  const dosyalar = [...html.matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+)"/g)].map((m) => new URL(m[1], KOK).href)
  await Promise.all(
    dosyalar.map(async (d) => {
      if (!(await kayit.match(d))) await kayit.add(d)
    }),
  )
  await kayit.put(KOK, yanit)
  for (const istek of await kayit.keys()) {
    if (istek.url.startsWith(KOK + 'assets/') && !dosyalar.includes(istek.url)) await kayit.delete(istek)
  }
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      await sayfayiSakla(await fetch(KOK, { cache: 'reload' }))
      await (await caches.open(KAYIT)).addAll(SABIT)
      await self.skipWaiting()
    })(),
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      for (const ad of await caches.keys()) if (ad.startsWith('nura-') && ad !== KAYIT) await caches.delete(ad)
      await self.clients.claim()
    })(),
  )
})

// İlk açılışta yüklenen yazı tiplerini de saklar
self.addEventListener('message', (e) => {
  if (!Array.isArray(e.data?.yazilar)) return
  e.waitUntil(
    caches.open(KAYIT).then((k) =>
      Promise.allSettled(e.data.yazilar.filter((u) => FONT.includes(new URL(u).origin)).map(async (u) => (await k.match(u)) || k.add(u))),
    ),
  )
})

self.addEventListener('fetch', (e) => {
  const { request: istek } = e
  if (istek.method !== 'GET') return
  const adres = new URL(istek.url)

  if (istek.mode === 'navigate') {
    e.respondWith(
      (async () => {
        try {
          const yanit = await fetch(istek)
          if (yanit.ok) e.waitUntil(sayfayiSakla(yanit.clone()).catch(() => {}))
          return yanit
        } catch {
          return (await caches.match(KOK)) ?? Response.error()
        }
      })(),
    )
    return
  }

  // Ezan saati ve hava durumu buraya girmez, hep internetten istenir
  if (!istek.url.startsWith(KOK) && !FONT.includes(adres.origin)) return
  e.respondWith(
    (async () => {
      const kayitli = await caches.match(istek.url, { ignoreVary: true })
      if (kayitli) return kayitli
      const yanit = await fetch(istek)
      if (yanit.ok) {
        const kopya = yanit.clone()
        e.waitUntil(caches.open(KAYIT).then((k) => k.put(istek.url, kopya)))
      }
      return yanit
    })(),
  )
})
