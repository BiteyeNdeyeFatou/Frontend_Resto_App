import React, { useState } from "react";

export default function ClientOrders() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // ✅ États séparés pour chaque champ du formulaire
  const [newOrderName, setNewOrderName] = useState("");
  const [newOrderAddress, setNewOrderAddress] = useState("");
  const [newOrderProduct, setNewOrderProduct] = useState("");
  const [newOrderPieces, setNewOrderPieces] = useState("");

  // ✅ Liste d'exemple de commandes
  const [orders, setOrders] = useState([
    {
      id: 1,
      produits: [
        { name: "Pizza Margherita", quantity: 1, price: 4000 },
        { name: "Jus de mangue", quantity: 1, price: 3000 },
      ],
      total: 7000,
      date: "2025-10-12",
      status: "Livré",
      adresse: "Isep Thiès, pavillon B",
    },
    {
      id: 2,
      produits: [{ name: "Tacos Poulet", quantity: 2, price: 2750 }],
      total: 5500,
      date: "2025-10-11",
      status: "En préparation",
      adresse: "Cité Ousmane Ngom, Thiès",
    },
  ]);

  // ✅ Filtrage des commandes
  const filteredOrders = orders.filter(
    (order) =>
      (statusFilter === "Tous" || order.status === statusFilter) &&
      order.produits
        .map((p) => p.name)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  // ✅ Ajouter une commande
  const handleAddOrder = () => {
    if (
      !newOrderName.trim() ||
      !newOrderAddress.trim() ||
      !newOrderProduct.trim() ||
      !newOrderPieces.trim()
    ) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const newOrder = {
      id: Date.now(),
      produits: [
        { name: newOrderProduct, quantity: Number(newOrderPieces), price: 5000 },
      ],
      total: 5000 * Number(newOrderPieces),
      date: new Date().toISOString().slice(0, 10),
      status: "En préparation",
      adresse: newOrderAddress,
    };

    setOrders([newOrder, ...orders]);
    setNewOrderName("");
    setNewOrderAddress("");
    setNewOrderProduct("");
    setNewOrderPieces("");
    setShowAddModal(false);
  };

  // ✅ Supprimer une commande
  const handleDeleteOrder = (id) => {
    setOrders(orders.filter((o) => o.id !== id));
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">🧾 Mes Commandes</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          + Nouvelle commande
        </button>
      </div>

      {/* 🔹 Barre de recherche */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
        <input
          type="text"
          placeholder="Rechercher un produit..."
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

      {/* 🔹 Tableau des commandes */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full border-collapse">
          <thead className="bg-yellow-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left">Produits</th>
              <th className="py-3 px-4 text-left">Total</th>
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-left">Statut</th>
              <th className="py-3 px-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    {order.produits.map((p) => p.name).join(", ")}
                  </td>
                  <td className="py-3 px-4 font-semibold">
                    {order.total.toLocaleString()} F
                  </td>
                  <td className="py-3 px-4">{order.date}</td>
                  <td className="py-3 px-4">{order.status}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => handleDeleteOrder(order.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Supprimer
                    </button>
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

      {/* 🔹 Modale d’ajout */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-11/12 max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-4">Nouvelle commande</h2>

            <input
              type="text"
              placeholder="Nom & Prénom"
              value={newOrderName}
              onChange={(e) => setNewOrderName(e.target.value)}
              className="w-full border p-2 rounded mb-4"
            />
            <input
              type="text"
              placeholder="Adresse"
              value={newOrderAddress}
              onChange={(e) => setNewOrderAddress(e.target.value)}
              className="w-full border p-2 rounded mb-4"
            />
            <input
              type="text"
              placeholder="Nom du produit"
              value={newOrderProduct}
              onChange={(e) => setNewOrderProduct(e.target.value)}
              className="w-full border p-2 rounded mb-4"
            />
            <input
              type="number"
              placeholder="Nombre de pièces"
              value={newOrderPieces}
              onChange={(e) => setNewOrderPieces(e.target.value)}
              className="w-full border p-2 rounded mb-4"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded border hover:bg-gray-100"
              >
                Annuler
              </button>
              <button
                onClick={handleAddOrder}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
