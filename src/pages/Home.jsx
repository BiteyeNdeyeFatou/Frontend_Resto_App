import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import { Link } from "react-router-dom";


<Link to="/dashboard" className="bg-orange-600 text-white py-2 px-4 rounded-xl">
  Accéder au Dashboard
</Link>


function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')", // ton image
      }}
    >
      {/* Overlay noir transparent */}
      <div className="content-box">
  <h1 className="text-4xl font-bold mb-4">
    Bienvenue au Restaurant de l'Isep
  </h1>
  <p className="text-lg mb-6">Découvre les meilleures saveurs</p>

  <button
    onClick={() => navigate("/login")}
    className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-lg transition"
  >
    Explorer
  </button>
</div>

    </div>
  );
}

export default Home;
