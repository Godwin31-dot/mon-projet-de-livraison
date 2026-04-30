import { useState } from "react";
import { Link,  useLocation , useNavigate } from "react-router";
import "./Register.css";

export default function Register() {

  const location = useLocation();
  const navigate = useNavigate();
  
    // Rôle récupéré depuis Home.jsx via navigate state
  const role = location.state?.role || "client";

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    motDePasse: "",
    confirmerMotDePasse: "",
  });

  const [erreur, setErreur] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErreur("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.motDePasse !== form.confirmerMotDePasse) {
      setErreur("Les mots de passe ne correspondent pas.");
      return;
    }

    console.log("Inscription avec :", form);
    // TODO: logique d'inscription (appel API, etc.)

  try {
      const response = await fetch("http://localhost:8000/api/users/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom:       form.nom,
          prenom:    form.prenom,
          email:     form.email,
          role:      role,           // ← rôle récupéré de Home
          password:  form.motDePasse,
          password2: form.confirmerMotDePasse,
        }),
      });

      if (response.ok) {
        navigate("/login");
      } else {
        const data = await response.json();
        setErreur(data?.email?.[0] || "Une erreur est survenue.");
      }
    } catch  {
      setErreur("Impossible de contacter le serveur.");
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h1 className="register-title">
          S'inscrire
          <span />
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nom">Nom</label>
            <input
              id="nom"
              name="nom"
              type="text"
              placeholder="Entrez votre nom"
              value={form.nom}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="prenom">Prénom</label>
            <input
              id="prenom"
              name="prenom"
              type="text"
              placeholder="Entrez votre prénom"
              value={form.prenom}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Entrez votre email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="motDePasse">Mot de passe</label>
            <input
              id="motDePasse"
              name="motDePasse"
              type="password"
              placeholder="Créez un mot de passe"
              value={form.motDePasse}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmerMotDePasse">Confirmer le mot de passe</label>
            <input
              id="confirmerMotDePasse"
              name="confirmerMotDePasse"
              type="password"
              placeholder="Répétez votre mot de passe"
              value={form.confirmerMotDePasse}
              onChange={handleChange}
              required
            />
            {erreur && <p className="input-error">{erreur}</p>}
          </div>

          <button type="submit" className="register-btn">
            S'inscrire
          </button>
        </form>

        <p className="register-footer">
          Vous avez déjà un compte ?{" "}
          <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}