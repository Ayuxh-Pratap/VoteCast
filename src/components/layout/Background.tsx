import React from 'react';

const Background = () => {
  return (
    <div className="fixed inset-0 -z-10">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/bg.jpg)',
        }}
      />
      
      {/* Glassmorphism Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[0.5px]" />
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] [background-size:16px_16px]" />
      
      {/* Gradient Overlays for Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/10" />
      
      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:120px_1px,1px_120px]" />
    </div>
  );
};

export { Background };
