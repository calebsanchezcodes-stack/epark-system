// src/App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { motion } from "framer-motion";

import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import CamaraPage from "./pages/CamaraPage";
import Login from "./pages/Login";
import ParkingStatusPage from "./pages/ParkingStatusPage"; // Página sensores

// Rutas privadas
const PrivateRoute = ({ usuario, children }) => {
  if (!usuario) return <Navigate to="/login" replace />;
  return children;
};

const App = () => {
  const [usuario, setUsuario] = useState(null);

  // Recuperar usuario de localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser?.username) setUsuario(storedUser.username);
  }, []);

  // Cuando alguien inicia sesión
  const handleLogin = (nombreUsuario) => {
    setUsuario(nombreUsuario);
    localStorage.setItem("user", JSON.stringify({ username: nombreUsuario }));
  };

  // Cerrar sesión
  const handleLogout = () => {
    setUsuario(null);
    localStorage.removeItem("user");
  };

  return (
    <Router>
      {usuario && <Header usuario={usuario} onLogout={handleLogout} />}

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Routes>
          {/* 🔹 LOGIN */}
          <Route
            path="/login"
            element={usuario ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />}
          />

          {/* 🔹 HOME */}
          <Route
            path="/"
            element={
              <PrivateRoute usuario={usuario}>
                <HomePage />
              </PrivateRoute>
            }
          />

          {/* 🔹 PERFIL */}
          <Route
            path="/profile"
            element={
              <PrivateRoute usuario={usuario}>
                <ProfilePage usuario={usuario} onLogout={handleLogout} />
              </PrivateRoute>
            }
          />

          {/* 🔹 CÁMARA */}
          <Route
            path="/camara"
            element={
              <PrivateRoute usuario={usuario}>
                <CamaraPage />
              </PrivateRoute>
            }
          />

          {/* 🔹 ESTADO DE ESTACIONAMIENTO */}
          <Route
            path="/parking-status"
            element={
              <PrivateRoute usuario={usuario}>
                <ParkingStatusPage />
              </PrivateRoute>
            }
          />

          {/* 🔹 Cualquier ruta → login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </motion.main>

      {usuario && <Footer />}
    </Router>
  );
};

export default App;
