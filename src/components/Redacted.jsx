import React from 'react';

const Redacted = ({ children }) => {
  return (
    <span className="relative group inline-block cursor-help align-middle mx-1">
      {/* The Text */}
      <span className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono text-blood font-bold">
        {children}
      </span>
      
      {/* The Black Bar */}
      <span className="absolute inset-0 bg-black group-hover:bg-transparent border-b-2 border-black group-hover:border-blood transition-all duration-300"></span>
      
      {/* Dummy text */}
      <span className="absolute inset-0 text-transparent select-none group-hover:hidden">
        ████
      </span>
    </span>
  );
};

export default Redacted;