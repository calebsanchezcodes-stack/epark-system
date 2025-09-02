// src/pages/HomePage.js
import React from "react";
import { motion } from "framer-motion";
import logoo from "./logoo.png"; // 👈 importas tu logo cuadrado

const HomePage = () => {
  return (
    <motion.div
      className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 min-h-screen flex flex-col justify-start homepage-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Sección de bienvenida */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-800 mb-4 drop-shadow">
          Bienvenido
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 px-2 sm:px-0">
          Tu solución inteligente para encontrar estacionamientos de
          forma rápida y segura.
        </p>

        {/* Imagen destacada */}
        <div className="flex justify-center">
          <motion.img
            src={logoo}
            alt="E-Park System"
            className="homepage-logo" // 👈 le damos clase específica
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </div>

      {/* Lista de estacionamientos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Aquí después puedes mapear tus ParkingCard */}
        {/* <ParkingCard ... /> */}
      </div>
    </motion.div>
  );
};

export default HomePage;
