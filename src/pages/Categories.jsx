import React, { useState } from "react";

export default function Categories() {
  const [categories, setCategories] = useState([
    { id: 1, name: "Plats principaux", description: "Les repas principaux du menu" },
    { id: 2, name: "Desserts", description: "Gâteaux, glaces, fruits..." },
    { id: 3, name: "Boissons", description: "Jus, sodas, cafés, thés..." },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");

  const addCategory = () => {
    if (!categoryName.trim()) return;

    const newCategory = {
      id: Date.now(),
      name: categoryName,
      description: description,
    };

    setCategories([newCategory, ...categories]);
    setCategoryName("");
    setDescription("");
    setShowModal(false);
  };

  const deleteCategory = (id) => {
    setCategories(categories.filter((cat) => cat.id !== id));
  };

  return (
    <div className="flex-1 min-h-screen p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">📂 Catégories</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + Nouvelle catégorie
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white rounded-lg shadow-md overflow-hidden">
          <thead className="bg-yellow-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left">Nom</th>
              <th className="py-3 px-4 text-left">Description</th>
              <th className="py-3 px-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4 font-semibold text-gray-700">{cat.name}</td>
                <td className="py-3 px-4 text-gray-600">{cat.description}</td>
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => deleteCategory(cat.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => deleteCategory(cat.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 w-11/12 max-w-md flex flex-col gap-4 animate-fadeIn"
          >
            <h2 className="text-xl font-bold mb-2 text-gray-800">Nouvelle catégorie</h2>
            <input
              type="text"
              placeholder="Nom de la catégorie"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="w-full border p-2 rounded"
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border p-2 rounded"
            ></textarea>

            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded border hover:bg-gray-100"
              >
                Annuler
              </button>
              <button
                onClick={addCategory}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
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
