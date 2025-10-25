// src/pages/Localisation.jsx
import React from "react";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import QRCode from "../assets/qrcode_www.isep-thies.sn.png"; // ton image QR code

export default function Localisation() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-8">
        {/* Titre principal */}
        <h1 className="text-2xl font-bold text-center text-purple-700 mb-4">
          Restaurant ISEP de Thiès
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Retrouvez ci-dessous nos coordonnées et l’emplacement exact sur Google Maps.
          Vous pouvez aussi scanner le QR Code pour accéder directement à notre site.
        </p>

        {/* QR Code */}
        <div className="flex justify-center mb-6">
          <img
            src={QRCode}
            alt="QR Code ISEP"
            className="w-20 h-20 rounded-md border border-gray-300 shadow-sm"
          />
        </div>



        {/* Coordonnées */}
        <div className="flex flex-col gap-4 items-center mb-6">
          <div className="flex items-center gap-4 text-gray-700">
            <FiMapPin className="text-purple-500 w-6 h-6" />
            <span>Route Nationale 2 × VCN – Thiès</span>
          </div>
          <div className="flex items-center gap-4 text-gray-700">
            <FiPhone className="text-purple-500 w-6 h-6" />
            <span>+221 33 951 24 25</span>
          </div>
          <div className="flex items-center gap-4 text-gray-700">
            <FiMail className="text-purple-500 w-6 h-6" />
            <span>isep@isep-thies.edu.sn</span>
          </div>
        </div>

        {/* Lien Google Maps */}
        <div className="flex justify-center">
          <a
            href="https://www.google.com/maps/place/ISEP+Thies"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-full shadow hover:bg-purple-700 transition"
          >
            📍 Voir sur Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
