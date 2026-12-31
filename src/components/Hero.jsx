import { useEffect, useRef, useState } from 'react'

const TARGET_DATE = new Date('2027-01-01T00:00:00').getTime()

function computeTimeLeft() {
  const diff = TARGET_DATE - Date.now()
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { done: false, days, hours, minutes, seconds }
}

function pad(n) {
  return String(n).padStart(2, '0')
}

export default function Hero({ onCelebrate, onMidnightReached }) {
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft)
  const celebratedRef = useRef(false)

  useEffect(() => {
    if (timeLeft.done && !celebratedRef.current) {
      celebratedRef.current = true
      onMidnightReached?.()
    }
    const timer = window.setInterval(() => {
      const next = computeTimeLeft()
      setTimeLeft(next)
      if (next.done && !celebratedRef.current) {
        celebratedRef.current = true
        onMidnightReached?.()
      }
    }, 1000)
    return () => window.clearInterval(timer)
  }, [onMidnightReached])

  return (
    <section id="countdown" className="hero">
      <div className="container hero-inner">
        <span className="eyebrow">Chapter 2027 · A New Beginning</span>

        <h1 className="hero-title">
          Cheers to
          <span className="hero-year gold-shimmer">2027</span>
        </h1>

        <p className="hero-subtitle">
          A little corner of the internet celebrating the memories that made us laugh,
          the quotes that stayed with us, and every bright adventure waiting ahead.
        </p>

        <div className="countdown-panel" aria-live="polite">
          {timeLeft.done ? (
            <div className="celebration-banner">
              <h2>Happy New Year 2027!</h2>
              <p>Here is to another unforgettable year of friendship, joy, and bold dreams.</p>
            </div>
          ) : (
            <>
              <div className="countdown-label">Counting down to midnight</div>
              <div className="countdown-grid">
                <div className="countdown-card">
                  <div className="countdown-value">{pad(timeLeft.days)}</div>
                  <div className="countdown-unit">Days</div>
                </div>
                <div className="countdown-card">
                  <div className="countdown-value">{pad(timeLeft.hours)}</div>
                  <div className="countdown-unit">Hours</div>
                </div>
                <div className="countdown-card">
                  <div className="countdown-value">{pad(timeLeft.minutes)}</div>
                  <div className="countdown-unit">Minutes</div>
                </div>
                <div className="countdown-card">
                  <div className="countdown-value">{pad(timeLeft.seconds)}</div>
                  <div className="countdown-unit">Seconds</div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="hero-actions">
          <a href="#quotes" className="btn btn-primary">
            Read the Quotes
          </a>
          <button type="button" className="btn btn-ghost" onClick={onCelebrate}>
            <span>Launch Celebration</span>
          </button>
        </div>

        <a href="#quotes" className="hero-scroll-hint" aria-label="Scroll to quotes">
          <span>Scroll</span>
          <span className="scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
