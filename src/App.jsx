// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./Header";
import Homes from "./components/Homes";
import ProductsMenus from "./pages/ProductsMenus";
import ClientOrders from "./pages/ClientOrders";
import AdminOrders from "./pages/AdminOrders";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import OrderDetails from "./pages/OrderDetails";
import Reservations from "./pages/Reservations";
import Categories from "./pages/Categories";
import Localisation from "./pages/Localisation";
import Profile from "./pages/Profile";
import PrivateRoute from "./components/PrivateRoute";
import "./App.css";
import DashboardLayout from "./components/Layout";


export default function App() {
  const [openSidebarToggle, setOpenSidebarToggle] = useState(false);
  const [user, setUser] = useState({
    name: "Admin",
    email: "admin@example.com",
    password: "",
    image: ""
  });

  const toggleSidebar = () => setOpenSidebarToggle(!openSidebarToggle);

  const logout = () => {
    alert("Déconnexion !");
    // Ici tu peux réinitialiser le user ou rediriger vers login
  };

  // Layout commun pour toutes les pages privées
  const MainLayout = ({ children }) => (
    <div className="grid-container">
      <Header OpenSidebar={toggleSidebar} user={user} logout={logout} />
      <Sidebar openSidebarToggle={openSidebarToggle} />
      {children}
    </div>
  );

  return (
    <Router>
      <Routes>
        {/* Page Login */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <MainLayout>
                <Dashboard />
                <Homes />
              </MainLayout>
            </PrivateRoute>
          }
        />

        {/* Produits / Menus */}
        <Route
          path="/products-menus"
          element={
            <PrivateRoute>
              <MainLayout>
                <ProductsMenus />
              </MainLayout>
            </PrivateRoute>
          }
        />

        {/* Commandes client */}
        <Route
          path="/orders"
          element={
            <PrivateRoute>
              <MainLayout>
                <ClientOrders />
              </MainLayout>
            </PrivateRoute>
          }
        />

        {/* Commandes admin */}
        <Route
          path="/admin/orders"
          element={
            <PrivateRoute>
              <MainLayout>
                <AdminOrders />
              </MainLayout>
            </PrivateRoute>
          }
        />

        {/* Détails commande */}
        <Route
          path="/commandes/:id"
          element={
            <PrivateRoute>
              <MainLayout>
                <OrderDetails />
              </MainLayout>
            </PrivateRoute>
          }
        />

        {/* Réservations */}
        <Route
          path="/reservations"
          element={
            <PrivateRoute>
              <MainLayout>
                <Reservations />
              </MainLayout>
            </PrivateRoute>
          }
        />

        {/* Catégories */}
        <Route
          path="/categories"
          element={
            <PrivateRoute>
              <MainLayout>
                <Categories />
              </MainLayout>
            </PrivateRoute>
          }
        />

        {/* Localisation */}
        <Route
          path="/localisation"
          element={
            <PrivateRoute>
              <MainLayout>
                <Localisation />
              </MainLayout>
            </PrivateRoute>
          }
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <MainLayout>
                <Profile user={user} updateUser={setUser} />
              </MainLayout>
            </PrivateRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}
