import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
  
  const baseStyle = "relative px-8 py-3 font-mono tracking-[0.2em] text-sm uppercase transition-all duration-300 border focus:outline-none group overflow-hidden";
  
  const variants = {
    primary: "bg-sultan-red text-sultan-paper border-sultan-red hover:text-white",
    outline: "bg-transparent text-sultan-paper border-sultan-paper hover:border-sultan-red hover:text-sultan-red"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {/* Background slide effect */}
      <span className="absolute inset-0 w-full h-full bg-black/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
      
      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};

export default Button;