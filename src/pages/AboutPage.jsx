import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { company } from "../data/content.js";
import { clientList } from "../data/clients.js";

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="Established November 1997"
        title="About"
        highlight="TESCON ENERGY & INFRASTRUCTURE"
        description="Multidisciplinary engineering company with diversified interests in Power, Energy & Process Industries across India and abroad."
        image="./photos/WhatsApp Image 2026-12-26 at 12.10.24 PM.jpeg"
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="inner-section">
        <div className="inner-container">
          <div className="two-col">
            <div className="prose-stack">
              <span className="section-kicker">Our Story</span>
              <h2>Built on expertise in bulk material &amp; ash handling</h2>
              {company.aboutParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <figure className="media-frame">
              <img
                src="./photos/2.jpg"
                alt="Complete boiler house and fuel handling plant"
              />
              <figcaption>
                Coal, bagasse, lignite &amp; biomass fired plant solutions (1 MW
                to 250 MW)
              </figcaption>
            </figure>
          </div>

          <div className="stat-strip">
            <div className="stat-box">
              <strong>1997</strong>
              <span>Established by Mr. Rajesh Kumar</span>
            </div>
            <div className="stat-box">
              <strong>1–250 MW</strong>
              <span>Power plant unit size range</span>
            </div>
            <div className="stat-box">
              <strong>{clientList.length}</strong>
              <span>Entries in Esteemed Clientele List</span>
            </div>
            <div className="stat-box">
              <strong>ISO-9001:2008</strong>
              <span>Certified quality management</span>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section alt">
        <div className="inner-container">
          <div className="two-col balanced">
            <div className="info-card">
              <span className="section-kicker">Our Vision</span>
              <h3>Where we aim to lead</h3>
              <ul className="clean-list">
                {company.vision.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
            <div className="info-card">
              <span className="section-kicker">Our Mission</span>
              <h3>How we deliver every project</h3>
              <ul className="clean-list">
                {company.mission.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-container">
          <div className="two-col">
            <figure className="media-frame">
              <img
                src="./photos/WhatsApp Image 2026-12-26 at 12.10.25 PM.jpeg"
                alt="Panoramic industrial material handling plant"
              />
              <figcaption>
                Customized material handling &amp; pneumatic conveying systems
              </figcaption>
            </figure>
            <div className="prose-stack">
              <span className="section-kicker">Welcome to TESCON ENERGY & INFRASTRUCTURE</span>
              <h2>Customized solutions backed by quality raw materials</h2>
              {company.welcomeParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div style={{ marginTop: "24px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link to="/ash-handling" className="btn-primary">
                  Explore Ash Handling Systems →
                </Link>
                <Link to="/clients" className="btn-outline">
                  View Clientele List ({clientList.length})
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
