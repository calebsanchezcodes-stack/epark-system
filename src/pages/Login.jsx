import React, { useState } from "react";
import { BACKEND_URL } from "../config";

const Login = ({ onLogin }) => {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  // --- LOGIN ---
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username || !password)
      return setError("Completa usuario y contraseña");

    try {
      const res = await fetch(`${BACKEND_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      console.log("Respuesta login:", data);

      if (res.ok) {
        setError("");

        const userData = {
          username: data.username || data.user?.username || "",
          email: data.email || data.user?.email || "",
        };

        localStorage.setItem("user", JSON.stringify(userData));
        onLogin(userData);
      } else {
        setError(data.error || "Usuario o contraseña incorrectos");
      }
    } catch {
      setError("Error al conectar con el servidor");
    }
  };

  // --- REGISTRO ---
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!username || !password || !password2 || !email) {
      return setError("Completa todos los campos");
    }
    if (password !== password2) {
      return setError("Las contraseñas no coinciden");
    }

    try {
      const res = await fetch(`${BACKEND_URL}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
          confirmPassword: password2,
          email,
        }),
      });
      const data = await res.json();
      console.log("Respuesta register:", data);

      if (res.ok) {
        setError("");

        const userData = {
          username: data.username || data.user?.username || username,
          email: data.email || data.user?.email || email,
        };

        localStorage.setItem("user", JSON.stringify(userData));
        onLogin(userData);
      } else {
        setError(data.error || "Error al registrar usuario");
      }
    } catch {
      setError("Error al conectar con el servidor");
    }
  };

  return (
    <>
      <style>{`
        .login-container {
          width: 100%;
          max-width: 400px;
          margin: 40px auto;
          padding: 30px;
          border-radius: 16px;
          background: #111827;
          color: #f9fafb;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);
        }
        .login-title {
          text-align: center;
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 20px;
          color: #3b82f6;
          text-shadow: 0 0 8px rgba(59, 130, 246, 0.6);
        }
        .login-input {
          width: 100%;
          padding: 12px 14px;
          margin-bottom: 15px;
          border: 1px solid #374151;
          border-radius: 10px;
          font-size: 15px;
          background: #1f2937;
          color: #f9fafb;
          transition: all 0.2s ease-in-out;
        }
        .login-input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 8px rgba(59, 130, 246, 0.6);
          outline: none;
        }
        .login-button {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: #fff;
          font-size: 15px;
          font-weight: bold;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          margin-top: 10px;
        }
        .login-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(37, 99, 235, 0.6);
        }
        .login-toggle {
          margin-top: 15px;
          text-align: center;
          font-size: 14px;
          color: #d1d5db;
        }
        .login-toggle button {
          background: none;
          border: none;
          color: #3b82f6;
          font-weight: 600;
          cursor: pointer;
          text-decoration: underline;
        }
        .error-msg {
          color: #ef4444;
          text-align: center;
          margin-bottom: 10px;
          font-weight: 500;
        }

        /* 📱 RESPONSIVE */
        @media (max-width: 480px) {
          .login-container {
            margin: 20px;
            padding: 20px;
            max-width: 100%;
          }
          .login-title {
            font-size: 1.5rem;
          }
          .login-input {
            font-size: 14px;
            padding: 10px 12px;
          }
          .login-button {
            font-size: 14px;
            padding: 10px;
          }
        }
      `}</style>

      <div className="login-container">
        <h2 className="login-title">
          {mode === "login" ? "Iniciar Sesión" : "Registrarse"}
        </h2>
        {error && <p className="error-msg">{error}</p>}

        {mode === "login" ? (
          <form onSubmit={handleLogin}>
            <input
              className="login-input"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              className="login-input"
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="login-button">
              Entrar
            </button>
            <p className="login-toggle">
              ¿No tienes cuenta?{" "}
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setMode("register");
                }}
              >
                Regístrate aquí
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <input
              className="login-input"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              className="login-input"
              type="email"
              placeholder="Correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="login-input"
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <input
              className="login-input"
              type="password"
              placeholder="Confirmar contraseña"
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
            />
            <button type="submit" className="login-button">
              Registrarme
            </button>
            <p className="login-toggle">
              ¿Ya tienes cuenta?{" "}
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setMode("login");
                }}
              >
                Inicia sesión aquí
              </button>
            </p>
          </form>
        )}
      </div>
    </>
  );
};

export default Login;
