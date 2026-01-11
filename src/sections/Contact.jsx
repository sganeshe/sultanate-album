import React from 'react';
import phoneImg from '../images/phone-cover.jpg';

const Contact = () => {
  return (
    <section id="contact" className="relative bg-black min-h-[60vh] flex items-center border-t-4 border-white overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
         <img src={phoneImg} className="w-full h-full object-cover opacity-40 grayscale" alt="Phone" />
         <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 md:grid-cols-2">
         <div className="text-white font-body">
            <h2 className="text-6xl font-heading mb-12 text-blood">CONTACT</h2>
            
            <div className="space-y-8">
                <div className="group cursor-pointer">
                    <p className="text-xs text-concrete tracking-widest mb-1 group-hover:text-blood transition-colors">MANAGEMENT & BOOKINGS</p>
                    <a href="mailto:mgmt@siyaahi.com" className="text-2xl md:text-4xl hover:underline decoration-blood underline-offset-8">
                        MGMT@SIYAAHI.COM
                    </a>
                </div>

                <div className="group cursor-pointer">
                    <p className="text-xs text-concrete tracking-widest mb-1 group-hover:text-blood transition-colors">PRESS INQUIRIES</p>
                    <a href="mailto:pr@siyaahi.com" className="text-2xl md:text-4xl hover:underline decoration-blood underline-offset-8">
                        PR@SIYAAHI.COM
                    </a>
                </div>
            </div>
         </div>
      </div>
    </section>
  );
};

export default Contact;