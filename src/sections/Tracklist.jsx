import React from 'react';
import { motion } from 'framer-motion';
import trackImg from '../images/tracklist.jpg';
import phoneImg from '../images/phone-cover.jpg';
import Marquee from '../components/Marquee';

const tracks = [
  "FIRST DAY OUT", "TERRIBLE WISHLISTS", "SHARARA", "RASIYA", 
  "DUKH DARD PEEDA", "SOCH LO", "WHO'S THAT", "VAHIVAT",
  "ICHAK DANA BICHAK DANA", "CHANDELIERS", "TATA INDICA"
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } }
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 50, damping: 10 } }
};

const Tracklist = () => {
  return (
    <section id="tracks" className="min-h-screen bg-void pt-24 pb-0 relative overflow-hidden flex flex-col border-b-4 border-white">
      
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-grow z-20 mb-12">
        
        {/* LEFT */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="font-body text-white order-2 lg:order-1"
        >
          <div className="flex items-end gap-6 mb-12 border-b-4 border-blood pb-4">
              <h2 className="text-6xl md:text-7xl font-heading text-white leading-none">INDEX</h2>
              <span className="font-mono text-concrete tracking-widest mb-2">VOL. 1</span>
          </div>

          <div className="space-y-2">
            {tracks.map((track, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="group relative border-b border-white/20 py-4 flex justify-between items-center hover:bg-white hover:text-black hover:pl-6 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-6 relative z-10">
                   <span className="font-bold text-blood group-hover:text-black font-mono text-sm w-8">{i < 9 ? `0${i+1}` : i+1}</span>
                   <span className="text-2xl md:text-3xl uppercase font-heading tracking-wide leading-none pt-1">{track}</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pr-4">PLAY SIGNAL ///</span>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="mt-12">
            <a href="https://open.spotify.com/album/1ZrhW6jjnjM6Sg3SDq4U5Q" target="_blank" rel="noopener noreferrer" className="inline-block w-full md:w-auto">
              <button className="w-full md:w-auto bg-[#1DB954] text-black px-8 py-4 font-heading text-3xl uppercase border-4 border-white hover:bg-white hover:border-[#1DB954] hover:text-black transition-all shadow-[8px_8px_0px_white] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                 STREAM ON SPOTIFY
              </button>
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <div className="relative order-1 lg:order-2 h-[500px] lg:h-[700px] flex items-center justify-center">
           {/* Phone */}
           <img src={phoneImg} className="absolute w-3/4 max-w-md grayscale contrast-150 rotate-[-10deg] border-4 border-white z-0 shadow-[20px_20px_0px_#111] pointer-events-none" alt="Phone" />
           
           {/* Tracklist Image */}
           <motion.img 
             initial={{ rotate: 5, scale: 0.9 }}
             whileInView={{ rotate: 5, scale: 1 }}
             whileHover={{ rotate: 0, scale: 1.05 }}
             transition={{ duration: 0.5 }}
             src={trackImg} 
             className="absolute w-3/4 max-w-md border-4 border-blood z-10 shadow-2xl grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
             alt="Tracklist" 
           />
        </div>

      </div>
      
      {/* Footer Marquee */}
      <div className="w-full mt-auto">
        <Marquee text="STREAMING EVERYWHERE // LISTEN NOW //" className="bg-black text-white border-t-4 border-white border-b-0 py-4 font-heading text-4xl" />
      </div>
    </section>
  );
};

export default Tracklist;