export default function GallerySection({ photos, onOpenLightbox }) {
  return (
    <section id="moments" className="section reveal">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Photo Album</span>
          <h2 className="section-title">
            Our Favorite <em>Moments</em>
          </h2>
          <p className="section-subtitle">
            Memories worth keeping as we step into 2027.
          </p>
        </div>

        <div className="gallery-grid">
          {photos.map((photo) => (
            <article key={photo.id} className="photo-card">
              <button
                type="button"
                className="photo-frame"
                onClick={() => onOpenLightbox(photo.id)}
                aria-label={`View photo: ${photo.title}`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  style={{ objectPosition: photo.objectPosition || 'center 25%' }}
                />
                <span className="photo-hover-hint">View full photo</span>
              </button>

              <div className="photo-meta">
                <div className="photo-meta-top">
                  <h3 className="photo-title">{photo.title}</h3>
                  <span className="photo-date">{photo.date}</span>
                </div>
                <p className="photo-caption">{photo.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
