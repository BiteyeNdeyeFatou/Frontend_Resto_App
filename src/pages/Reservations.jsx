import React, { useState } from "react";

export default function Reservations() {
  // 🔹 Liste d'exemple de réservations
  const [reservations, setReservations] = useState([
    { id: 1, name: "Fatou Ndiaye", people: 4, date: "2025-10-14", time: "19:00", status: "Confirmée" },
    { id: 2, name: "Mamadou Sow", people: 2, date: "2025-10-15", time: "20:30", status: "En attente" },
  ]);

  // 🔹 États du formulaire
  const [showModal, setShowModal] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [productName, setProductName] = useState("");
  const [people, setPeople] = useState(1);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  // 🔹 Ajouter une nouvelle réservation
  const handleAddReservation = (e) => {
    e.preventDefault();

    const newReservation = {
      id: reservations.length + 1,
      name: customerName,
      product: productName,
      people,
      date,
      time,
      status: "En attente",
    };

    setReservations([...reservations, newReservation]);
    setShowModal(false);

    // Réinitialisation du formulaire
    setCustomerName("");
    setProductName("");
    setPeople(1);
    setDate("");
    setTime("");
    setNotes("");
  };

  return (
    <div className="flex-1 p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Réservations</h1>

      <button
        onClick={() => setShowModal(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Nouvelle réservation
      </button>

      {/* Tableau des réservations */}
      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-2xl overflow-hidden">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Nom client</th>
              <th className="px-4 py-3 text-left">Personnes</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Heure</th>
              <th className="px-4 py-3 text-left">Statut</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((res) => (
              <tr key={res.id} className="border-t">
                <td className="px-4 py-3">{res.name}</td>
                <td className="px-4 py-3">{res.people}</td>
                <td className="px-4 py-3">{res.date}</td>
                <td className="px-4 py-3">{res.time}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-sm ${
                      res.status === "Confirmée"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {res.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modale d’ajout */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-2xl p-6 w-11/12 max-w-md animate-fadeIn space-y-4">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Nouvelle Réservation</h2>
            <form onSubmit={handleAddReservation} className="space-y-4">
              <input
                type="text"
                placeholder="Nom du client"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Nom du produit (optionnel)"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Nombre de personnes"
                value={people}
                onChange={(e) => setPeople(e.target.value)}
                required
                min="1"
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                placeholder="Notes (optionnel)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400 transition"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
