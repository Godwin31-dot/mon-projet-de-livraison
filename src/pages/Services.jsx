import { Link } from "react-router";
import "./Services.css";

const services = [
  {
    id: 1,
    tag: "Rapide & Fiable",
    titre: "Livraison Express",
    description:
      "Besoin d'envoyer un colis en urgence à Lomé ? Notre service de livraison express garantit la prise en charge de votre colis en moins de 10 minutes et la livraison à destination en un temps record. Nos coursiers à moto connaissent chaque rue de la ville.",
    points: [
      "Prise en charge en moins de 10 min",
      "Livraison dans toute la ville de Lomé",
      "Suivi en temps réel de votre colis",
      "Disponible 7j/7 de 7h à 22h",
    ],
    image: "/assets/express.jpg",
    imageAlt: "Livraison express à moto Lomé",
    lien: "/client",
    btnLabel: "Commander maintenant",
    reverse: false,
  },
  {
    id: 2,
    tag: "Organisez à l'avance",
    titre: "Livraison Planifiée",
    description:
      "Programmez vos livraisons à l'avance selon votre agenda. Que ce soit pour le lendemain ou dans une semaine, notre système vous permet de définir une date et heure précises pour la récupération et la livraison de votre colis.",
    points: [
      "Planification jusqu'à 7 jours à l'avance",
      "Rappel automatique avant la livraison",
      "Modification ou annulation flexible",
      "Tarif réduit par rapport à l'express",
    ],
    image: "/assets/planifie.jpg",
    imageAlt: "Livraison planifiée",
    lien: "/client",
    btnLabel: "Planifier une livraison",
    reverse: true,
  },
  {
    id: 3,
    tag: "Pour les professionnels",
    titre: "Service Entreprise",
    description:
      "Vous êtes une entreprise, un commerce ou une boutique à Lomé ? Bénéficiez d'un service dédié avec des livraisons en volume, une facturation mensuelle, un gestionnaire de compte personnel et des tarifs préférentiels négociés selon vos besoins.",
    points: [
      "Contrat sur mesure et tarifs préférentiels",
      "Tableau de bord entreprise dédié",
      "Facturation mensuelle simplifiée",
      "Gestionnaire de compte personnel",
    ],
    image: "/assets/entreprise.jpg",
    imageAlt: "Service entreprise livraison",
    lien: "/contact",
    btnLabel: "Nous contacter",
    reverse: false,
  },
];

export default function Services() {
  return (
    <div className="services-page">

      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="navbar-logo">Mon App</div>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services" className="active">Services</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <div className="navbar-profile">
          <span className="profile-icon">👤</span>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="services-hero">
        <p className="services-hero-tag">Ce que nous proposons</p>
        <h1 className="services-hero-title">
          Nos Services
          <span />
        </h1>
        <p className="services-hero-subtitle">
          Des solutions de livraison adaptées à chaque besoin —
          rapide, planifiée ou sur mesure pour votre entreprise.
        </p>
      </section>

      {/* ── Sections alternées ── */}
      <main className="services-main">
        {services.map((s) => (
          <section
            key={s.id}
            className={`service-section ${s.reverse ? "reverse" : ""}`}
          >
            {/* Image */}
            <div className="service-image-wrap">
              <img src={s.image} alt={s.imageAlt} className="service-img" />
              <div className="service-img-overlay" />
            </div>

            {/* Contenu */}
            <div className="service-content">
              <span className="service-tag">{s.tag}</span>
              <h2 className="service-titre">{s.titre}</h2>
              <p className="service-description">{s.description}</p>

              <ul className="service-points">
                {s.points.map((point, i) => (
                  <li key={i}>
                    <span className="point-check">✓</span>
                    {point}
                  </li>
                ))}
              </ul>

              <Link to={s.lien} className="service-btn">
                {s.btnLabel} <span className="arrow">→</span>
              </Link>
            </div>
          </section>
        ))}
      </main>

      {/* ── CTA final ── */}
      <section className="services-cta">
        <div className="services-cta-inner">
          <h2 className="services-cta-title">Prêt à envoyer votre premier colis ?</h2>
          <p className="services-cta-subtitle">
            Rejoignez des centaines de clients satisfaits à Lomé.
          </p>
          <div className="services-cta-btns">
            <Link to="/client" className="cta-btn-primary">Je suis client →</Link>
            <Link to="/livreur" className="cta-btn-secondary">Je suis livreur →</Link>
          </div>
        </div>
      </section>

    </div>
  );
}