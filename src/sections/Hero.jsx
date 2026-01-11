import React, { useState } from 'react';
import { motion } from 'framer-motion';
import heroImg from '../images/hero-meeting.jpg'; 
import Marquee from '../components/Marquee';
import ArchivesModal from '../components/ArchivesModal';
import Redacted from '../components/Redacted';

const Hero = () => {
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);

  return (
    <section className="relative min-h-screen w-full bg-void flex flex-col pt-20 overflow-hidden">
      
      <div className="relative flex-grow flex items-center justify-center p-4 md:p-12">
        
        {/* THE IMAGE CONTAINER */}
        <div className="relative w-full max-w-6xl aspect-[16/9] md:aspect-[21/9] z-10 group">
            
            {/* THE IMAGE */}
            <img 
                src={heroImg} 
                className="w-full h-full object-cover border-2 border-white/20 pointer-events-none transition-all duration-700 ease-in-out grayscale contrast-125 brightness-90 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100" 
                alt="The Council" 
            />

            {/* --- STICKERS --- */}

            {/* 1. Evidence Tag */}
            <div 
                className="absolute -top-6 left-0 bg-white text-black px-4 py-1 font-mono text-[10px] tracking-widest uppercase transform -skew-x-12 shadow-xl z-50 pointer-events-none"
            >
                Evidence #001: <Redacted>The Meeting</Redacted>
            </div>

            {/* 2. Parental Advisory */}
            <div 
                className="absolute bottom-4 right-4 bg-white/90 border-2 border-black p-1 z-50 shadow-lg pointer-events-none"
            >
                 <div className="border border-black px-2 py-1 text-center">
                    <p className="text-[8px] font-bold leading-none tracking-tighter">PARENTAL</p>
                    <p className="text-xl font-heading leading-none tracking-widest text-black">ADVISORY</p>
                    <p className="text-[8px] font-bold leading-none tracking-tighter">EXPLICIT CONTENT</p>
                 </div>
            </div>
        </div>

        {/* TYPOGRAPHY (Overlay) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 mix-blend-difference">
            <h1 className="text-[14vw] font-heading leading-none text-white tracking-tighter text-center select-none mt-4">
                SULTANATE
            </h1>
        </div>
        
        <div className="absolute top-1/3 left-4 md:left-12 z-30 mix-blend-difference hidden md:block pointer-events-none">
             <motion.h2 
                initial={{ x: 0, opacity: 0 }}
                animate={{ x: 50, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-4xl md:text-6xl font-heading text-white leading-[0.8] text-left"
             >
                DUKH<br/>DARD<br/>PEEDA
             </motion.h2>
        </div>

        <div className="absolute top-1/3 right-4 md:right-12 z-30 mix-blend-difference hidden md:block pointer-events-none">
             <motion.h2 
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-4xl md:text-6xl font-heading text-white leading-[0.8] text-right"
             >
                DUKH<br/>DARD<br/>PEEDA
             </motion.h2>
        </div>

        {/* BUTTON */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30">
            <button 
                onClick={() => setIsArchiveOpen(true)}
                className="bg-blood text-white px-10 py-3 font-heading text-2xl uppercase border-2 border-white hover:bg-white hover:text-black hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,0,0,0.4)]"
            >
                ENTER ARCHIVES
            </button>
        </div>
      </div>

      <div className="w-full border-t border-white/20 bg-black z-40">
         <div className="flex flex-col md:flex-row justify-between items-center px-6 py-2 text-[10px] font-mono text-concrete uppercase tracking-widest">
            <span>Lat: 28.6139° N // Lon: 77.2090° E</span>
            <span className="hidden md:inline">/// SYSTEM SECURE ///</span>
            <span>AUTH: SIYAAHI</span>
         </div>
         <Marquee text="WARNING: EXPLICIT CONTENT /// PARENTAL ADVISORY /// CLASSIFIED ///" className="border-t border-white/20 py-1 bg-black text-white" />
      </div>

      <ArchivesModal isOpen={isArchiveOpen} onClose={() => setIsArchiveOpen(false)} />
    </section>
  );
};

export default Hero;