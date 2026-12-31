import { useEffect, useState } from 'react'

export default function Header({ onCelebrate }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Cheers to 2027 Home">
          <span className="gold-shimmer">2027</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#countdown" className="nav-link">Countdown</a>
          <a href="#quotes" className="nav-link">Quotes</a>
          <a href="#moments" className="nav-link">Photos</a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onCelebrate}
          >
            <span>Fireworks</span>
          </button>
        </div>
      </div>
    </header>
  )
}
