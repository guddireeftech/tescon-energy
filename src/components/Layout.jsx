import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { allSystems, company } from "../data/content.js";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/ash-handling", label: "Ash Handling", children: allSystems },
  { to: "/manufacturing", label: "Manufacturing" },
  { to: "/spares", label: "Spares" },
  { to: "/clients", label: "Clients" },
  { to: "/gallery", label: "Gallery" },
  { to: "/quality", label: "Quality" },
  { to: "/contact", label: "Contact" },
];

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export function SiteHeader() {
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <Link to="/" className="brand-link" aria-label="Tescon Energy Home">
        <img src="./logo.png" alt="Tescon Energy and Infrastructure" />
      </Link>
      <button
        className="burger"
        aria-expanded={menu}
        aria-label="Toggle navigation"
        onClick={() => setMenu((m) => !m)}
      >
        {menu ? "Close" : "Menu"}
      </button>
      <nav className={`site-nav ${menu ? "open" : ""}`}>
        {navItems.map((item) =>
          item.children ? (
            <div key={item.to} className="nav-dropdown">
              <NavLink
                to={item.to}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {item.label}
                <span className="nav-caret" aria-hidden="true">
                  ▾
                </span>
              </NavLink>
              <div className="nav-submenu" role="menu">
                <Link to="/ash-handling" className="submenu-overview">
                  All Ash Handling Systems
                </Link>
                {item.children.map((sys) => (
                  <Link
                    key={sys.slug}
                    to={`/ash-handling/${sys.slug}`}
                    role="menuitem"
                  >
                    {sys.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {item.label}
            </NavLink>
          ),
        )}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact">
      <div className="footer-top">
        <h2>
          Let’s discuss <span>your next plant.</span>
        </h2>
        <div className="footer-actions">
          <a href={company.contact.telHref}>{company.contact.tel}</a>
          <Link to="/contact">Email us <span aria-hidden="true">→</span></Link>
        </div>
      </div>

      <div className="foot">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="Tescon Energy Home">
            <img src="./logo.png" alt="Tescon Energy and Infrastructure" />
          </Link>
          <p className="footer-about">
            Ash handling, fuel handling and bulk material handling systems.
          </p>
          <p className="footer-addr">
            {company.contact.corporateOffice.join(", ")}
          </p>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <a href={company.contact.telHref}>{company.contact.tel}</a>
          <a href={`mailto:${company.contact.email}`}>
            {company.contact.email}
          </a>
          {company.contact.contacts.map((person) => (
            <p key={person.name} className="footer-person">
              <strong>{person.name}</strong>{" "}
              <a href={person.phoneHref}>{person.phone}</a>
            </p>
          ))}
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/ash-handling">Ash Handling</Link>
          <Link to="/manufacturing">Manufacturing</Link>
          <Link to="/spares">Spares</Link>
          <Link to="/clients">Clients</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/quality">Quality</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Tescon Energy &amp; Infrastructure</p>
        <p className="reef-credit">
          Designed &amp; Developed by{" "}
          <a href="https://reeftech.in" target="_blank" rel="noreferrer">
            Reef Technologies
          </a>
        </p>
      </div>
    </footer>
  );
}
