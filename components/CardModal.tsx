import React from 'react';

interface CardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CardModal: React.FC<CardModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-[3px] transition-opacity duration-500 animate-[fade-in_0.5s_ease-out]"
        onClick={onClose}
      />
      
      {/* Card Container */}
      <div 
        className="relative bg-white/95 w-full max-w-2xl rounded-sm shadow-2xl p-8 md:p-16 text-center transform transition-all duration-500 animate-[zoom-in_0.4s_ease-out_forwards]"
        style={{
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
        }}
      >
        <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors z-10"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>

        <div className="font-serif-custom text-[#1a1a1a] relative z-0">
          <h2 className="text-3xl md:text-4xl mb-10 animate-fade-up delay-200">
            Dear Nanay and Tatay,
          </h2>
          
          <div className="space-y-8 text-lg md:text-xl leading-relaxed font-light text-gray-800">
            <p className="animate-fade-up delay-300">
              I truly am blessed to have you both as parents. I am grateful for your wisdom, your health, and your presence. I thank the Lord and the world that I am able to talk to you both every day, and I pray that you both continue to thrive and live happily.
            </p>
            
            <p className="animate-fade-up delay-500">
              As I grow older, I truly cherish the time we all have together. And I’m only 18! I can’t fathom how my brain will be able to contain all my gratuity and appreciation as I grow older.
            </p>
          </div>

          <div className="mt-12 animate-fade-up delay-700">
            <p className="text-3xl md:text-4xl mb-4">Merry Christmas!</p>
            <p className="text-2xl md:text-3xl italic text-gray-600">Phillip</p>
          </div>
        </div>
        
        {/* Decorative corner visual inside the card for extra polish */}
        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 opacity-50"></div>
      </div>
    </div>
  );
};