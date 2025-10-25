import React, { useState } from "react";

export default function AdminOrders() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");

  const allOrders = [
    { id: 1, client: "Fatou Ndiaye", items: "Pizza, Jus de bissap", total: 8500, date: "2025-10-12", status: "Livré" },
    { id: 2, client: "Ousmane Ba", items: "Thé, Croissant", total: 3000, date: "2025-10-12", status: "En préparation" },
    { id: 3, client: "Moussa Diop", items: "Yassa Poulet", total: 7000, date: "2025-10-11", status: "Annulé" },
  ];

  const filteredOrders = allOrders.filter(
    (order) =>
      (statusFilter === "Tous" || order.status === statusFilter) &&
      order.client.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-800">📦 Gestion des Commandes</h1>

      {/* Barre de recherche et filtre */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <input
          type="text"
          placeholder="Rechercher un client..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border rounded-lg w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
        >
          <option value="Tous">Tous les statuts</option>
          <option value="En préparation">En préparation</option>
          <option value="Livré">Livré</option>
          <option value="Annulé">Annulé</option>
        </select>
      </div>

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white rounded-lg shadow-md overflow-hidden">
          <thead className="bg-yellow-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left">Client</th>
              <th className="py-3 px-4 text-left">Produits</th>
              <th className="py-3 px-4 text-left">Total (F CFA)</th>
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-left">Statut</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-800">{order.client}</td>
                  <td className="py-3 px-4 text-gray-600">{order.items}</td>
                  <td className="py-3 px-4 text-gray-800 font-semibold">{order.total}</td>
                  <td className="py-3 px-4 text-gray-600">{order.date}</td>
                  <td className={`py-3 px-4 font-semibold ${
                    order.status === "Livré" ? "text-green-600" :
                    order.status === "Annulé" ? "text-red-600" : "text-yellow-600"
                  }`}>
                    {order.status}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-6 text-center text-gray-500 italic">
                  Aucune commande trouvée 😔
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
