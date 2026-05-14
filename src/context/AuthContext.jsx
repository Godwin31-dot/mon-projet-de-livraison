import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  // ── Au chargement : récupère le profil si token présent ──
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      api.get("/users/profil/")
        .then((res) => setUser(res.data))
        .catch(() => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        })
        .finally(() => setLoading(false));
    } else {
        setLoading(false);
    }
  }, []);

  // ── Inscription ──
  const register = async (nom, prenom, email, role, password, password2) => {
    const res = await api.post("/users/register/", {
      nom,
      prenom,
      email,
      role,
      password,
      password2,
    });
    return res.data;
  };

  // ── Connexion ──
  const login = async (email, password) => {
    const res = await api.post("/auth/login/", { email, password });

    localStorage.setItem("access_token",  res.data.access);
    localStorage.setItem("refresh_token", res.data.refresh);

    // Récupère le profil après connexion
    const profil = await api.get("/users/profil/");
    setUser(profil.data);

    return profil.data;
  };

  // ── Déconnexion ──
  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personnalisé
export function useAuth() {
  return useContext(AuthContext);
}