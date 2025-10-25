import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function ClientOrders() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orders, setOrders] = useState([
    { id: 1, client: "Fatou Ndiaye", status: "Livrée", total: 12000 },
    { id: 2, client: "Ousmane Diop", status: "En cours", total: 8500 },
    { id: 3, client: "Awa Faye", status: "Annulée", total: 4500 },
  ]);

  const [newOrder, setNewOrder] = useState({
    client: "",
    status: "En cours",
    total: "",
  });

  // 🔍 Filtrage dynamique
  const filteredOrders = orders.filter(
    (o) =>
      o.client.toLowerCase().includes(search.toLowerCase()) &&
      (statusFilter === "Tous" || o.status === statusFilter)
  );

  // ➕ Ajout d’une nouvelle commande
  const handleAddOrder = () => {
    if (!newOrder.client || !newOrder.total) {
      alert("Veuillez remplir tous les champs !");
      return;
    }
    const newId = orders.length ? orders[orders.length - 1].id + 1 : 1;
    const newOrderObj = { id: newId, ...newOrder, total: parseFloat(newOrder.total) };
    setOrders([...orders, newOrderObj]);
    setNewOrder({ client: "", status: "En cours", total: "" });
    setShowAddModal(false);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* 🧭 Sidebar */}
      <Sidebar />

      {/* 🧩 Contenu principal */}
      <div className="flex-1 p-6 overflow-y-auto relative z-10">
        {/* 🔹 En-tête */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Commandes clients</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 shadow transition"
          >
            + Nouvelle commande
          </button>
        </div>

        {/* 🔍 Recherche et filtre */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Rechercher un client..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 p-2 rounded-lg flex-1"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 p-2 rounded-lg"
          >
            <option>Tous</option>
            <option>En cours</option>
            <option>Livrée</option>
            <option>Annulée</option>
          </select>
        </div>

        {/* 📋 Tableau des commandes */}
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-3">ID</th>
                <th className="p-3">Client</th>
                <th className="p-3">Statut</th>
                <th className="p-3">Total (FCFA)</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-t hover:bg-gray-50 cursor-pointer"
                  onClick={() => setSelectedOrder(order)}
                >
                  <td className="p-3">{order.id}</td>
                  <td className="p-3">{order.client}</td>
                  <td className="p-3">{order.status}</td>
                  <td className="p-3">{order.total.toLocaleString()}</td>
                  <td className="p-3 text-center">
                    <button className="text-blue-600 hover:underline">
                      Voir
                    </button>
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    Aucune commande trouvée
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* 🟩 Modale d’ajout */}
        {showAddModal && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 animate-fadeIn"
            onClick={() => setShowAddModal(false)}
          >
            <div
              className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative animate-slideUp"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                onClick={() => setShowAddModal(false)}
              >
                ×
              </button>
              <h2 className="text-xl font-bold mb-4 text-center">
                Ajouter une commande
              </h2>

              <input
                type="text"
                placeholder="Nom du client"
                value={newOrder.client}
                onChange={(e) => setNewOrder({ ...newOrder, client: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-2 mb-3"
              />

              <select
                value={newOrder.status}
                onChange={(e) => setNewOrder({ ...newOrder, status: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-2 mb-3"
              >
                <option>En cours</option>
                <option>Livrée</option>
                <option>Annulée</option>
              </select>

              <input
                type="number"
                placeholder="Montant total (FCFA)"
                value={newOrder.total}
                onChange={(e) => setNewOrder({ ...newOrder, total: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-2 mb-4"
              />

              <button
                onClick={handleAddOrder}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
              >
                Ajouter
              </button>
            </div>
          </div>
        )}

        {/* 🔵 Modale détails */}
        {selectedOrder && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 animate-fadeIn"
            onClick={() => setSelectedOrder(null)}
          >
            <div
              className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative animate-slideUp"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                onClick={() => setSelectedOrder(null)}
              >
                ×
              </button>
              <h2 className="text-xl font-bold mb-4 text-center">
                Détails commande #{selectedOrder.id}
              </h2>
              <p><strong>Client :</strong> {selectedOrder.client}</p>
              <p><strong>Statut :</strong> {selectedOrder.status}</p>
              <p><strong>Total :</strong> {selectedOrder.total.toLocaleString()} FCFA</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
