// src/pages/Login.jsx
import React, { useState } from "react";
import { User, Lock, LogIn } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // Page à rediriger après login
  const from = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔹 Vérification simplifiée
    if (email === "admin@example.com" && password === "1234") {
      // 🔹 On stocke dans localStorage
      localStorage.setItem("isLoggedIn", "true");

      // 🔹 Redirige vers la page demandée
      navigate(from, { replace: true });
    } else {
      alert("Nom d'utilisateur ou mot de passe incorrect");
    }
  };

  return (
    <div className="login-bg">
      <div className="wrapper">
        <h1>IsepResto</h1>
        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="input-box">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <User className="icon" size={18} />
          </div>

          {/* Mot de passe */}
          <div className="input-box">
            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Lock className="icon" size={18} />
          </div>

          {/* Bouton connexion */}
          <button type="submit">
            <LogIn size={18} className="mr-2" /> Se connecter
          </button>

          <div className="sign_up-link">
            <p>© 2025 IsepResto - Tous droits réservés</p>
          </div>
        </form>
      </div>
    </div>
  );
}
