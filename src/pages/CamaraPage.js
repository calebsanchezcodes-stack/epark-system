import React, { useState, useEffect } from "react";

export default function CamaraPage() {
  const proxyUrl = "http://localhost:4000/api/cam/stream";
  const [imgSrc, setImgSrc] = useState(proxyUrl);

  // Forzar refresco si el navegador corta la conexión
  useEffect(() => {
    const interval = setInterval(() => {
      setImgSrc(proxyUrl + "?t=" + new Date().getTime());
    }, 2000); // cada 2 segundos
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-6">📷 Cámara ESP32-CAM</h1>
      <img
        src={imgSrc}
        alt="ESP32-CAM Stream"
        className="rounded-2xl border-4 border-white shadow-lg w-[640px] h-[480px]"
      />
    </div>
  );
}