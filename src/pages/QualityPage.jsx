import PageHero from "../components/PageHero.jsx";
import { company } from "../data/content.js";
import * as doc from "../doc.js";

export default function QualityPage() {
  return (
    <main>
      <PageHero
        eyebrow="ISO-9001:2008 & ISO 14001:2004"
        title="Quality, Safety"
        highlight="& Environment"
        description="Committed to world-class integrated engineering solutions, sustainable environmental practices and injury-free operations."
        image="./photos/WhatsApp Image 2026-12-26 at 12.10.41 PM (1).jpeg"
        breadcrumbs={[{ label: "Quality, Safety & Environment" }]}
      />

      <section className="inner-section">
        <div className="inner-container">
          <div className="two-col">
            <div className="prose-stack">
              <span className="section-kicker">Quality Policy</span>
              <h2>Engineering innovation backed by strict standards</h2>
              {company.qualityPolicy.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <figure className="media-frame">
              <img
                src="./photos/WhatsApp Image 2026-12-26 at 12.10.41 PM.jpeg"
                alt="Quality checked and wrapped conveyor components"
              />
              <figcaption>
                Documented QC verification and inspection slips prior to
                dispatch
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="inner-section alt">
        <div className="inner-container">
          <div className="card-grid three-col">
            {doc.values.map(([heading, body]) => (
              <article key={heading} className="info-card">
                <h3>{heading}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section dark">
        <div className="inner-container">
          <div className="two-col balanced">
            <div className="info-card">
              <span className="section-kicker">Environmental Policy</span>
              <h3>ISO 14001:2004 Commitment</h3>
              <p>{company.environmentalPolicy}</p>
            </div>
            <div className="info-card">
              <span className="section-kicker">Safety Policy</span>
              <h3>Health, safety &amp; risk elimination</h3>
              <p style={{ marginBottom: "10px" }}>
                {company.safetyPolicy.intro}
              </p>
              <ul className="clean-list">
                {company.safetyPolicy.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section alt">
        <div className="inner-container">
          <span className="section-kicker">Our Vision</span>
          <h2>Guiding commitments</h2>
          <ol className="vision-list">
            {company.vision.map((item, idx) => (
              <li key={item}>
                <span className="vision-num">{idx + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
