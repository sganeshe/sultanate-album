import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

import img1 from '../images/hero-meeting.jpg';
import img2 from '../images/tracklist.jpg';
import img3 from '../images/phone-cover.jpg';
import img4 from '../images/stamp-poster.jpg';

const evidence = [
  { id: 1, src: img1, label: "EVIDENCE A: THE CONSPIRACY", status: "DECLASSIFIED" },
  { id: 2, src: img2, label: "EVIDENCE B: TRACK RECORD", status: "UNSEALED" },
  { id: 3, src: img3, label: "EVIDENCE C: WIRETAP LOGS", status: "SECURE" },
  { id: 4, src: img4, label: "EVIDENCE D: GLOBAL OPS", status: "ACTIVE" },
];

const ArchivesModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-xl overflow-y-auto flex justify-center items-start pt-24 pb-20 px-4 md:px-12"
        >
          {/* Close Button */}
          <button 
            onClick={onClose} 
            className="fixed top-6 right-6 text-white hover:text-blood transition-colors z-[100000] border border-white/20 p-2 rounded-full bg-black/50 hover:bg-white/10"
          >
            <X size={32} />
          </button>

          <div className="w-full max-w-7xl relative z-10">
            {/* Header */}
            <div className="text-center mb-12 border-b border-white/20 pb-8">
                <h2 className="font-heading text-6xl md:text-8xl text-white mb-2">ARCHIVES</h2>
                <div className="flex justify-center gap-4 font-mono text-concrete text-xs tracking-widest">
                    <span>/// RESTRICTED ACCESS</span>
                    <span>/// LEVEL 5 CLEARANCE</span>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {evidence.map((item, index) => (
                  <motion.div 
                    key={item.id}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative bg-[#0a0a0a] border border-white/10 hover:border-blood transition-colors duration-500"
                  >
                    {/* Image Container */}
                    <div className="aspect-video overflow-hidden relative">
                        <img 
                            src={item.src} 
                            className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                            alt="Evidence" 
                        />
                        <div className="absolute inset-0 bg-blood/20 opacity-0 group-hover:opacity-100 mix-blend-overlay transition-opacity"></div>
                    </div>
                    
                    {/* Caption */}
                    <div className="p-4 flex justify-between items-center font-mono text-[10px] text-concrete border-t border-white/10">
                        <span className="group-hover:text-white transition-colors">{item.label}</span>
                        <span className="text-blood border border-blood px-2 py-0.5">{item.status}</span>
                    </div>
                  </motion.div>
                ))}
            </div>
            
            {/* Footer Note */}
            <div className="text-center mt-12 font-mono text-xs text-concrete opacity-50">
                END OF ARCHIVE /// SCROLL TO EXIT
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ArchivesModal;