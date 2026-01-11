import React from 'react';
import merchImg from '../images/merch-tee.jpg'; // Using same image but changing context

const Merch = () => {
  return (
    <section id="merch" className="min-h-screen bg-[#0f0f0f] relative flex items-center justify-center py-24 border-t-4 border-white">
      
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-0 border-4 border-[#d4b483]">
        
        {/* LEFT */}
        <div className="relative bg-[#1a1a1a] p-12 flex items-center justify-center border-b-4 lg:border-b-0 lg:border-r-4 border-[#d4b483] group overflow-hidden">
             {/* Smoke Effect (CSS Gradient) */}
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-gray-800/20 to-transparent pointer-events-none"></div>
             
             <img 
                src={merchImg} 
                className="relative z-10 w-full max-w-md drop-shadow-2xl group-hover:scale-105 group-hover:rotate-2 transition-transform duration-500 ease-out" 
                alt="Merch Pack" 
             />
             
             {/* "Rolling Paper" Sticker overlay */}
             <div className="absolute top-6 right-6 bg-[#d4b483] text-black font-heading text-2xl px-4 py-2 rotate-12 shadow-lg">
                 KING SIZE SLIM
             </div>
        </div>

        {/* RIGHT */}
        <div className="bg-[#0f0f0f] text-[#d4b483] p-12 flex flex-col justify-center">
            <div className="font-mono text-xs tracking-[0.5em] mb-4 text-white">SMOKING KILLS / DRIP DOESN'T</div>
            
            <h2 className="font-heading text-6xl md:text-7xl mb-6 leading-none text-white">
                SULTANATE <br/>
                <span className="text-[#d4b483]">ROLLING PAPERS</span>
            </h2>
            
            <p className="font-body text-sm text-gray-400 mb-8 leading-relaxed">
                Premium unbleached hemp papers. Slow burn. 
                Includes filter tips and the limited edition "WHO'S THAT" tee combo pack. 
                Burn slow, rise high.
            </p>

            <div className="space-y-4">
                <div className="flex justify-between border-b border-[#d4b483]/30 pb-2">
                    <span>PAPER PACK</span>
                    <span className="text-white">₹499</span>
                </div>
                <div className="flex justify-between border-b border-[#d4b483]/30 pb-2">
                    <span>BUNDLE (TEE + PAPERS)</span>
                    <span className="text-white">₹2,499</span>
                </div>
            </div>

            <button className="mt-12 w-full bg-[#d4b483] text-black font-heading text-3xl py-4 hover:bg-white transition-colors border-2 border-transparent">
                ADD TO STASH
            </button>
        </div>
      </div>
    </section>
  );
};

export default Merch;