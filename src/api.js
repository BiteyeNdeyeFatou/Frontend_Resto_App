import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5000/api", // remplace par l'URL de ton backend
});

// Fonction pour définir le token JWT dans les headers
export const setToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};
