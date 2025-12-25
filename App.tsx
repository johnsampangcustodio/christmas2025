import React, { useState } from 'react';
import { Snowfall } from './components/Snowfall';
import { BackgroundCity } from './components/BackgroundCity';
import { CardModal } from './components/CardModal';

const App: React.FC = () => {
  const [isCardOpen, setIsCardOpen] = useState(false);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#8E9EED] via-[#B5C2F6] to-[#DDE4FC]">
      {/* Animated Background Elements */}
      <Snowfall />
      
      {/* 3D Blocks Landscape */}
      <BackgroundCity />

      {/* Main UI Layer */}
      <div className="absolute inset-0 z-10 flex flex-col items-center pt-[15vh] pointer-events-none">
        {/* Title - fades out when card is open to clean up view, or stays. Image implies it might be behind. 
            Let's keep it visible but maybe slightly dimmed if desired. 
            In the second image, the title is covered by the card opacity/overlay.
        */}
        <h1 className={`text-[#333333] text-xl md:text-3xl font-medium tracking-wide mb-8 transition-opacity duration-500 ${isCardOpen ? 'opacity-0' : 'opacity-100'}`}>
          Merry Christmas, Nanay &amp; Tatay.
        </h1>

        <button
          onClick={() => setIsCardOpen(true)}
          className={`pointer-events-auto bg-[#2C2C35] text-white text-xs md:text-sm tracking-[0.15em] py-3 px-6 rounded shadow-lg hover:bg-black transition-all duration-300 transform hover:scale-105 ${isCardOpen ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'}`}
        >
          VIEW CARD
        </button>
      </div>

      {/* Card Modal Overlay */}
      <CardModal isOpen={isCardOpen} onClose={() => setIsCardOpen(false)} />
    </div>
  );
};

export default App;