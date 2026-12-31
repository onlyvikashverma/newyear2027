import { useCallback, useEffect, useRef, useState } from 'react'
import FireworksCanvas from './components/FireworksCanvas'
import Header from './components/Header'
import Hero from './components/Hero'
import QuotesSection from './components/QuotesSection'
import GallerySection from './components/GallerySection'
import LightboxModal from './components/LightboxModal'
import Footer from './components/Footer'
import Toast from './components/Toast'
import { DEFAULT_PHOTOS, FAMOUS_QUOTES } from './data/seedData'

export default function App() {
  const [lightboxId, setLightboxId] = useState(null)

  const [burstSignal, setBurstSignal] = useState({ id: 0, count: 4, intensity: 1 })
  const [toast, setToast] = useState('')
  const toastTimerRef = useRef(null)

  const showToast = useCallback((message) => {
    setToast(message)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2800)
  }, [])

  const triggerFireworks = useCallback((count = 4, intensity = 1.05, origin) => {
    setBurstSignal({ id: Date.now() + Math.random(), count, intensity, origin })
  }, [])

  // Scroll-reveal observer for sections
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleCelebrate = useCallback(() => {
    triggerFireworks(5, 1.1)
    showToast('Cheers to an unforgettable 2027!')
  }, [triggerFireworks, showToast])

  const handleMidnightReached = useCallback(() => {
    triggerFireworks(8, 1.2)
    showToast('Happy New Year 2027!')
  }, [triggerFireworks, showToast])

  return (
    <div id="top" className="app-shell">
      <FireworksCanvas burstSignal={burstSignal} />

      <Header onCelebrate={handleCelebrate} />

      <main>
        <Hero
          onCelebrate={handleCelebrate}
          onMidnightReached={handleMidnightReached}
        />

        <div className="section-divider" aria-hidden="true" />

        <QuotesSection quotes={FAMOUS_QUOTES} />

        <div className="section-divider" aria-hidden="true" />

        <GallerySection
          photos={DEFAULT_PHOTOS}
          onOpenLightbox={setLightboxId}
        />
      </main>

      <Footer onCelebrate={handleCelebrate} />

      <LightboxModal
        photos={DEFAULT_PHOTOS}
        activeId={lightboxId}
        onClose={() => setLightboxId(null)}
        onNavigate={setLightboxId}
      />

      <Toast message={toast} />
    </div>
  )
}
