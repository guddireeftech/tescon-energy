import { Link } from "react-router-dom";

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image = "./photos/1.jpg",
  breadcrumbs = [],
}) {
  return (
    <section className="page-hero">
      <img src={image} alt="" className="page-hero-bg" />
      <div className="page-hero-overlay" />
      <div className="page-hero-inner">
        {breadcrumbs.length > 0 && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {breadcrumbs.map((b, i) => (
              <span key={b.label}>
                <span className="crumb-sep" aria-hidden="true">
                  /
                </span>
                {b.to && i < breadcrumbs.length - 1 ? (
                  <Link to={b.to}>{b.label}</Link>
                ) : (
                  <span className="crumb-current">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <div className="eyebrow">
            <span></span>
            {eyebrow}
          </div>
        )}
        <h1>
          {title} {highlight && <span className="hl">{highlight}</span>}
        </h1>
        {description && <p className="page-hero-desc">{description}</p>}
      </div>
    </section>
  );
}
