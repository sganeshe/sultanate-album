import React from 'react';
import posterImg from '../images/stamp-poster.jpg';
import Redacted from '../components/Redacted';

const Tour = () => {
  return (
    <section id="tour" className="py-32 bg-[#0a0a0a] relative overflow-hidden border-t-8 border-white">
      
      <div className="container mx-auto px-6 flex flex-col items-center">
        {/* Background Text */}
        <h2 className="text-[20vw] font-heading text-transparent stroke-white leading-none opacity-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none whitespace-nowrap" style={{ WebkitTextStroke: '2px #333' }}>
          INDIA TOUR
        </h2>
        
        <div className="relative z-10 group interactive">
            {/* The Stamp Poster */}
            <div className="relative bg-white p-4 rotate-2 group-hover:rotate-0 transition-transform duration-500 shadow-[20px_20px_0px_#d80000] border-4 border-black">
                <img src={posterImg} className="max-w-md w-full grayscale contrast-150 group-hover:grayscale-0 transition-all duration-700 border-2 border-black" alt="Tour Poster" />
                
                {/* Button Overlay */}
                <div className="absolute bottom-[-30px] left-1/2 -translate-x-1/2">
                    <button className="bg-black text-white font-heading text-4xl px-8 py-2 border-4 border-white hover:bg-blood transition-colors whitespace-nowrap">
                        GET TICKETS
                    </button>
                </div>
            </div>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 font-body text-sm text-white w-full max-w-4xl text-center border-t border-white/20 pt-8">
           <div className="border border-white p-4 hover:bg-white hover:text-black transition-colors">AMDAVAD<br/><span className="text-blood">SOLD OUT</span></div>
           <div className="border border-white p-4 hover:bg-white hover:text-black transition-colors"><Redacted>UDAIPUR</Redacted><br/><span className="text-blood">FEW LEFT</span></div>
           <div className="border border-white p-4 hover:bg-white hover:text-black transition-colors"><Redacted>SURAT</Redacted><br/><span className="text-concrete">JAN 25</span></div>  
           <div className="border border-white p-4 hover:bg-white hover:text-black transition-colors"><Redacted>BARODA</Redacted><br/><span className="text-concrete">JAN 31</span></div>
        </div>
      </div>
    </section>
  );
};

export default Tour;