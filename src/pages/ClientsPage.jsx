import { useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { clientList } from "../data/clients.js";

const filters = [
  { id: "all", label: "All Clients" },
  { id: "export", label: "Export Jobs" },
  { id: "ash", label: "Ash Handling" },
  { id: "coal", label: "Coal Handling" },
  { id: "biomass", label: "Rice Husk / Biomass / Bagasse" },
  { id: "paper", label: "Paper Mills" },
  { id: "steel", label: "Steel & Sponge" },
];

function matchesFilter(row, filter) {
  if (filter === "all") return true;
  const hay = `${row.name} ${row.equipment}`.toLowerCase();
  if (filter === "export") return Boolean(row.isExport);
  if (filter === "ash") return hay.includes("ash");
  if (filter === "coal") return hay.includes("coal");
  if (filter === "biomass")
    return (
      hay.includes("husk") ||
      hay.includes("biomass") ||
      hay.includes("bagasse") ||
      hay.includes("baggase") ||
      hay.includes("pith") ||
      hay.includes("wood chip") ||
      hay.includes("rdf")
    );
  if (filter === "paper")
    return (
      hay.includes("paper") ||
      hay.includes("pulp") ||
      hay.includes("straw") ||
      hay.includes("duplex") ||
      hay.includes("triplex") ||
      hay.includes("tissue")
    );
  if (filter === "steel") return hay.includes("steel") || hay.includes("sponge") || hay.includes("metal");
  return true;
}

export default function ClientsPage() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clientList.filter((row) => {
      if (!matchesFilter(row, activeFilter)) return false;
      if (!q) return true;
      return `${row.sno} ${row.name} ${row.equipment} ${row.ppCapacity} ${row.handlingCapacity}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, activeFilter]);

  const exportCount = clientList.filter((c) => c.isExport).length;

  return (
    <main>
      <PageHero
        eyebrow="Proven Track Record"
        title="Esteemed"
        highlight="Clientele List"
        description="Complete verified list of 108 domestic and international installations across power, paper, steel, sugar, distillery, cement, food and chemical industries."
        image="./photos/WhatsApp Image 2026-12-26 at 12.10.47 PM (1).jpeg"
        breadcrumbs={[{ label: "Clients" }]}
      />

      <section className="inner-section alt">
        <div className="inner-container">
          <div className="stat-strip" style={{ marginTop: 0, marginBottom: "32px" }}>
            <div className="stat-box">
              <strong>{clientList.length}</strong>
              <span>Total listed projects</span>
            </div>
            <div className="stat-box">
              <strong>{exportCount}</strong>
              <span>Export jobs (UAE &amp; Mozambique)</span>
            </div>
            <div className="stat-box">
              <strong>900 TPH</strong>
              <span>Peak conveyor handling capacity</span>
            </div>
            <div className="stat-box">
              <strong>2X40 MW</strong>
              <span>Major captive power plant scope</span>
            </div>
          </div>

          <div className="clients-toolbar">
            <div className="clients-controls">
              <input
                type="search"
                className="search-input"
                placeholder="Search by client name, city, equipment or capacity…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search clientele list"
              />
              <a
                href="./Client's List..pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Download Official PDF
              </a>
            </div>
          </div>

          <div className="filter-pills" style={{ marginBottom: "18px" }}>
            {filters.map((f) => (
              <button
                key={f.id}
                className={`filter-pill ${activeFilter === f.id ? "active" : ""}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <p className="clients-count">
            Showing {filtered.length} of {clientList.length} entries
          </p>

          <div className="table-wrap">
            <table className="clients-table">
              <thead>
                <tr>
                  <th style={{ width: "68px" }}>S. No.</th>
                  <th>Party’s Name</th>
                  <th>Equipment Details</th>
                  <th style={{ width: "145px" }}>P.P. Capacity</th>
                  <th style={{ width: "180px" }}>Handling Capacity</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr key={row.sno}>
                    <td>
                      <strong>{row.sno}.</strong>
                    </td>
                    <td>
                      {row.name}
                      {row.isExport && (
                        <span className="export-badge">EXPORT JOB</span>
                      )}
                    </td>
                    <td>{row.equipment}</td>
                    <td>{row.ppCapacity || "-"}</td>
                    <td>{row.handlingCapacity || "-"}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      style={{ textAlign: "center", padding: "36px" }}
                    >
                      No matching clients found. Try clearing your search or
                      filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
