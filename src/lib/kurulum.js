// Telefona kurma: tarayıcının kurma penceresini saklar, düğmeye basınca açar.
let istem = null
const dinleyenler = new Set()
const haberVer = () => dinleyenler.forEach((f) => f())

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  istem = e
  haberVer()
})
window.addEventListener('appinstalled', () => {
  istem = null
  haberVer()
})

export const istemAl = () => istem
export const dinle = (f) => {
  dinleyenler.add(f)
  return () => dinleyenler.delete(f)
}
export async function kur() {
  const e = istem
  istem = null // aynı pencere ikinci kez açılamaz
  await e.prompt()
  const { outcome } = await e.userChoice
  haberVer()
  return outcome === 'accepted'
}

export const kuruluMu = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true
export const iphoneMu = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

// İnternetsiz açılma (yalnızca yayındaki sitede)
export function internetsizHazirla() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`)
      const { active } = await navigator.serviceWorker.ready
      await document.fonts.ready
      const yazilar = performance.getEntriesByType('resource').map((r) => r.name).filter((u) => u.includes('://fonts.g'))
      active?.postMessage({ yazilar })
    } catch {
      // desteklenmiyorsa uygulama internetle çalışmaya devam eder
    }
  })
}
