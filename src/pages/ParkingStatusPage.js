import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import "../styles.css";

const ParkingStatusPage = () => {
  const [parkingData, setParkingData] = useState([]);

  useEffect(() => {
  // 🔹 Detecta la IP o localhost automáticamente
  const host = window.location.hostname; 
  const socket = io(`http://${host}:4000`);

  // 🔹 Fetch inicial desde API
  const fetchData = async () => {
    try {
      const res = await fetch(`http://${host}:4000/api/parking-status`);
      const data = await res.json();
      setParkingData(data);
    } catch (error) {
      console.error("Error al obtener datos del servidor:", error);
    }
  };
  fetchData();

  // 🔹 Escuchar actualizaciones en tiempo real
  socket.on("estadoSensor", (nuevo) => {
    setParkingData((prev) => {
      const copia = [...prev];
      const index = copia.findIndex((p) => p.lugarId === nuevo.lugarId);

      if (index !== -1) {
        copia[index] = { ...copia[index], ...nuevo };
      } else {
        copia.push(nuevo);
      }
      return copia;
    });
  });

  return () => socket.disconnect();
}, []);


  return (
    <div className="parking-container">
      <h1 className="parking-title">Estado del Estacionamiento</h1>

      {/* Cuadros */}
      <div className="cuadrosContainer">
        {Array.from({ length: 10 }).map((_, index) => {
          const lugar = parkingData.find((p) => p.lugarId === index + 1);
          let estadoClase = "libre";

          // Azul = libres especiales (ejemplo: 1 y 3)
          if ([1, 3].includes(index + 1) && (!lugar || lugar.estado === "LIBRE")) {
            estadoClase = "libre-discapacidad";
          }

          // Rojo si ocupado
          if (lugar?.estado === "OCUPADO") {
            estadoClase = "ocupado";
          }

          return (
            <div key={index} className={`cuadroEstado ${estadoClase}`}>
              Lugar {index + 1}
            </div>
          );
        })}
      </div>

      <h2 className="parking-subtitle">Estado en MongoDB</h2>

      {/* Tabla */}
      <div className="table-container">
        <table className="tablaEstado">
          <thead>
            <tr>
              <th>LUGAR</th>
              <th>ESTADO</th>
              <th>HORA ENTRADA</th>
              <th>HORA SALIDA</th>
              <th>ÚLTIMA ACTUALIZACIÓN</th>
            </tr>
          </thead>
          <tbody>
            {parkingData.map((p, i) => (
              <tr key={i}>
                <td>{p.lugarId}</td>
                <td>{p.estado}</td>
                <td>{p.horaEntrada ? new Date(p.horaEntrada).toLocaleString() : "--"}</td>
                <td>{p.horaSalida ? new Date(p.horaSalida).toLocaleString() : "--"}</td>
                <td>{p.actualizadoEn ? new Date(p.actualizadoEn).toLocaleString() : "--"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ParkingStatusPage;
