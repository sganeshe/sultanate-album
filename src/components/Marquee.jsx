import React from 'react';

const Marquee = ({ text }) => {
  const SingleBlock = () => (
    <div className="flex items-center flex-shrink-0">
      {Array(50).fill(null).map((_, i) => (
        <React.Fragment key={i}>
          <span className="mx-8 font-heading text-7xl uppercase tracking-widest text-black">
            {text}
          </span>
          <span 
            className="mx-8 font-heading text-7xl uppercase tracking-widest text-transparent stroke-black" 
            style={{ WebkitTextStroke: '2px currentColor' }}
          >
            {text}
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="w-full overflow-hidden border-y-4 border-black bg-white py-4 select-none">
      {/* 2. The Animated Track */}
      <div className="flex w-fit animate-marquee-smooth">
        <SingleBlock />
        <SingleBlock />
      </div>
    </div>
  );
};

export default Marquee;