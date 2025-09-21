import React from 'react';

const AppBackground = () => {
  return (
    
    <div 
      className="fixed top-0 left-0 w-full h-full -z-10 bg-cover bg-center bg-no-repeat bg-black"
      style={{ backgroundImage: 'url(/background.png)' }}
    >
      
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-40"></div>
    </div>
  );
};

export default AppBackground;