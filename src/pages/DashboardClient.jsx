import { useState } from "react";
import { Link } from "react-router";
import "./DashboardClient.css";

export default function DashboardClient() {
  const [form, setForm] = useState({
    adresseRecuperation: "",
    adresseLivraison: "",
    description: "",
    photo: null,
  });

  const [resultat, setResultat] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhoto = (e) => {
    setForm({ ...form, photo: e.target.files[0] });
  };

  const handleSimulation = (e) => {
    e.preventDefault();
    // TODO: appel API pour calculer distance et prix
    setResultat({ distance: "5.2 km", prix: "1 500 FCFA" });
  };

  const handleCommander = (e) => {
    e.preventDefault();
    console.log("Commande envoyée :", form);
    // TODO: logique de commande
  };

  return (
    <div className="dashboard-page">
      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="navbar-logo">Mon App</div>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <div className="navbar-profile">
          <span className="profile-icon">👤</span>
        </div>
      </nav>

      {/* ── Contenu ── */}
      <main className="dashboard-main">
        <h1 className="dashboard-title">
          Dashboard Client
          <span />
        </h1>

        <form className="dashboard-form">
          {/* Adresse de récupération */}
          <div className="form-group">
            <label htmlFor="adresseRecuperation">Adresse de récupération</label>
            <input
              id="adresseRecuperation"
              name="adresseRecuperation"
              type="text"
              placeholder="Ex: Marché de Lomé, Rue 12"
              value={form.adresseRecuperation}
              onChange={handleChange}
              required
            />
          </div>

          {/* Adresse de livraison */}
          <div className="form-group">
            <label htmlFor="adresseLivraison">Adresse de livraison</label>
            <input
              id="adresseLivraison"
              name="adresseLivraison"
              type="text"
              placeholder="Ex: Tokoin, Avenue des Nîmes"
              value={form.adresseLivraison}
              onChange={handleChange}
              required
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <input
              id="description"
              name="description"
              type="text"
              placeholder="Ex: Colis fragile, documents"
              value={form.description}
              onChange={handleChange}
            />
          </div>

          {/* Photo optionnelle */}
          <div className="form-group">
            <label htmlFor="photo">Ajouter une photo <span className="optional">(optionnel)</span></label>
            <div className="file-input-wrapper">
              <input
                id="photo"
                name="photo"
                type="file"
                accept="image/*"
                onChange={handlePhoto}
              />
              <div className="file-input-label">
                <span>📷</span>
                <p>{form.photo ? form.photo.name : "Choisir une photo"}</p>
              </div>
            </div>
          </div>

          {/* Boutons */}
          <div className="form-actions">
            <button
              type="button"
              className="btn-simulation"
              onClick={handleSimulation}
            >
              Faire une simulation
            </button>
            <button
              type="submit"
              className="btn-commander"
              onClick={handleCommander}
            >
              Commander
            </button>
          </div>
        </form>

        {/* ── Résultat ── */}
        {resultat && (
          <div className="resultat-section">
            <div className="resultat-divider" />
            <h2 className="resultat-title">Résultat</h2>
            <div className="resultat-grid">
              <div className="resultat-item">
                <label>Distance</label>
                <div className="resultat-value">{resultat.distance}</div>
              </div>
              <div className="resultat-item">
                <label>Prix</label>
                <div className="resultat-value">{resultat.prix}</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}