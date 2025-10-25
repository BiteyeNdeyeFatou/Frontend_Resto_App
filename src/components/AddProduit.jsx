// src/components/AddProduit.jsx
import React, { useState } from "react";
import { api } from "../api";

export default function AddProduit() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/produits", { name, description, price, category_id: categoryId });
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.error || "Erreur serveur");
    }
  };

  return (
    <div>
      <h2>Ajouter un produit</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input placeholder="Prix" type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
        <input placeholder="Category ID" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} />
        <button type="submit">Ajouter</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
