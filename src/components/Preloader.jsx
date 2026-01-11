import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const words = ["INITIALIZING", "LOADING ASSETS", "DECRYPTING", "SULTANATE", "WARNING", "EXPLICIT", "DO NOT EXIT", "SYSTEM OVERRIDE"];

const Preloader = ({ setLoading }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev >= words.length - 1) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 800);
          return prev;
        }
        return prev + 1;
      });
    }, 200);
    return () => clearInterval(interval);
  }, [setLoading]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-void flex flex-col items-center justify-center overflow-hidden"
      exit={{ y: "-100%", transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      {/* Glitch Background Effect */}
      <div className="absolute inset-0 opacity-10 animate-pulse bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      <div className="relative z-10 text-center">
        <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.5, filter: "blur(10px)" }}
            transition={{ duration: 0.1 }}
            className="font-heading text-[12vw] leading-none text-blood mix-blend-difference"
        >
            {words[index]}
        </motion.div>
        
        <div className="mt-8 font-mono text-xs text-concrete tracking-[1em] animate-pulse">
            Y2026 // SEQUENCE START
        </div>
      </div>
      
      {/* Progress Bar at bottom */}
      <div className="absolute bottom-0 left-0 h-2 bg-blood w-full transition-all duration-[2000ms] ease-out" style={{ width: `${(index / words.length) * 100}%` }}></div>
    </motion.div>
  );
};

export default Preloader;