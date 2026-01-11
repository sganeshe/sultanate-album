import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import SecretTerminal from './components/SecretTerminal'; // Import the new component

import Hero from './sections/Hero';
import Tracklist from './sections/Tracklist';
import Tour from './sections/Tour';
import Merch from './sections/Merch';
import Contact from './sections/Contact';
import Newsletter from './sections/Newsletter';

function App() {
  const [loading, setLoading] = useState(true);
  const [hacked, setHacked] = useState(false); 
  const [showTerminal, setShowTerminal] = useState(false); // State for modal

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`bg-void min-h-screen selection:bg-blood selection:text-white overflow-hidden transition-all duration-1000 ease-in-out ${hacked ? 'invert hue-rotate-180' : ''}`}>
      
      <CustomCursor />

      {/* The Secret Terminal Popup */}
      <SecretTerminal 
        isOpen={showTerminal} 
        onClose={() => setShowTerminal(false)}s
      />

      <AnimatePresence mode="wait">
        {loading && <Preloader setLoading={setLoading} />}
      </AnimatePresence>

      {!loading && (
        <>
           <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.05]"
                style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}>
           </div>

           {/* Pass function to open terminal */}
           <Navbar onOpenSecret={() => setShowTerminal(true)} />
           
           <main>
             <Hero />
             <Tracklist />
             <Tour />
             <Merch />
             <Contact />
             <Newsletter />
           </main>
           
           <footer className="bg-black text-white py-8 text-center font-body text-[10px] border-t-4 border-white flex flex-col gap-2">
             <p className="uppercase tracking-[0.5em] text-concrete">© 2026 SULTANATE // ALL RIGHTS RESERVED</p>
             <p className="text-[8px] text-[#333]">RASIYA IS THE KEY</p>
           </footer>
        </>
      )}
    </div>
  );
}

export default App;