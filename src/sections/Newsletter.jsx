import React from 'react';

const Newsletter = () => {
  return (
    <section className="bg-[#f0f0f0] text-black py-24 border-t-4 border-black relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" 
           style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}>
      </div>

      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        
        {/* Header */}
        <div className="border-b-2 border-black pb-6 mb-8 flex justify-between items-end">
             <h2 className="font-heading text-5xl md:text-6xl leading-none">NON-DISCLOSURE<br/>AGREEMENT</h2>
             <span className="font-mono text-xs tracking-widest hidden md:block">REF: #NDA-2026-X</span>
        </div>

        {/* The Contract Copy */}
        <div className="font-mono text-sm md:text-base leading-relaxed mb-12 space-y-4">
            <p>
                <strong>SECTION 1.0:</strong> By signing below, the undersigned ("The User") agrees to receive encrypted transmissions, tour coordinates, and classified audio files from <strong>SULTANATE</strong> before public declassification.
            </p>
            <p>
                <strong>SECTION 2.0:</strong> The User acknowledges that all materials are strictly confidential. Unauthorized distribution will result in immediate termination of access.
            </p>
        </div>

        {/* The Signature Form */}
        <form className="relative mt-12 group">
            <label className="block font-mono text-xs tracking-widest mb-2 text-concrete">SIGNATURE (ENTER EMAIL)</label>
            
            <div className="relative flex items-center">
                <span className="font-heading text-4xl mr-4">X</span>

                <input 
                    type="email" 
                    placeholder="Sign here..." 
                    className="w-full bg-transparent border-b-2 border-black font-heading text-4xl py-2 focus:outline-none focus:border-blood transition-colors placeholder:text-gray-300 placeholder:font-heading"
                />
            </div>

            <button className="mt-8 bg-black text-white px-12 py-4 font-heading text-2xl uppercase border-2 border-transparent hover:bg-white hover:text-black hover:border-black transition-all shadow-[8px_8px_0px_#d80000] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
                EXECUTE CONTRACT
            </button>
        </form>

        {/* Official Stamp */}
        <div className="absolute -top-10 -right-10 md:right-0 opacity-20 pointer-events-none rotate-12">
            <div className="border-4 border-black p-4 rounded-full w-48 h-48 flex items-center justify-center">
                <span className="font-heading text-4xl text-black text-center leading-none">TOP<br/>SECRET<br/>CLEARANCE</span>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Newsletter;