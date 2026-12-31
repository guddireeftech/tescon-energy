import { useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { allSystems, company } from "../data/content.js";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    subject: "Ash Handling System Inquiry",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = [
      `Name: ${form.name}`,
      form.companyName ? `Company: ${form.companyName}` : null,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : null,
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoUrl = `mailto:${company.contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setStatus(
      `Your email app has been opened with your inquiry addressed to ${company.contact.email}. You can also call us directly at ${company.contact.tel}.`,
    );
  };

  return (
    <main>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact"
        highlight="TESCON ENERGY & INFRASTRUCTURE"
        description="Reach our Corporate Office or Works facility for project inquiries, ash handling systems, manufacturing and service support."
        image="./photos/4.jpg"
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="inner-section alt">
        <div className="inner-container contact-grid">
          <div>
            <span className="section-kicker">Locations &amp; Direct Contact</span>
            <h2 style={{ marginBottom: "22px" }}>We’re ready to discuss your plant</h2>

            <div className="contact-card">
              <h3>Corporate Office</h3>
              {company.contact.corporateOffice.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="contact-card">
              <h3>Key Contacts</h3>
              {company.contact.contacts.map((person) => (
                <div key={person.name} className="contact-person">
                  <p className="contact-person-name">
                    <strong>{person.name}</strong>
                  </p>
                  <div className="contact-person-links">
                    <a href={person.phoneHref}>{person.phone}</a>
                    {person.email && (
                      <a href={person.emailHref}>{person.email}</a>
                    )}
                  </div>
                  {person.address && (
                    <p className="contact-person-address">{person.address}</p>
                  )}
                </div>
              ))}
            </div>

            {company.contact.works?.length > 0 && (
              <div className="contact-card">
                <h3>Works</h3>
                {company.contact.works.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            )}

            <div className="contact-card">
              <h3>
                {company.contact.website
                  ? "Phone, Email & Web"
                  : "Phone & Email"}
              </h3>
              <a href={company.contact.telHref}>Tel: {company.contact.tel}</a>
              <a href={`mailto:${company.contact.email}`}>
                Email: {company.contact.email}
              </a>
              {company.contact.website && (
                <a
                  href={company.contact.website}
                  target="_blank"
                  rel="noreferrer"
                >
                  Web: {company.contact.websiteLabel}
                </a>
              )}
            </div>
          </div>

          <form className="inquiry-form" onSubmit={handleSubmit}>
            <h2>Send an inquiry</h2>
            <p>
              Fill out the details below and submit to compose an email directly
              to {company.contact.email}.
            </p>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                />
              </div>
              <div className="form-field">
                <label htmlFor="companyName">Company / Plant</label>
                <input
                  id="companyName"
                  name="companyName"
                  value={form.companyName}
                  onChange={handleChange}
                  placeholder="Organization name"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                />
              </div>
              <div className="form-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 ..."
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="subject">Subject / System</label>
              <select
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
              >
                <option value="Ash Handling System Inquiry">
                  Ash Handling System Inquiry
                </option>
                {allSystems.map((s) => (
                  <option key={s.slug} value={`Inquiry: ${s.title}`}>
                    {s.title}
                  </option>
                ))}
                <option value="Fuel Handling & Manufacturing Inquiry">
                  Fuel Handling &amp; Manufacturing
                </option>
                <option value="Erection & Commissioning Services">
                  Erection &amp; Commissioning Services
                </option>
                <option value="Boiler Spares & Support">
                  Boiler Spares &amp; Support
                </option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="message">Project Details / Message *</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Share your boiler capacity, material type, TPH requirement or service scope…"
              />
            </div>

            <button type="submit" className="btn-primary" style={{ width: "100%" }}>
              Compose Email Inquiry →
            </button>

            {status && <p className="form-notice">{status}</p>}
          </form>
        </div>
      </section>
    </main>
  );
}
