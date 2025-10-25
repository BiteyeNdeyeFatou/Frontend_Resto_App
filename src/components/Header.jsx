import React, { useState } from "react";
import { BsFillBellFill, BsFillEnvelopeFill, BsPersonCircle, BsSearch, BsJustify } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

export default function Header({ OpenSidebar, user, logout }) {
  const [openProfileMenu, setOpenProfileMenu] = useState(false);
  const navigate = useNavigate();

  const handleSettings = () => {
    setOpenProfileMenu(false);
    navigate("/profile"); // Redirige vers la page Profile
  };

  return (
    <header className="flex items-center justify-between bg-white p-4 shadow-md">
      <div className="flex items-center gap-4">
        <BsJustify className="text-2xl cursor-pointer" onClick={OpenSidebar} />
        <BsSearch className="text-2xl" />
      </div>

      <div className="flex items-center gap-4 relative">
        <BsFillBellFill className="text-2xl cursor-pointer" />
        <BsFillEnvelopeFill className="text-2xl cursor-pointer" />

        {/* Profil */}
        <button onClick={() => setOpenProfileMenu(!openProfileMenu)}>
          <img
            src={user?.image || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
            alt="profil"
            className="rounded-full w-10 h-10 border-2 border-yellow-400"
          />
        </button>

        {openProfileMenu && (
          <div className="absolute top-12 right-0 bg-white border rounded-lg shadow-lg w-48 z-50">
            <ul>
              <li className="px-4 py-2 border-b cursor-default">
                {user?.name}
              </li>
              <li className="px-4 py-2 border-b cursor-default text-sm text-gray-500">
                {user?.email}
              </li>
              <li
                className="px-4 py-2 cursor-pointer hover:bg-gray-100"
                onClick={handleSettings}
              >
                Paramètres
              </li>
              <li
                className="px-4 py-2 text-red-500 cursor-pointer hover:bg-gray-100"
                onClick={logout}
              >
                Déconnexion
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
