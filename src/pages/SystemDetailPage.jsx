import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { allSystems, company } from "../data/content.js";

export default function SystemDetailPage() {
  const { slug } = useParams();
  const system = allSystems.find((s) => s.slug === slug);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    setLightbox(null);
  }, [slug]);

  useEffect(() => {
    if (lightbox === null || !system) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight")
        setLightbox((i) => (i + 1) % system.gallery.length);
      if (e.key === "ArrowLeft")
        setLightbox(
          (i) => (i - 1 + system.gallery.length) % system.gallery.length,
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, system]);

  if (!system) {
    return (
      <main>
        <PageHero
          eyebrow="Not Found"
          title="System"
          highlight="Not Found"
          description="The requested system page does not exist."
          breadcrumbs={[
            { label: "Ash Handling", to: "/ash-handling" },
            { label: "Not Found" },
          ]}
        />
        <section className="inner-section">
          <div className="inner-container">
            <Link to="/ash-handling" className="btn-primary">
              Back to Ash Handling Systems
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <PageHero
        eyebrow={system.category}
        title={system.title}
        description={system.paragraphs[0]}
        image={system.heroImage}
        breadcrumbs={[
          { label: "Ash Handling", to: "/ash-handling" },
          { label: system.shortTitle },
        ]}
      />

      <section className="inner-section">
        <div className="inner-container detail-layout">
          <div className="detail-main">
            <span className="section-kicker">About the System</span>
            <h2>{system.title}</h2>
            <div className="prose-stack">
              {system.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {system.highlights?.length > 0 && (
              <div style={{ marginTop: "30px" }}>
                <h3>Key System Highlights</h3>
                <ul className="clean-list two-column">
                  {system.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {system.servicesNote && (
              <div className="scope-callout">
                <h3>TESCON Engineering &amp; Project Scope</h3>
                <p>{system.servicesNote}</p>
              </div>
            )}

            <div style={{ marginTop: "36px" }}>
              <span className="section-kicker">Site &amp; Workshop Photos</span>
              <h3 style={{ fontSize: "1.3rem", marginBottom: "4px" }}>
                Project visuals
              </h3>
              <div className="detail-gallery">
                {system.gallery.map((g, idx) => (
                  <figure key={g.src} onClick={() => setLightbox(idx)}>
                    <img src={g.src} alt={g.caption} />
                    <figcaption>{g.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          <aside className="detail-sidebar">
            <div className="sidebar-card">
              <h3>All Systems</h3>
              <nav className="side-nav" aria-label="Systems navigation">
                {allSystems.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/ash-handling/${s.slug}`}
                    className={s.slug === system.slug ? "active" : ""}
                  >
                    {s.shortTitle}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="sidebar-card navy-box">
              <h3>Discuss this system</h3>
              <p>
                Get technical specifications, layout support or a quote tailored
                to your boiler and plant capacity.
              </p>
              <Link
                to="/contact"
                className="btn-primary"
                style={{ width: "100%", marginBottom: "10px" }}
              >
                Send Inquiry →
              </Link>
              <a
                href={company.contact.telHref}
                className="btn-outline"
                style={{
                  width: "100%",
                  background: "transparent",
                  color: "#fff",
                  borderColor: "#35b6ff",
                }}
              >
                Call {company.contact.tel}
              </a>
            </div>
          </aside>
        </div>
      </section>

      {lightbox !== null && (
        <div
          className="light"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <img
            src={system.gallery[lightbox].src}
            alt={system.gallery[lightbox].caption}
          />
          <p className="lightbox-caption">
            {system.gallery[lightbox].caption}
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(
                (lightbox - 1 + system.gallery.length) % system.gallery.length,
              );
            }}
          >
            Previous
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % system.gallery.length);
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
