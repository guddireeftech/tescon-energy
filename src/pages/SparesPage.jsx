import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { sparesCategories } from "../data/spares.js";
import { company } from "../data/content.js";

const sparesHighlights = [
  {
    title: "Genuine Replacement Parts",
    text: "Spares manufactured to match the original equipment fit, duty and service life.",
  },
  {
    title: "Drawing & Sample Matching",
    text: "Share a drawing, sample or equipment detail and we will confirm the exact part.",
  },
  {
    title: "Quality Checked",
    text: "Material, dimensional and pressure-part checks before every dispatch.",
  },
  {
    title: "Fast Dispatch Support",
    text: "Ready stock and priority fabrication for shutdown and breakdown requirements.",
  },
];

export default function SparesPage() {
  // Boiler Spares opens first so the boiler spares and boiler tube image
  // are shown as soon as the Boiler Spares page is opened.
  const [activeId, setActiveId] = useState(sparesCategories[0].id);
  const [chartOpen, setChartOpen] = useState(false);
  const active =
    sparesCategories.find((category) => category.id === activeId) ||
    sparesCategories[0];

  useEffect(() => {
    setChartOpen(false);
  }, [activeId]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setChartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="spares-page">
      <PageHero
        eyebrow="Genuine Spares & Replacement Parts"
        title="Boiler"
        highlight="Spares"
        description="Boiler spares, ash handling spares and material handling spares manufactured and supplied to keep your plant running."
        image="./photos/spare-boiler.jpeg"
        breadcrumbs={[{ label: "Boiler Spares" }]}
      />

      <section className="inner-section alt">
        <div className="inner-container">
          <span className="section-kicker">Spares Portfolio</span>
          <h2>Boiler, ash handling &amp; material handling spares</h2>
          <p className="lead-text" style={{ marginBottom: "26px" }}>
            Select a category below to view the spares and components we
            manufacture and supply for boilers, ash handling systems and bulk
            material handling equipment.
          </p>

          <div className="spares-tabs" role="tablist" aria-label="Spares categories">
            {sparesCategories.map((category, index) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active.id === category.id}
                className={`spares-tab ${active.id === category.id ? "active" : ""}`}
                onClick={() => setActiveId(category.id)}
              >
                <span className="spares-tab-num">0{index + 1}</span>
                <span className="spares-tab-copy">
                  <strong>{category.label}</strong>
                  <small>{category.items.length} items</small>
                </span>
              </button>
            ))}
          </div>

          <div className="spares-showcase" key={active.id}>
            <figure className="spares-media">
              <span className="spares-badge">{active.label}</span>
              <img src={active.image} alt={active.title} />
              <figcaption>{active.imageCaption}</figcaption>
            </figure>

            <div className="spares-panel">
              <span className="section-kicker">{active.label}</span>
              <h3>{active.title}</h3>
              <p>{active.intro}</p>
              <div className="spares-chip-grid">
                {active.items.map((item) => (
                  <span key={item} className="spares-chip">
                    {item}
                  </span>
                ))}
              </div>
              <div className="spares-actions">
                <Link to="/contact" className="btn-primary">
                  Request a Quote →
                </Link>
                <a href={company.contact.telHref} className="btn-outline">
                  Call {company.contact.tel}
                </a>
              </div>
            </div>
          </div>

          {active.itemPhotos && (
            <div className="spares-items-block">
              <span className="section-kicker">Spare Parts Gallery</span>
              <div className="spares-thumb-grid">
                {active.itemPhotos.map((photo) => (
                  <figure key={photo.src} className="spares-thumb">
                    <img src={photo.src} alt={photo.caption} loading="lazy" />
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {active.chart && (
            <div className="spares-reference">
              <button
                type="button"
                className="spares-reference-thumb"
                onClick={() => setChartOpen(true)}
                aria-label={`View ${active.chart.title}`}
              >
                <img
                  src={active.chart.src}
                  alt={active.chart.title}
                  loading="lazy"
                />
              </button>
              <div className="spares-reference-copy">
                <span className="section-kicker">Reference Chart</span>
                <h3>{active.chart.title}</h3>
                <p>{active.chart.caption}</p>
                <div className="spares-reference-actions">
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setChartOpen(true)}
                  >
                    View Full Chart →
                  </button>
                  <Link to="/contact" className="btn-link">
                    Ask for a specific part →
                  </Link>
                </div>
              </div>
            </div>
          )}

          <div className="spares-features">
            {sparesHighlights.map((item) => (
              <article key={item.title} className="spares-feature">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band-inner">
          <div>
            <h2>
              Need a <span>specific spare</span> for your plant?
            </h2>
            <p>
              Send us the boiler or equipment details and the part you need —
              our team will confirm availability, drawing and delivery.
            </p>
          </div>
          <div className="cta-band-actions">
            <Link to="/contact" className="btn-primary">
              Request a Spare Quote →
            </Link>
            <Link
              to="/manufacturing"
              className="btn-outline"
              style={{
                background: "transparent",
                color: "#fff",
                borderColor: "#35b6ff",
              }}
            >
              Manufacturing &amp; Supply
            </Link>
          </div>
        </div>
      </section>

      {chartOpen && active.chart && (
        <div
          className="spares-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.chart.title}
          onClick={() => setChartOpen(false)}
        >
          <button
            type="button"
            className="spares-lightbox-close"
            onClick={() => setChartOpen(false)}
          >
            Close ✕
          </button>
          <img
            src={active.chart.src}
            alt={active.chart.title}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
