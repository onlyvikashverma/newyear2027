import { useEffect, useRef } from 'react'

export default function LightboxModal({
  photos,
  activeId,
  onClose,
  onNavigate,
}) {
  const index = photos.findIndex((p) => p.id === activeId)
  const photo = index >= 0 ? photos[index] : null
  const touchStartX = useRef(null)

  useEffect(() => {
    if (!photo) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && photos.length > 1) {
        onNavigate(photos[(index + 1) % photos.length].id)
      }
      if (e.key === 'ArrowLeft' && photos.length > 1) {
        onNavigate(photos[(index - 1 + photos.length) % photos.length].id)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [photo, index, photos, onClose, onNavigate])

  if (!photo) return null

  const goPrev = () => onNavigate(photos[(index - 1 + photos.length) % photos.length].id)
  const goNext = () => onNavigate(photos[(index + 1) % photos.length].id)

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || photos.length <= 1) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 42) return
    if (delta < 0) goNext()
    else goPrev()
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="lightbox-dialog">
        <div
          className="lightbox-media"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img src={photo.src} alt={photo.title} />
          {photos.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav prev"
                onClick={goPrev}
                aria-label="Previous photo"
              >
                ‹
              </button>
              <button
                type="button"
                className="lightbox-nav next"
                onClick={goNext}
                aria-label="Next photo"
              >
                ›
              </button>
            </>
          )}
        </div>

        <aside className="lightbox-panel">
          <div className="lightbox-panel-top">
            <span className="lightbox-date">{photo.date}</span>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close photo viewer"
            >
              ✕
            </button>
          </div>

          <h3 className="lightbox-title">{photo.title}</h3>
          <p className="lightbox-caption">{photo.caption}</p>
        </aside>
      </div>
    </div>
  )
}
