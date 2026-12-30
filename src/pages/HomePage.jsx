import { useEffect, useState } from "react";
import * as doc from "../doc.js";

const img = (n) => `./photos/${n}.jpg`;
const slides = [
  [1, "Fuel handling conveyors"],
  [75, "Plant erection"],
  [4, "Bunkers and feeding systems"],
  [2, "Complete boiler house"],
];
const gallery = {
  "Plants and systems": [1, 2, 3, 4, 7, 8],
  "Erection at site": [11, 14, 17, 18, 73, 90],
  "Workshop and dispatch": [47, 50, 35, 42],
};
const supplyPics = [
  "./photos/1.jpg",
  "./photos/crusher-screen.jpeg",
  "./photos/feeders-cropped.jpeg",
  "./photos/spare-conveyor-pulleys.jpeg",
  "./photos/ash-handling.jpeg",
  "./photos/dust-extraction.jpeg",
  "./photos/spare-boiler.jpeg",
];

const List = ({ items }) => (
  <ul>
    {items.map((x) => (
      <li key={x}>{x}</li>
    ))}
  </ul>
);
const go = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};
const SectionLink = ({ to, children, ...p }) => (
  <a href={"#" + to} onClick={go(to)} {...p}>
    {children}
  </a>
);

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [sv, setSv] = useState(0);
  const [sp, setSp] = useState(0);
  const [cat, setCat] = useState("Plants and systems");
  const [big, setBig] = useState(null);
  const pics = gallery[cat];

  useEffect(() => {
    const t = setTimeout(() => setSlide((slide + 1) % slides.length), 3500);
    return () => clearTimeout(t);
  }, [slide]);

  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") setBig(null);
      if (big !== null && e.key.startsWith("Arrow"))
        setBig(
          (big + (e.key === "ArrowLeft" ? -1 : 1) + pics.length) % pics.length,
        );
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [big, pics]);

  useEffect(() => {
    const sections = document.querySelectorAll("main > section:not(.hero)");
    sections.forEach((section) => {
      section.classList.add("reveal");
      Array.from(section.children).forEach((child, index) => {
        child.style.setProperty("--reveal-index", index);
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <main id="top">
        <section className="hero">
          {slides.map(([n], i) => (
            <img
              key={n}
              src={img(n)}
              alt=""
              className={i === slide ? "on" : ""}
            />
          ))}
          <div className="hero-content">
            <div className="eyebrow">
              <span></span>
              Industrial engineering partner
            </div>
            <h1>
              Engineering <span>power</span> and process plants.
            </h1>
            <p>
              Design, manufacturing, supply, erection and maintenance for power,
              sugar and distillery plants.
            </p>
            <div className="hero-actions">
              <SectionLink to="contact" className="cta">
                Talk to our team
                <span aria-hidden="true">→</span>
              </SectionLink>
              <SectionLink to="work" className="cta secondary">
                Explore our work
              </SectionLink>
            </div>
            <div className="hero-stats" aria-label="Company highlights">
              <div>
                <strong>30+</strong>
                <span>Years of experience</span>
              </div>
              <div>
                <strong>2000</strong>
                <span>sq yd fabrication unit</span>
              </div>
              <div>
                <strong>End-to-end</strong>
                <span>Design to commissioning</span>
              </div>
            </div>
          </div>
          <div className="hero-index" aria-hidden="true">
            <span>0{slide + 1}</span>
            <i></i>
            <span>0{slides.length}</span>
          </div>
          <div className="picker">
            {slides.map(([n, t], i) => (
              <button
                key={n}
                aria-pressed={i === slide}
                onClick={() => setSlide(i)}
              >
                {t}
              </button>
            ))}
          </div>
        </section>
        <section id="about" className="about">
          <h2>30+ years of collective experience, one TESCON team</h2>
          <div>
            <p>
              TEI is a progressive, service-oriented company of the TESCON
              group. Our technocrats work across boilers, power plants, sugar
              and distillery, fuel and ash handling, and pollution control
              equipment.
            </p>
            <p>
              With vast experience in the power sector and bulk material
              handling, our promoters set up TEI to design, manufacture, supply,
              erect and maintain. We have a dedicated 2000 sq yd fabrication
              workshop at Faridabad, Haryana.
            </p>
          </div>
        </section>
        <section id="services" className="navy">
          <h2>Services</h2>
          <div className="split">
            <div>
              {doc.services.map(([h], i) => (
                <button
                  key={h}
                  aria-pressed={i === sv}
                  onClick={() => setSv(i)}
                >
                  {h}
                </button>
              ))}
            </div>
            <div className="panel" key={sv}>
              <img src={img([17, 50, 8, 7, 14, 11][sv])} alt="" />
              <List items={doc.services[sv][1]} />
            </div>
          </div>
        </section>
        <section id="supply">
          <h2>Manufacturing and supply</h2>
          <div className="tabs">
            {doc.supply.map(([h], i) => (
              <button key={h} aria-pressed={i === sp} onClick={() => setSp(i)}>
                {h}
              </button>
            ))}
          </div>
          <div className="split panel" key={sp}>
            <img src={supplyPics[sp]} alt={doc.supply[sp][0]} />
            <div>
              <h3>{doc.supply[sp][0]}</h3>
              <p>{doc.supply[sp][1]}</p>
              <List items={doc.supply[sp][2]} />
            </div>
          </div>
        </section>
        <section id="work" className="soft">
          <h2>From our sites and workshop</h2>
          <div className="tabs">
            {Object.keys(gallery).map((k) => (
              <button
                key={k}
                aria-pressed={k === cat}
                onClick={() => setCat(k)}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="gallery" key={cat}>
            {pics.map((n, i) => (
              <button key={n} onClick={() => setBig(i)}>
                <img src={img(n)} alt={cat} />
              </button>
            ))}
          </div>
        </section>
        <section id="quality">
          <h2>Quality, safety and our vision</h2>
          <div className="three">
            {doc.values.map(([h, t]) => (
              <article key={h}>
                <h3>{h}</h3>
                <p>{t}</p>
              </article>
            ))}
          </div>
          <ol>
            {doc.vision.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ol>
        </section>
      </main>
      {big !== null && (
        <div className="light" role="dialog" onClick={() => setBig(null)}>
          <img src={img(pics[big])} alt="" />
          <button
            onClick={(e) => {
              e.stopPropagation();
              setBig((big + 1) % pics.length);
            }}
          >
            Next photo
          </button>
          <button>Close</button>
        </div>
      )}
    </>
  );
}
