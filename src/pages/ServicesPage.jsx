import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import * as doc from "../doc.js";
import { ashSystems } from "../data/content.js";

const servicePics = [
  "./photos/17.jpg",
  "./photos/50.jpg",
  "./photos/8.jpg",
  "./photos/7.jpg",
  "./photos/14.jpg",
  "./photos/11.jpg",
];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Engineering & Site Execution"
        title="Our"
        highlight="Services"
        description="End-to-end engineering services covering erection, fabrication, electrical & instrumentation, testing, commissioning and construction management."
        image="./photos/75.jpg"
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="inner-section alt">
        <div className="inner-container">
          <span className="section-kicker">Full Scope Capabilities</span>
          <h2>Industrial engineering services</h2>
          <p className="lead-text" style={{ marginBottom: "34px" }}>
            From plant layout and fabrication to erection, testing and
            commissioning, TESCON ENERGY & INFRASTRUCTURE provides single-point coordination for
            power, sugar, distillery and process industries.
          </p>

          {doc.services.map(([title, items], idx) => (
            <article
              key={title}
              className={`service-block ${idx % 2 === 1 ? "reverse" : ""}`}
            >
              <div className="service-block-img">
                <img src={servicePics[idx]} alt={title} />
              </div>
              <div>
                <div className="service-num">0{idx + 1} / Service</div>
                <h3 style={{ fontSize: "1.45rem", marginBottom: "10px" }}>
                  {title}
                </h3>
                <ul className="clean-list two-column">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-container">
          <span className="section-kicker">Ash Handling Project Support</span>
          <h2>Specialized engineering scope by system</h2>
          <p className="lead-text" style={{ marginBottom: "28px" }}>
            Verified service scopes directly from our technical system
            documents.
          </p>
          <div className="card-grid three-col">
            {ashSystems
              .filter((s) => s.servicesNote)
              .map((sys) => (
                <article key={sys.slug} className="info-card">
                  <h3>{sys.shortTitle}</h3>
                  <p>{sys.servicesNote}</p>
                  <div style={{ marginTop: "16px" }}>
                    <Link to={`/ash-handling/${sys.slug}`} className="btn-link">
                      Read system details →
                    </Link>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band-inner">
          <div>
            <h2>
              Need <span>project support</span> for your plant?
            </h2>
            <p>
              Speak with our engineering team for mechanical, structural,
              E&amp;I or commissioning requirements.
            </p>
          </div>
          <div className="cta-band-actions">
            <Link to="/contact" className="btn-primary">
              Contact Our Team →
            </Link>
            <Link
              to="/gallery"
              className="btn-outline"
              style={{
                background: "transparent",
                color: "#fff",
                borderColor: "#35b6ff",
              }}
            >
              Site &amp; Workshop Photos
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
