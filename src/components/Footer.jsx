import { Link } from "react-router";
import "./Footer.css";

export default function Footer() {
  const annee = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">

        {/* ── Colonne 1 : Marque ── */}
        <div className="footer-brand">
          <h2 className="footer-logo">Mon App</h2>
          <p className="footer-tagline">
            Le service de coursier à moto le plus rapide de Lomé.
            Livraison fiable, rapide et sécurisée — 7j/7.
          </p>
          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://wa.me/22890000000" target="_blank" rel="noreferrer" className="social-link" aria-label="WhatsApp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.112.554 4.095 1.523 5.816L.057 23.928l6.299-1.438A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.006-1.371l-.36-.214-3.732.851.871-3.63-.235-.373A9.818 9.818 0 1 1 12 21.818z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* ── Colonne 2 : Navigation ── */}
        <div className="footer-col">
          <h3 className="footer-col-title">Navigation</h3>
          <ul className="footer-col-links">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">À propos</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* ── Colonne 3 : Services ── */}
        <div className="footer-col">
          <h3 className="footer-col-title">Services</h3>
          <ul className="footer-col-links">
            <li><Link to="/login">Espace client</Link></li>
            <li><Link to="/login">Espace livreur</Link></li>
            <li><Link to="/services">Livraison express</Link></li>
            <li><Link to="/services">Suivi en temps réel</Link></li>
          </ul>
        </div>

        {/* ── Colonne 4 : Contact ── */}
        <div className="footer-col">
          <h3 className="footer-col-title">Nous contacter</h3>
          <ul className="footer-contact-list">
            <li>
              <span className="contact-icon">📍</span>
              <span>Avenue de la Libération, Lomé, Togo</span>
            </li>
            <li>
              <span className="contact-icon">📞</span>
              <span>+228 90 00 00 00</span>
            </li>
            <li>
              <span className="contact-icon">✉️</span>
              <span>support@monapp.tg</span>
            </li>
            <li>
              <span className="contact-icon">🕐</span>
              <span>Lun – Sam, 8h – 20h</span>
            </li>
          </ul>
        </div>

      </div>

      {/* ── Divider ── */}
      <div className="footer-divider" />

      {/* ── Bottom ── */}
      <div className="footer-bottom">
        <p className="footer-copy">
          © {annee} Mon App. Tous droits réservés.
        </p>
        <div className="footer-legal">
          <Link to="/confidentialite">Politique de confidentialité</Link>
          <span className="footer-dot">·</span>
          <Link to="/conditions">Conditions d'utilisation</Link>
          <span className="footer-dot">·</span>
          <Link to="/mentions">Mentions légales</Link>
        </div>
      </div>

    </footer>
  );
}