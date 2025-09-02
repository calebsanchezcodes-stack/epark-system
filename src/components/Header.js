import React from 'react';
import { motion } from 'framer-motion';
import { Car } from 'lucide-react';

const Header = () => {
  return (
    <motion.header
      className="bg-white/90 backdrop-blur-md border border-gray-300 rounded-3xl p-6 mb-8 shadow-md flex items-center justify-between"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex items-center gap-4">
        <motion.div
          className="p-3 rounded-2xl bg-gradient-to-br from-[#0f17a3] to-[#3b82f6]"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Car className="w-8 h-8 text-white" />
        </motion.div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            E-Park System
          </h1>
          <p className="text-gray-600 font-medium italic">
            Tu espacio, a un toque
          </p>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
