export default function Footer({ onCelebrate }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          Made with gratitude for <strong>2027</strong> · Here’s to every laugh ahead.
        </p>
        <div className="header-actions">
          <button type="button" className="btn btn-subtle btn-sm" onClick={onCelebrate}>
            One more burst
          </button>
          <a href="#top" className="btn btn-ghost btn-sm">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
