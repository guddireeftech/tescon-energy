import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import * as doc from "../doc.js";
import { bucketElevator } from "../data/content.js";

const supplyPics = [
  "./photos/1.jpg",
  "./photos/crusher-screen.jpeg",
  "./photos/feeders-cropped.jpeg",
  "./photos/spare-conveyor-pulleys.jpeg",
  "./photos/ash-handling.jpeg",
  "./photos/dust-extraction.jpeg",
  "./photos/spare-boiler.jpeg",
];

export default function ManufacturingPage() {
  return (
    <main>
      <PageHero
        eyebrow="Workshop, Supply & Equipment"
        title="Manufacturing"
        highlight="& Supply"
        description="Fuel handling systems, crushers screen, feeder, dust extraction system/polluion control system, screw conveyors, chain conveyors, bucket elevators and wire mesh conveyor."
        image="./photos/47.jpg"
        breadcrumbs={[{ label: "Manufacturing & Supply" }]}
      />

      <section className="inner-section alt">
        <div className="inner-container">
          <span className="section-kicker">Product Range</span>
          <h2>Equipment manufactured &amp; supplied</h2>
          <p className="lead-text" style={{ marginBottom: "34px" }}>
            Equipment fabricated using high-grade raw materials procured from
            certified vendors to meet demanding industrial standards.
          </p>

          {doc.supply.map(([title, desc, items], idx) => (
            <article
              key={title}
              className={`service-block ${idx % 2 === 1 ? "reverse" : ""}`}
            >
              <div className="service-block-img">
                <img src={supplyPics[idx]} alt={title} />
              </div>
              <div>
                <div className="service-num">0{idx + 1} / Supply</div>
                <h3 style={{ fontSize: "1.45rem", marginBottom: "8px" }}>
                  {title}
                </h3>
                {desc && (
                  <p
                    style={{
                      fontSize: "0.96rem",
                      color: "#36507d",
                      marginBottom: "10px",
                    }}
                  >
                    {desc}
                  </p>
                )}
                <ul className="clean-list two-column">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {title === "spares" && (
                  <div style={{ marginTop: "18px" }}>
                    <Link to="/spares" className="btn-link">
                      View all spares &amp; components →
                    </Link>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="inner-section">
        <div className="inner-container">
          <div className="two-col">
            <div className="prose-stack">
              <span className="section-kicker">Featured Equipment</span>
              <h2>{bucketElevator.title}</h2>
              {bucketElevator.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <ul className="clean-list" style={{ marginTop: "16px" }}>
                {bucketElevator.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div
                style={{
                  marginTop: "24px",
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <Link
                  to="/ash-handling/bucket-elevator"
                  className="btn-primary"
                >
                  Bucket Elevator Details →
                </Link>
                <Link to="/ash-handling" className="btn-outline">
                  All Ash Handling Systems
                </Link>
              </div>
            </div>
            <figure className="media-frame">
              <img
                src={bucketElevator.heroImage}
                alt="Vertical bucket elevator tower structure"
              />
              <figcaption>
                Bucket Elevator — vertical lifting for coal, ash, sand, cement
                and biomass
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="inner-section dark">
        <div className="inner-container">
          <span className="section-kicker">Fabrication &amp; Dispatch</span>
          <h2>In-house workshop &amp; quality-checked dispatch</h2>
          <p className="lead-text" style={{ marginBottom: "28px" }}>
            From heavy structural girders and idler rollers to palletized
            components ready for site delivery.
          </p>
          <div className="card-grid three-col">
            <figure className="media-frame">
              <img
                src="./photos/WhatsApp Image 2026-12-26 at 12.10.35 PM (1).jpeg"
                alt="Batch of fabricated idler rollers"
              />
              <figcaption>Fabricated idler rollers &amp; drums</figcaption>
            </figure>
            <figure className="media-frame">
              <img
                src="./photos/WhatsApp Image 2026-12-26 at 12.10.37 PM.jpeg"
                alt="Stacked conveyor idler frames"
              />
              <figcaption>Stacked conveyor idler frames</figcaption>
            </figure>
            <figure className="media-frame">
              <img
                src="./photos/WhatsApp Image 2026-12-26 at 12.10.41 PM (1).jpeg"
                alt="Packed rollers with QC slip"
              />
              <figcaption>QC-inspected packing for dispatch</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </main>
  );
}
