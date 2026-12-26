import { useEffect, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { allGalleryPhotos, galleryCategories } from "../data/gallery.js";

const categoryNames = ["All Photos", ...Object.keys(galleryCategories)];

export default function GalleryPage() {
  const [cat, setCat] = useState("All Photos");
  const [lightbox, setLightbox] = useState(null);

  const photos =
    cat === "All Photos" ? allGalleryPhotos : galleryCategories[cat];

  useEffect(() => {
    setLightbox(null);
  }, [cat]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i + 1) % photos.length);
      if (e.key === "ArrowLeft")
        setLightbox((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, photos.length]);

  return (
    <main>
      <PageHero
        eyebrow="Verified Site & Workshop Archive"
        title="Project"
        highlight="Gallery"
        description="Curated, deduplicated photographs from our completed plants, ash handling installations, erection sites, fabrication workshop and dispatches."
        image="./photos/1.jpg"
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="inner-section alt">
        <div className="inner-container">
          <div className="filter-pills" style={{ marginBottom: "18px" }}>
            {categoryNames.map((name) => {
              const count =
                name === "All Photos"
                  ? allGalleryPhotos.length
                  : galleryCategories[name].length;
              return (
                <button
                  key={name}
                  className={`filter-pill ${cat === name ? "active" : ""}`}
                  onClick={() => setCat(name)}
                >
                  {name} ({count})
                </button>
              );
            })}
          </div>

          <p className="clients-count">
            Click any photo to view full size. Use Left/Right arrow keys to
            browse.
          </p>

          <div className="photo-grid">
            {photos.map((photo, idx) => (
              <button
                key={photo.src}
                className="photo-tile"
                onClick={() => setLightbox(idx)}
                aria-label={`View photo: ${photo.caption}`}
              >
                <img src={photo.src} alt={photo.caption} loading="lazy" />
                <span className="photo-caption">{photo.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div
          className="light"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <img src={photos[lightbox].src} alt={photos[lightbox].caption} />
          <p className="lightbox-caption">
            {lightbox + 1} / {photos.length} — {photos[lightbox].caption}
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox - 1 + photos.length) % photos.length);
            }}
          >
            Previous
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % photos.length);
            }}
          >
            Next photo
          </button>
          <button onClick={() => setLightbox(null)}>Close</button>
        </div>
      )}
    </main>
  );
}
