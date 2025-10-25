import React from "react";

function Login() {
  return (
<div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-yellow-100 via-yellow-200 to-yellow-400">
      <div className="bg-white rounded-2xl shadow-xl p-10 w-[400px] max-w-full">
        {/* Icon + Title */}
        <div className="text-center mb-6">
          <span className="text-4xl">🍽️</span>
          <h1 className="text-3xl font-bold text-blue-600">IsepResto</h1>
          <p className="text-gray-500 text-sm">Système de gestion des restaurants</p>
        </div>

        {/* Form */}
        <form className="space-y-5">
          <div>
            <label className="text-gray-600 text-sm">Nom d'utilisateur</label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <input
                type="text"
                placeholder="admin"
                className="block w-full px-4 py-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-900"
              />
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">👤</span>
            </div>
          </div>

          <div>
            <label className="text-gray-600 text-sm">Mot de passe</label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <input
                type="password"
                placeholder="••••••••"
                className="block w-full px-4 py-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-900"
              />
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">🔒</span>
            </div>
          </div>

          <div className="flex items-center">
            <input type="checkbox" id="remember" className="h-4 w-4 text-blue-600" />
            <label htmlFor="remember" className="ml-2 block text-sm text-gray-600">
              Se souvenir de moi
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-400 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:scale-15 transition-transform"
          >
            Se connecter
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 text-xs mt-6">
          © 2025 Resto - Tous droits réservés
        </p>
      </div>
    </div>
  );
}

export default Login;
