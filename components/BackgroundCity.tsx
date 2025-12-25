import React from 'react';

// Noise texture data URI for the frosted look
const noiseTexture = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.15'/%3E%3C/svg%3E")`;

const Block3D: React.FC<{
  width: string;
  height: string;
  left?: string;
  right?: string;
  bottom?: string;
  zIndex?: number;
  customGradient?: string; 
  opacity?: number;
}> = ({ 
  width, 
  height, 
  left, 
  right, 
  bottom = '0', 
  zIndex = 0,
  customGradient,
  opacity = 1
}) => {
  
  // Color Palette extraction from reference:
  // Top: #FFFFFF (Pure Snow)
  // Side (Shadow): #9CACD8 (Periwinkle Blue Shadow)
  // Front: Gradient from #FFFFFF to #D8DEEF (White to Soft Blue)

  return (
    <div
      className="absolute"
      style={{
        width,
        height,
        left,
        right,
        bottom,
        zIndex,
        opacity,
        // Apply perspective filtering for sharper edges
        transformStyle: 'preserve-3d', 
      }}
    >
      {/* Front Face */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{ 
          background: customGradient || 'linear-gradient(180deg, #FFFFFF 0%, #D8DEEF 100%)',
          backgroundImage: `${customGradient || 'linear-gradient(180deg, #FFFFFF 0%, #D8DEEF 100%)'}, ${noiseTexture}`,
        }}
      />
      
      {/* Top Face (Snow Cap) */}
      <div 
        className="absolute top-0 left-0 w-full origin-bottom-left"
        style={{
          height: 'min(5vw, 40px)', // Slightly thicker perspective
          transform: 'translateY(-100%) skewX(-45deg)',
          backgroundColor: '#FFFFFF',
          backgroundImage: noiseTexture,
          // Add a subtle inner light to make it pop
          boxShadow: 'inset 0 0 15px rgba(255,255,255,1)' 
        }}
      />
      
      {/* Side Face (Shadow) */}
      <div 
        className="absolute top-0 right-0 h-full origin-top-left"
        style={{
          width: 'min(5vw, 40px)',
          transform: 'translateX(100%) skewY(-45deg)',
          background: 'linear-gradient(180deg, #BCC9E8 0%, #9CACD8 100%)',
          backgroundImage: `linear-gradient(180deg, #BCC9E8 0%, #9CACD8 100%), ${noiseTexture}`,
        }}
      />
    </div>
  );
};

export const BackgroundCity: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* 
        PRECISE LAYOUT MATCHING REFERENCE IMAGE
        The reference is a voxel-style landscape.
      */}

      {/* --- BACKGROUND ROW --- */}
      
      {/* 1. Left Background Block (Behind the mid-left steps) */}
      <Block3D width="20%" height="45%" left="5%" bottom="0" zIndex={1} />

      {/* 2. The Tall Center Tower (Dominant Feature) */}
      <Block3D width="24%" height="65%" left="28%" bottom="0" zIndex={2} />

      {/* 3. The Right Background Mass */}
      <Block3D width="28%" height="58%" right="15%" bottom="0" zIndex={1} />
      
      {/* 4. Far Right Background Edge */}
      <Block3D width="15%" height="48%" right="-5%" bottom="0" zIndex={0} />


      {/* --- MID ROW --- */}

      {/* 5. Left Mid Stepped Block */}
      <Block3D width="18%" height="32%" left="12%" bottom="0" zIndex={3} />

      {/* 6. Center-Right Bridge/Block (Connecting Center Tower to Right Mass) */}
      <Block3D width="22%" height="42%" left="50%" bottom="0" zIndex={3} />


      {/* --- FOREGROUND ROW (Closest to camera) --- */}

      {/* 7. Bottom Left Corner Block */}
      <Block3D width="22%" height="22%" left="-2%" bottom="0" zIndex={5} customGradient="linear-gradient(180deg, #FFFFFF 0%, #E6EEFA 100%)" />

      {/* 8. The Center-Left Low Platform (In front of Tower) */}
      <Block3D width="35%" height="28%" left="18%" bottom="0" zIndex={4} customGradient="linear-gradient(180deg, #FFFFFF 0%, #E6EEFA 100%)" />

      {/* 9. Bottom Right Corner Block (Large foreground element) */}
      <Block3D width="25%" height="20%" right="-2%" bottom="0" zIndex={5} customGradient="linear-gradient(180deg, #FFFFFF 0%, #E6EEFA 100%)" />
      
      {/* 10. Small detail block right side foreground */}
      <Block3D width="15%" height="15%" right="20%" bottom="0" zIndex={6} customGradient="linear-gradient(180deg, #FFFFFF 0%, #EFF4FF 100%)" />

    </div>
  );
};