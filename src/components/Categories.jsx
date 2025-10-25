// src/components/Categories.jsx
import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/categories");
        setCategories(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div>
      <h2>Catégories</h2>
      <ul>
        {categories.map((cat) => (
          <li key={cat.id}>{cat.name} - {cat.description}</li>
        ))}
      </ul>
    </div>
  );
}
