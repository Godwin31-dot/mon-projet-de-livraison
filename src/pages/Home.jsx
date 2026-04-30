
import { useNavigate, Link } from "react-router";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const handleChoixRole = (role) => {
    // Passe le rôle via le state de navigation vers Register
    console.log(role);
    
    if (role === "client") {
      navigate("/dashclient", { state: { role } });
    }else {
      navigate ("/dashdriver")
    }
  };

  return (
    <div className="home-page">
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

      {/* ── Hero ── */}
      <section className="hero">
        {/* Image gauche */}
        <div className="hero-image">
          <img
            src="/assets/coursier-moto.jpg"
            alt="Coursier à moto à Lomé"
          />
        </div>

        {/* Boutons droite */}
        <div className="hero-actions">
          <button
            className="hero-btn"
            onClick={() => handleChoixRole("client")}
          >
            Je suis client <span className="arrow">→</span>
          </button>

          <button
            className="hero-btn"
            onClick={() => handleChoixRole("livreur")}
          >
            Je suis livreur <span className="arrow">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}