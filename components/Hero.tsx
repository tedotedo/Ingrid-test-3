import React from 'react';

interface HeroProps {
  // Props can be expanded if needed
}

export const Hero: React.FC<HeroProps> = () => {
  return (
    <div className="relative w-full h-[85vh] md:h-[90vh] overflow-hidden flex items-center justify-center bg-neutral-900">
      {/* Background Image - Art Studio / Gallery Vibe */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90 transition-transform duration-[20s] hover:scale-105 ease-linear"
        style={{
          // Using a high-quality sculpture studio image
          backgroundImage: `url('https://images.unsplash.com/photo-1545989253-02cc26577f88?q=80&w=2070&auto=format&fit=crop')` 
        }}
      />
      
      {/* Overlay to ensure text readability if needed, though the white box handles most */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Center Content Wrapper */}
      <div className="relative z-10 flex flex-col items-center justify-center p-4">
        {/* Central Modal Box */}
        <div className="bg-white p-8 md:p-12 lg:p-16 shadow-2xl max-w-lg w-[85vw] md:w-auto aspect-[4/3] md:aspect-square flex items-center justify-center mb-8">
            <div className="text-center">
                {/* The Red Brush Text */}
                <h2 className="font-brush text-4xl md:text-6xl lg:text-7xl text-[#b91c1c] leading-tight transform -rotate-2">
                    Ingrid <br/>
                    Aszkenasy
                </h2>
            </div>
        </div>

        {/* Name underneath the modal */}
        <h1 className="font-display font-bold text-2xl md:text-3xl text-black uppercase tracking-[0.2em] drop-shadow-md text-center bg-white/30 backdrop-blur-[2px] px-6 py-2 rounded-sm">
            Ingrid Aszkenasy
        </h1>
      </div>
    </div>
  );
};