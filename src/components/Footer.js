import React from 'react';
import { motion } from 'framer-motion';
import { Home, Car, User, Camera } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
      style={{
        position: 'fixed',
        bottom: 0,
        width: '100%',
        backgroundColor: '#000',
        boxShadow: '0 -2px 8px rgba(51, 46, 192, 0.6)',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '12px 0',
        zIndex: 1000,
      }}
    >
      {/* Inicio */}
      <Link
        to="/"
        style={{
          textAlign: 'center',
          color: isActive('/') ? '#0f17a3ff' : '#fff',
          fontWeight: isActive('/') ? 'bold' : 'normal',
        }}
      >
        <Home />
        <div>Inicio</div>
      </Link>

      {/* Estacionamiento */}
      <Link
        to="/parking-status"
        style={{
          textAlign: 'center',
          color: isActive('/parking-status') ? '#0f17a3ff' : '#fff',
          fontWeight: isActive('/parking-status') ? 'bold' : 'normal',
        }}
      >
        <Car />
        <div>Estacionamiento</div>
      </Link>

      {/* Perfil */}
      <Link
        to="/profile"
        style={{
          textAlign: 'center',
          color: isActive('/profile') ? '#0f17a3ff' : '#fff',
          fontWeight: isActive('/profile') ? 'bold' : 'normal',
        }}
      >
        <User />
        <div>Perfil</div>
      </Link>

      {/* Cámara */}
      <Link
        to="/camara"
        style={{
          textAlign: 'center',
          color: isActive('/camara') ? '#0f17a3ff' : '#fff',
          fontWeight: isActive('/camara') ? 'bold' : 'normal',
        }}
      >
        <Camera />
        <div>Cámara</div>
      </Link>
    </motion.footer>
  );
};

export default Footer;
