import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Lock } from 'lucide-react';
import HyperText from './HyperText'; 

const navLinks = [
  { name: 'Tracks', href: '#tracks' },
  { name: 'Tour', href: '#tour' },
  { name: 'Merch', href: '#merch' },
];

const Navbar = ({ onOpenSecret }) => { 
  const [isOpen, setIsOpen] = useState(false);

  // --- SMOOTH SCROLL HANDLER ---
  const handleScroll = (e, href) => {
    e.preventDefault();
    
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start' 
      });

      setIsOpen(false);
    }
  };

  const menuVariants = {
    closed: { opacity: 0, y: "-100%" },
    open: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[999] mix-blend-difference text-white px-6 py-6 flex justify-between items-center">
        
        {/* LOGO */}
        <a 
          href="#" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="text-3xl font-heading tracking-wider z-50 relative group cursor-pointer"
        >
          SULTANATE
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              // Attach the Smooth Scroll Handler
              onClick={(e) => handleScroll(e, link.href)}
              className="font-mono text-xs uppercase tracking-[0.2em] hover:text-blood transition-colors"
            >
              <HyperText text={link.name} />
            </a>
          ))}
          
          {/* SECRET LOCK BUTTON */}
          <button 
            onClick={onOpenSecret}
            className="border border-white/30 p-2 rounded-full hover:bg-white hover:text-black hover:border-white transition-all group"
            title="Restricted Access"
          >
            <Lock size={14} className="group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* MOBILE CONTROLS */}
        <div className="md:hidden z-50 flex items-center gap-4">
           <button 
             onClick={onOpenSecret} 
             className="border border-white/30 p-2 rounded-full hover:bg-white hover:text-black transition-colors"
           >
              <Lock size={14} />
           </button>

          <button onClick={() => setIsOpen(!isOpen)} className="hover:text-blood transition-colors">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-[990] bg-black flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
               <a 
                 key={link.name} 
                 href={link.href} 
                 onClick={(e) => handleScroll(e, link.href)} 
                 className="font-heading text-5xl hover:text-blood transition-colors"
               >
                 {link.name}
               </a>
            ))}
            
            <div className="absolute bottom-12 font-mono text-[10px] text-concrete tracking-widest">
              /// SYSTEM NAVIGATION ///
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;