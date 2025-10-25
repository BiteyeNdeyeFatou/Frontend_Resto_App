import React, { useState } from "react";

export default function ProductsMenus() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [products, setProducts] = useState([
    { id: 1, name: "Pizza simple", price: 4000, category: "Fast_Foot" },
    { id: 2, name: "Pizza Classique", price: 5000, category: "Fast_Foot" },
    { id: 3, name: "Burger Classique", price: 4000, category: "Fast_Foot" },
    { id: 4, name: "Burger simple", price: 3000, category: "Fast_Foot" },
    { id: 5, name: "Fataya complet", price: 1500, category: "Fast_Foot" },
    { id: 6, name: "Tacos Viande", price: 3800, category: "Fast_Foot" },
    { id: 7, name: "Pain_Thon", price: 300, category: "Petit_Dejeuner" },
    { id: 8, name: "Sandich", price: 2000, category: "Petit_Dejeuner" },
    { id: 9, name: "Thiagri", price: 500, category: "Petit_Dejeuner" },
    { id: 10, name: "Yassa Poisson", price: 2000, category: "Plat_Repas" },
    { id: 11, name: "Yassa Poulet", price: 2500, category: "Plat_Repas" },
    { id: 12, name: "Riz Poisson", price: 1500, category: "Plat_Repas" },
    { id: 13, name: "Mafé", price: 1000, category: "Plat_Repas" },
    { id: 14, name: "Bouy", price: 500, category: "Jus" },
    { id: 15, name: "Bisap", price: 400, category: "Jus" },
    { id: 16, name: "Tamarin", price: 600, category: "Jus" },
    { id: 17, name: "La mousse au chocolat", price: 1300, category: "Deserts" },
    { id: 18, name: "Le tiramisu", price: 1000, category: "Deserts" },
    { id: 19, name: "La tarte au citron", price: 1500, category: "Deserts" },
    { id: 20, name: "Le millefeuille", price: 2000, category: "Deserts" },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formName, setFormName] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formCategory, setFormCategory] = useState("Fast_Foot");

  const filteredProducts = products.filter(
    (p) =>
      (categoryFilter === "All" || p.category === categoryFilter) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  const openAddModal = () => {
    setEditingProduct(null);
    setFormName("");
    setFormPrice("");
    setFormCategory("Fast_Foot");
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormPrice(product.price);
    setFormCategory(product.category);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formName || !formPrice) return;

    if (editingProduct) {
      setProducts(
        products.map((p) =>
          p.id === editingProduct.id
            ? { ...p, name: formName, price: parseInt(formPrice), category: formCategory }
            : p
        )
      );
    } else {
      const newProduct = {
        id: Date.now(),
        name: formName,
        price: parseInt(formPrice),
        category: formCategory,
      };
      setProducts([...products, newProduct]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce produit ?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800">🍽️ Produits & Menus</h1>
        <button
          onClick={openAddModal}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-xl font-semibold shadow-lg transition"
        >
          + Ajouter un produit
        </button>
      </div>

      {/* Barre de recherche et filtre */}
      <div className="flex flex-wrap gap-4 mb-8">
        <input
          type="text"
          placeholder="🔍 Rechercher un produit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg w-full sm:w-1/2 focus:ring-2 focus:ring-yellow-400 outline-none"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
        >
          <option value="All">Toutes les catégories</option>
          <option value="Petit_Dejeuner">Petit_Dejeuner</option>
          <option value="Plat_Repas">Plat_Repas</option>
          <option value="Jus">Jus</option>
          <option value="Deserts">Deserts</option>
          <option value="Fast_Foot">Fast_Foot</option>
        </select>
      </div>

      {/* Tableau des produits */}
      <div className="overflow-x-auto bg-white rounded-2xl shadow-xl">
        <table className="w-full table-auto border-collapse">
          <thead className="bg-yellow-500 text-white">
            <tr>
              <th className="py-4 px-6 text-left text-sm uppercase tracking-wider">Nom</th>
              <th className="py-4 px-6 text-left text-sm uppercase tracking-wider">Catégorie</th>
              <th className="py-4 px-6 text-left text-sm uppercase tracking-wider">Prix (FCFA)</th>
              <th className="py-4 px-6 text-center text-sm uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p, index) => (
              <tr
                key={p.id}
                className={`${index % 2 === 0 ? "bg-yellow-50" : "bg-white"} hover:bg-yellow-100 transition`}
              >
                <td className="py-3 px-6 font-medium text-gray-800">{p.name}</td>
                <td className="py-3 px-6 text-gray-700">{p.category}</td>
                <td className="py-3 px-6 text-gray-700">{p.price}</td>
                <td className="py-3 px-6 text-center">
                  <button
                    onClick={() => openEditModal(p)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg mr-2 transition"
                  >
                    ✏️ Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                  >
                    🗑️ Supprimer
                  </button>
                </td>
              </tr>
            ))}
            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="4" className="py-6 text-center text-gray-500 italic">
                  Aucun produit trouvé 😔
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modale Ajouter / Modifier */}
      {isModalOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
              <h2 className="text-2xl font-bold mb-6 text-center">
                {editingProduct ? "Modifier le produit" : "Ajouter un produit"}
              </h2>
              <form className="space-y-5" onSubmit={handleSubmit}>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Nom du produit"
                  className="w-full border-b-2 border-gray-300 py-2 focus:border-yellow-500 outline-none"
                  required
                />
                <input
                  type="number"
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                  placeholder="Number"  // <-- ici
                  className="w-full border-b-2 border-gray-300 py-2 focus:border-yellow-500 outline-none"
                  required
                />

                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full border-b-2 border-gray-300 py-2 focus:border-yellow-500 outline-none"
                >
                  <option value="Petit_Dejeuner">Petit_Dejeuner</option>
                  <option value="Plat_Repas">Plat_Repas</option>
                  <option value="Jus">Jus</option>
                  <option value="Deserts">Deserts</option>
                  <option value="Fast_Foot">Fast_Foot</option>
                </select>

                <div className="flex justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 transition"
                  >
                    {editingProduct ? "Modifier" : "Ajouter"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
