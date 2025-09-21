// In frontend/src/components/AppBackground.js

import React from 'react';

const AppBackground = () => {
  return (
    // This div is fixed to the background and sits behind everything else (-z-10).
    // It now uses Tailwind classes to apply the background image.
    <div 
      className="fixed top-0 left-0 w-full h-full -z-10 bg-cover bg-center bg-no-repeat bg-black"
      style={{ backgroundImage: 'url(/background.png)' }}
    >
      {/* This is an optional overlay to darken the image, making text easier to read */}
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-40"></div>
    </div>
  );
};

export default AppBackground;