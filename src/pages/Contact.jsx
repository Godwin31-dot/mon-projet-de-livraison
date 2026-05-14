import { useState } from "react";
import { Link } from "react-router";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    sujet: "",
    message: "",
  });

  const [envoye, setEnvoye] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Message envoyé :", form);
    setEnvoye(true);
    setForm({ nom: "", email: "", sujet: "", message: "" });
  };

  return (
    <div className="contact-page">
      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="navbar-logo">Mon App</div>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact" className="active">Contact</Link></li>
        </ul>
        <div className="navbar-profile">
          <span className="profile-icon">👤</span>
        </div>
      </nav>

      <main className="contact-main">

        {/* ── En-tête ── */}
        <div className="contact-header">
          <h1 className="contact-title">
            Contactez-nous
            <span />
          </h1>
          <p className="contact-subtitle">
            Une question, un problème ou une suggestion ? <br />
            Notre équipe vous répond sous 24h.
          </p>
        </div>

        <div className="contact-grid">

          {/* ── Formulaire ── */}
          <div className="contact-form-card">
            {envoye ? (
              <div className="success-message">
                <span className="success-icon">✓</span>
                <h3>Message envoyé !</h3>
                <p>Merci de nous avoir contactés. Nous reviendrons vers vous très rapidement.</p>
                <button
                  className="contact-btn"
                  onClick={() => setEnvoye(false)}
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="nom">Nom complet</label>
                    <input
                      id="nom"
                      name="nom"
                      type="text"
                      placeholder="Ex: Kofi Mensah"
                      value={form.nom}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Adresse email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Ex: kofi@email.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="sujet">Sujet</label>
                  <select
                    id="sujet"
                    name="sujet"
                    value={form.sujet}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Choisissez un sujet</option>
                    <option value="commande">Problème de commande</option>
                    <option value="livraison">Problème de livraison</option>
                    <option value="compte">Problème de compte</option>
                    <option value="paiement">Problème de paiement</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Décrivez votre demande en détail..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="contact-btn">
                  Envoyer le message →
                </button>
              </form>
            )}
          </div>

          {/* ── Infos contact ── */}
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <div>
                <h4>Adresse</h4>
                <p>Avenue de la Libération, Lomé, Togo</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📞</div>
              <div>
                <h4>Téléphone</h4>
                <p>+228 90 00 00 00</p>
                <p className="info-note">Lun – Sam, 8h – 20h</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <p>support@monapp.tg</p>
                <p className="info-note">Réponse sous 24h</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">💬</div>
              <div>
                <h4>WhatsApp</h4>
                <p>+228 90 00 00 00</p>
                <p className="info-note">Disponible 7j/7</p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}