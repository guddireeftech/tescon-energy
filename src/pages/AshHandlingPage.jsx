import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { allSystems } from "../data/content.js";

export default function AshHandlingPage() {
  return (
    <main>
      <PageHero
        eyebrow="Bulk Material & Ash Conveying"
        title="Ash Handling"
        highlight="Systems"
        description="Mechanical, pneumatic and submerged ash handling systems along with bucket elevators — engineered with exact details from our technical documents."
        image="./photos/73.jpg"
        breadcrumbs={[{ label: "Ash Handling Systems" }]}
      />

      <section className="inner-section alt">
        <div className="inner-container">
          <span className="section-kicker">System Portfolio</span>
          <h2>Complete range of ash &amp; vertical handling systems</h2>
          <p className="lead-text" style={{ marginBottom: "34px" }}>
            Select any system below to read its complete technical overview,
            operating principle, engineering services scope and site photos.
          </p>

          <div className="card-grid three-col">
            {allSystems.map((sys) => (
              <article key={sys.slug} className="system-card">
                <div className="system-card-media">
                  <img src={sys.heroImage} alt={sys.title} />
                  <span className="system-badge">{sys.category}</span>
                </div>
                <div className="system-card-body">
                  <h3>{sys.title}</h3>
                  <p>{sys.paragraphs[0]}</p>
                  <Link
                    to={`/ash-handling/${sys.slug}`}
                    className="btn-link"
                  >
                    View full details →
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
              Looking for a <span>custom ash handling</span> solution?
            </h2>
            <p>
              Our team designs, fabricates, installs and commissions systems
              tailored to your boiler and plant layout.
            </p>
          </div>
          <div className="cta-band-actions">
            <Link to="/contact" className="btn-primary">
              Request Consultation →
            </Link>
            <Link to="/clients" className="btn-outline" style={{ background: "transparent", color: "#fff", borderColor: "#35b6ff" }}>
              See Past Installations
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
