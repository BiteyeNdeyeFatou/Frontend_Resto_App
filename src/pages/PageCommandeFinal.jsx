import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const menu = [
  { id: 1, name: "Pizza Margherita", category: "Plat", price: 5000, img: "https://images.unsplash.com/photo-1601924582975-18a1c29ec68a?auto=format&fit=crop&w=400&q=80" },
  { id: 2, name: "Burger Cheese", category: "Plat", price: 3500, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80" },
  { id: 3, name: "Salade César", category: "Entrée", price: 2500, img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=400&q=80" },
  { id: 4, name: "Soda Cola", category: "Boisson", price: 1000, img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=400&q=80" },
  { id: 5, name: "Pâtes Carbonara", category: "Plat", price: 4500, img: "https://images.unsplash.com/photo-1603072112460-2d89ffec6efc?auto=format&fit=crop&w=400&q=80" },
  { id: 6, name: "Soupe Tomate", category: "Entrée", price: 2000, img: "https://images.unsplash.com/photo-1589308078056-4f8d50d7ed9d?auto=format&fit=crop&w=400&q=80" },
];

function PageCommandeFinal() {
  const [panier, setPanier] = useState([]);
  const [panierOpen, setPanierOpen] = useState(false);

  const ajouterAuPanier = (article) => {
    const exist = panier.find((item) => item.id === article.id);
    if (exist) {
      setPanier(
        panier.map((item) =>
          item.id === article.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setPanier([...panier, { ...article, qty: 1 }]);
    }
    setPanierOpen(true);
  };

  const retirerDuPanier = (article) => {
    const exist = panier.find((item) => item.id === article.id);
    if (exist.qty === 1) {
      setPanier(panier.filter((item) => item.id !== article.id));
    } else {
      setPanier(
        panier.map((item) =>
          item.id === article.id ? { ...item, qty: item.qty - 1 } : item
        )
      );
    }
  };

  const total = panier.reduce((acc, item) => acc + item.price * item.qty, 0);
  const categories = [...new Set(menu.map((item) => item.category))];

  return (
    <div className="relative font-sans">
      {/* Bouton panier mobile */}
      <button
        className="fixed bottom-6 right-6 bg-orange-600 text-white p-4 rounded-full shadow-lg z-50 md:hidden"
        onClick={() => setPanierOpen(!panierOpen)}
      >
        🛒 Panier ({panier.length})
      </button>

      {/* Menu */}
      <div className="p-6 md:pr-96">
        <h1 className="text-4xl font-bold mb-8 text-center text-orange-800">
          Restaurant ISEP
        </h1>

        {categories.map((cat) => (
          <div key={cat} className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-orange-700">{cat}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menu
                .filter((item) => item.category === cat)
                .map((article) => (
                  <motion.div
                    key={article.id}
                    className="bg-white p-4 rounded-3xl shadow-md flex flex-col items-center hover:shadow-xl transition-shadow"
                    whileHover={{ scale: 1.05 }}
                  >
                    <img
                      src={article.img}
                      alt={article.name}
                      className="w-full h-40 object-cover rounded-2xl mb-4"
                    />
                    <h3 className="text-xl font-semibold">{article.name}</h3>
                    <p className="text-gray-700 font-medium">{article.price} FCFA</p>
                    <button
                      onClick={() => ajouterAuPanier(article)}
                      className="mt-3 bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-2xl w-full transition-colors"
                    >
                      Ajouter
                    </button>
                  </motion.div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Panier flottant */}
      <AnimatePresence>
        {panierOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 w-full md:w-96 bg-white p-6 shadow-xl h-full z-40 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-orange-800">Panier</h2>
              <button
                className="text-gray-600 hover:text-gray-800 text-2xl"
                onClick={() => setPanierOpen(false)}
              >
                ✕
              </button>
            </div>

            {panier.length === 0 ? (
              <p className="text-gray-600">Votre panier est vide</p>
            ) : (
              panier.map((item) => (
                <motion.div
                  key={item.id}
                  className="flex justify-between items-center mb-4 bg-orange-50 p-3 rounded-xl shadow"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.2 }}
                >
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-gray-700">{item.price} x {item.qty} = {item.price * item.qty} FCFA</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => ajouterAuPanier(item)}
                      className="bg-green-500 text-white px-2 py-1 rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => retirerDuPanier(item)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      -
                    </button>
                  </div>
                </motion.div>
              ))
            )}

            <div className="mt-6 border-t pt-4 text-right font-bold text-lg text-orange-800">
              Total: {total} FCFA
            </div>
            {panier.length > 0 && (
              <button className="mt-4 w-full bg-orange-600 text-white py-3 rounded-2xl hover:bg-orange-700 transition-colors text-lg font-semibold">
                Valider la commande
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default PageCommandeFinal;
