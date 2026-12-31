import { useEffect, useRef, useState } from 'react'

export default function QuotesSection({ quotes }) {
  const [spotlightIndex, setSpotlightIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const touchStartX = useRef(null)

  const safeIndex = quotes.length > 0 ? spotlightIndex % quotes.length : 0
  const currentSpotlight = quotes[safeIndex]

  const goPrev = () =>
    setSpotlightIndex((safeIndex - 1 + quotes.length) % quotes.length)
  const goNext = () => setSpotlightIndex((safeIndex + 1) % quotes.length)

  useEffect(() => {
    if (!isAutoPlay || quotes.length <= 1) return
    const timer = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % quotes.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [isAutoPlay, quotes.length])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || quotes.length <= 1) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 42) return
    if (delta < 0) goNext()
    else goPrev()
  }

  return (
    <section id="quotes" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Famous Words</span>
          <h2 className="section-title">
            Timeless <em>Quotes</em>
          </h2>
          <p className="section-subtitle">
            Iconic lines to carry into 2027 with focus, courage, and good company.
          </p>
        </div>

        {currentSpotlight && (
          <div
            className="quote-spotlight"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="quote-mark" aria-hidden="true">“</div>
            <div className="quote-spotlight-body" key={currentSpotlight.id}>
              <blockquote className="quote-spotlight-text">
                {currentSpotlight.text}
              </blockquote>
              <cite className="quote-spotlight-author">
                — {currentSpotlight.author}
              </cite>
            </div>

            <div className="quote-spotlight-controls">
              <button
                type="button"
                className="icon-btn"
                onClick={goPrev}
                aria-label="Previous quote"
              >
                ‹
              </button>

              <div className="quote-dots" role="tablist" aria-label="Featured quotes">
                {quotes.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeIndex}
                    aria-label={`Show quote ${idx + 1}`}
                    className={`quote-dot${idx === safeIndex ? ' is-active' : ''}`}
                    onClick={() => setSpotlightIndex(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={goNext}
                aria-label="Next quote"
              >
                ›
              </button>

              <button
                type="button"
                className="btn btn-subtle btn-sm"
                onClick={() => setIsAutoPlay((prev) => !prev)}
              >
                {isAutoPlay ? 'Pause' : 'Play'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
