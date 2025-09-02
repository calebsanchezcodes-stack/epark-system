// pages/ProfilePage.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, LogOut, Edit3 } from "lucide-react";

const Profile = ({ onLogout }) => {
  const [user, setUser] = useState({ username: "", email: "" });
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);

        let username = "No disponible";
        let email = "No disponible";

        // Caso 1: { username: "caleb", email: "x@y.com" }
        if (typeof parsedUser.username === "string") {
          username = parsedUser.username;
          email = parsedUser.email || "No disponible";
        }
        // Caso 2: { username: { nombre: "caleb" }, email: "x@y.com" }
        else if (
          parsedUser.username &&
          typeof parsedUser.username === "object"
        ) {
          username = parsedUser.username.nombre || parsedUser.username.username || "No disponible";
          email = parsedUser.email || "No disponible";
        }
        // Caso 3: { user: { username: "caleb", email: "x@y.com" } }
        else if (parsedUser.user) {
          username =
            parsedUser.user.username ||
            parsedUser.user.nombre ||
            "No disponible";
          email = parsedUser.user.email || "No disponible";
        }

        // ✅ Evitar objetos, solo strings
        username = typeof username === "object" ? JSON.stringify(username) : username;
        email = typeof email === "object" ? JSON.stringify(email) : email;

        setUser({ username, email });
      }
    } catch (error) {
      console.error("Error leyendo user del localStorage:", error);
    }
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-black">
      {/* Tarjeta */}
      <div className="bg-gray-800/90 rounded-3xl shadow-2xl p-8 w-[420px] relative border border-gray-700">
        {/* Título con icono */}
        <h2 className="flex items-center justify-center gap-3 text-3xl font-semibold mt-2 mb-10 text-center">
          <User className="w-8 h-8 text-blue-400" />
          Mi Perfil
        </h2>

        {/* Datos */}
        <div className="space-y-6">
          {/* Nombre */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-900/60 hover:bg-gray-900 transition">
            <div>
              <p className="text-sm text-gray-400">Nombre</p>
              <p className="text-lg font-medium">
                {user.username || "No disponible"}
              </p>
            </div>
          </div>
        </div>

        {/* Botones */}
        <div className="flex gap-4 mt-10">
          <button
            onClick={() => {
              localStorage.removeItem("user");
              onLogout();
            }}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 py-3 rounded-2xl font-semibold shadow-md transition text-white"
          >
            <LogOut size={18} /> Salir
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
