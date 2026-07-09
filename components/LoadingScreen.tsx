import React from 'react';
import { motion } from 'framer-motion';
import Loader from './ui/3d-box-loader-animation';

export const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a] overflow-hidden">
      {/* Sleek radial gradient background for premium aesthetics */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(124, 58, 237, 0.15) 0%, transparent 65%)'
        }}
      />
      {/* Absolute Minimalism: Pure 3D Animation Only */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative h-[320px] flex items-center justify-center"
      >
        <Loader backgroundColor="#0a0a0a" />
      </motion.div>
    </div>
  );
};