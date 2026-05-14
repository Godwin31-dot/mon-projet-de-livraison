import { Link } from "react-router";
import "./About.css";

const valeurs = [
  {
    icone: "⚡",
    titre: "Rapidité",
    description:
      "Chaque minute compte. Nos coursiers connaissent Lomé comme leur poche et prennent en charge votre colis en moins de 10 minutes.",
  },
  {
    icone: "🤝",
    titre: "Confiance",
    description:
      "Vos colis sont entre de bonnes mains. Chaque livreur est sélectionné, vérifié et formé pour garantir la sécurité de vos envois.",
  },
  {
    icone: "📍",
    titre: "Proximité",
    description:
      "Un service 100% local, fait par des Loméens pour des Loméens. Nous connaissons les réalités de notre ville et nous y répondons.",
  },
];

const equipe = [
  {
    prenom: "Kofi",
    nom: "Mensah",
    role: "Co-fondateur & CEO",
    initiales: "KM",
  },
  {
    prenom: "Ama",
    nom: "Dossou",
    role: "Co-fondatrice & Ops",
    initiales: "AD",
  },
  {
    prenom: "Yao",
    nom: "Agbeko",
    role: "Responsable Livreurs",
    initiales: "YA",
  },
];

export default function About() {
  return (
    <div className="about-page">

      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="navbar-logo">Mon App</div>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/about" className="active">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
        <div className="navbar-profile">
          <span className="profile-icon">👤</span>
        </div>
      </nav>

      <main className="about-main">

        {/* ── 1. Hero / Notre histoire ── */}
        <section className="about-hero">
          <p className="about-tag">Notre histoire</p>
          <h1 className="about-title">
            Nés d'un problème <br /> réel à Lomé
            <span />
          </h1>
          <p className="about-intro">
            Tout a commencé par une frustration du quotidien : attendre des heures
            une livraison sans nouvelle, sans suivi, sans certitude. On s'est dit
            qu'il était temps de faire les choses autrement. Mon App est née de
            cette conviction simple — la livraison à Lomé mérite d'être rapide,
            fiable et humaine.
          </p>
        </section>

        {/* ── 2. Mission ── */}
        <section className="about-mission">
          <div className="mission-card">
            <span className="mission-icon">🛵</span>
            <div>
              <h2 className="mission-titre">Notre mission</h2>
              <p className="mission-texte">
                Rendre la livraison à moto <strong>rapide, accessible et transparente</strong> pour
                tous les habitants et commerçants de Lomé — que vous soyez un
                particulier qui envoie un document ou une boutique qui gère
                des dizaines de commandes par jour.
              </p>
            </div>
          </div>
        </section>

        {/* ── 3. Valeurs ── */}
        <section className="about-valeurs">
          <p className="section-tag">Ce qui nous guide</p>
          <h2 className="section-titre">Nos valeurs</h2>
          <div className="valeurs-grid">
            {valeurs.map((v) => (
              <div className="valeur-card" key={v.titre}>
                <div className="valeur-icone">{v.icone}</div>
                <h3 className="valeur-titre">{v.titre}</h3>
                <p className="valeur-description">{v.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 4. Équipe ── */}
        <section className="about-equipe">
          <p className="section-tag">Les visages derrière le projet</p>
          <h2 className="section-titre">L'équipe fondatrice</h2>
          <div className="equipe-grid">
            {equipe.map((m) => (
              <div className="equipe-card" key={m.prenom}>
                <div className="equipe-avatar">{m.initiales}</div>
                <h3 className="equipe-nom">{m.prenom} {m.nom}</h3>
                <p className="equipe-role">{m.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 5. Où on en est ── */}
        <section className="about-lancement">
          <div className="lancement-inner">
            <span className="lancement-badge">🚀 Phase de lancement</span>
            <h2 className="lancement-titre">
              Nous démarrons — et c'est excitant.
            </h2>
            <p className="lancement-texte">
              Mon App est en phase de lancement à Lomé. Nous construisons
              quelque chose de sérieux, pas à pas, avec les personnes qui nous
              font confiance dès le début. Si vous êtes ici, vous faites partie
              des premiers — et ça compte beaucoup pour nous.
            </p>
            <p className="lancement-signature">
              — L'équipe Mon App 🤎
            </p>
          </div>
        </section>

        {/* ── 6. CTA ── */}
        <section className="about-cta">
          <div className="about-cta-inner">
            <h2 className="about-cta-titre">Rejoignez l'aventure</h2>
            <p className="about-cta-sub">
              Que vous ayez un colis à envoyer ou une moto et l'envie de travailler,
              il y a une place pour vous.
            </p>
            <div className="about-cta-btns">
              <Link to="/dashclient"  className="cta-btn-primary">Je suis client →</Link>
              <Link to="/dashdriver" className="cta-btn-secondary">Je suis livreur →</Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}