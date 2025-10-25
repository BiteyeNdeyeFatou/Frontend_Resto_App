import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile({ user, updateUser }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || "");
  const [password, setPassword] = useState(""); // Nouveau champ password
  const [image, setImage] = useState(user.image || "");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser({ ...user, name, email, phone, image });
    alert("Profil mis à jour !");
  };

  return (
    <div className="container mx-auto p-6">
    <h1 className="text-2xl font-semibold mb-6 text-center flex items-center justify-center gap-2">
      <i className="fas fa-user-edit"></i> Mon Profil
    </h1>
    


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Informations personnelles */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium mb-4 flex items-center justify-center gap-2">
          <i className="fas fa-info-circle"></i> Informations Personnelles
        </h2>


            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nom complet</label>
                <input
                  type="text"
                  className="w-80 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  className="w-80 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Téléphone</label>
                <input
                  type="tel"
                  className="w-80 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input
                  type="password"
                  className="w-80 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {/* Bouton centré avec espace au-dessus */}
              <div className="flex justify-center">
                <button
                  type="submit"
                  className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition flex items-center gap-2 mt-4"
                >
                  <i className="fas fa-save"></i> Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Informations du compte et sécurité */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium mb-4 flex items-center justify-center gap-2">
          <i className="fas fa-info-circle"></i> Informations du compte
        </h2>

            <div className="text-sm space-y-2">
              <div className="flex justify-center ">
                <span>Rôle :</span>
                <span className="bg-gray-300 text-gray-800 text-xs px-2 py-0.5 rounded">Admin</span>
              </div>
              <div className="flex justify-center ">
                <span>Compte créé :</span>
                <span>15/07/2025</span>
              </div>
              <div className="flex justify-center">
                <span>Dernière modification :</span>
                <span>20/10/2025 22:26</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-medium mb-4 flex items-center justify-center gap-2">
            <i className="fas fa-info-circle"></i> Séricuté 
          </h2>

            <p className="text-sm text-gray-500 mb-3">Gérez la sécurité de votre compte</p>
          <div className="flex justify-center">
            <button
              className="w-80 border border-gray-400 text-gray-800 px-3 py-2 rounded hover:bg-gray-100 transition flex items-center justify-center gap-2"
              onClick={() => navigate("/change-password")}
            >
              <i className="fas fa-key"></i> Changer le mot de passe
            </button>
          </div>

          </div>
        </div>
      </div>
    </div>
  );
}
