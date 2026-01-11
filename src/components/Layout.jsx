import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import CustomCursor from './CustomCursor';
import grungeTexture from '../images/texture-overlay.jpg';

const Layout = ({ children }) => {
  return (
    <div className="relative min-h-screen flex flex-col">
      <CustomCursor />
      
      {/* 1. Static Noise */}
      <div className="fixed inset-0 bg-noise opacity-[0.05] pointer-events-none z-50"></div>
      
      {/* 2. Texture Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-40 opacity-20 mix-blend-overlay"
        style={{ 
            backgroundImage: `url(${grungeTexture})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
      ></div>

      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;