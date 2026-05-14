import { Link } from "react-router";
import "./DashboardDriver.css";

const livraisonsData = [
  { id: 1, adresse: "Marché de Lomé, Rue 12", statut: "En attente" },
  { id: 2, adresse: "Tokoin, Avenue des Nîmes", statut: "En cours" },
  { id: 3, adresse: "Bè, Carrefour Shell", statut: "Livrée" },
];

export default function DashboardDriver() {
  const nom = "Jean";

  const stats = [
    { label: "Livraison du jour", valeur: 8 },
    { label: "En attente", valeur: 3 },
    { label: "En cours", valeur: 2 },
    { label: "Livrées", valeur: 3 },
  ];

  const getStatutClass = (statut) => {
    if (statut === "En attente") return "statut en-attente";
    if (statut === "En cours") return "statut en-cours";
    if (statut === "Livrée") return "statut livree";
    return "statut";
  };

  return (
    <div className="driver-page">
      {/* ── Header ── */}
      <header className="driver-header">
        <h1 className="driver-header-title">
          Tableau de bord de <span>{nom}</span>
        </h1>
        <div className="driver-header-icons">
          <button className="icon-btn" title="Profil">👤</button>
          <button className="icon-btn" title="Messages">💬</button>
          <button className="icon-btn" title="Paramètres">⚙️</button>
        </div>
      </header>

      <main className="driver-main">

        {/* ── Stats ── */}
        <section className="stats-grid">
          {stats.map((s) => (
            <div className="stat-card" key={s.label}>
              <p className="stat-label">{s.label}</p>
              <p className="stat-value">{s.valeur}</p>
            </div>
          ))}
        </section>

        {/* ── Carte + État actuel ── */}
        <section className="map-status-grid">
          <div className="map-card">
            <p className="card-title">Carte</p>
            <div className="map-placeholder">
              <span>🗺️</span>
              <p>Carte interactive</p>
            </div>
          </div>

          <div className="status-card">
            <p className="card-title">État actuel</p>
            <div className="status-content">
              <div className="status-badge en-cours">En cours</div>
              <p className="status-detail">Livraison #2 — Tokoin, Avenue des Nîmes</p>
              <p className="status-eta">⏱ Arrivée estimée : 10 min</p>
            </div>
          </div>
        </section>

        {/* ── Tableau livraisons ── */}
        <section className="table-section">
          <p className="card-title">Livraisons à effectuer</p>
          <div className="table-wrapper">
            <table className="livraisons-table">
              <thead>
                <tr>
                  <th>N°</th>
                  <th>Adresse</th>
                  <th>Statut</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {livraisonsData.map((l) => (
                  <tr key={l.id}>
                    <td>{l.id}</td>
                    <td>{l.adresse}</td>
                    <td>
                      <span className={getStatutClass(l.statut)}>
                        {l.statut}
                      </span>
                    </td>
                    <td>
                      <button className="action-btn">Voir</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  );
}