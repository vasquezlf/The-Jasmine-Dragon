import React, { useState } from 'react';
import { LotusIcon } from './LotusIcon';

export const Hero: React.FC = () => {
  // Using a more reliable static image source. 
  // If this fails, we fall back to a "Graphic Mode" with an SVG.
  const [imgSrc, setImgSrc] = useState("https://static.wikia.nocookie.net/avatar/images/c/c1/Iroh_smiling.png");
  const [hasError, setHasError] = useState(false);

  const handleImgError = () => {
    setHasError(true);
  };

  return (
    <div className="w-full bg-gradient-to-b from-jasmine-100/80 to-cream border-b border-jasmine-200/50">
      <div className="relative overflow-hidden p-8 md:p-10">
        
        {/* Decorative Background Blurs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-jasmine-200/40 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-fire-200/20 rounded-full blur-2xl transform -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 max-w-3xl mx-auto">
          
          {/* Avatar Image / Graphic Container */}
          <div className="relative shrink-0 group">
             {/* Spinning decorative ring on hover */}
             <div className="absolute inset-0 rounded-full border-2 border-dashed border-jasmine-400 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-[spin_10s_linear_infinite]"></div>
             
             <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-xl overflow-hidden bg-jasmine-100 relative z-10 flex items-center justify-center">
                {!hasError ? (
                  <img 
                    src={imgSrc}
                    alt="Uncle Iroh" 
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                    onError={handleImgError}
                  />
                ) : (
                  // Fallback Graphic: Stylized Teapot
                  <div className="bg-jasmine-200 w-full h-full flex items-center justify-center text-jasmine-700">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-20 h-20">
                      <path d="M12.75 4.75a.75.75 0 00-1.5 0v.8c-2.36.176-4.322 1.83-4.88 4.075-.02.08-.035.16-.048.24h-.058a5.25 5.25 0 00-4.14 8.648.75.75 0 001.12-.996 3.75 3.75 0 013.02-6.152h.502c.703 3.65 3.913 6.385 7.734 6.385a8.97 8.97 0 002.5-.353V18.5a.75.75 0 001.5 0v-1.398A9.015 9.015 0 0021 11.25v-.57a2.25 2.25 0 00-2.25-2.25h-5.918c-.024-.083-.053-.164-.082-.245A5.234 5.234 0 0012.75 5.55v-.8zM18.75 9.93H14.5c.345.542.597 1.137.742 1.77h3.508a.75.75 0 01.75.75v.57a7.51 7.51 0 01-1.334 4.28 8.955 8.955 0 001.334-3.116V9.93z" opacity="0.4"/>
                      <path fillRule="evenodd" d="M11.517 5.098a3.75 3.75 0 013.066 3.066H9.417a3.75 3.75 0 012.1-3.066zM7.28 9.93c.123.636.326 1.238.597 1.792l-1.028.514a.75.75 0 00.67 1.342l1.029-.514a7.485 7.485 0 002.955 3.197c-3.146-.226-5.696-2.616-6.16-5.83-.02-.136-.032-.273-.038-.411.08-.033.163-.062.248-.086A9.03 9.03 0 017.28 9.93z" clipRule="evenodd" />
                      <path d="M12 2.25a.75.75 0 01.75.75v.858a5.24 5.24 0 01-.137.915 5.241 5.241 0 01-1.226 0 5.24 5.24 0 01-.137-.915V3a.75.75 0 01.75-.75z" />
                    </svg>
                  </div>
                )}
             </div>
             
             {/* Badge */}
             <div className="absolute bottom-1 right-1 bg-fire-500 text-white p-2.5 rounded-full shadow-lg border-2 border-white z-20">
                <LotusIcon className="w-5 h-5" />
             </div>
          </div>

          {/* Text Content */}
          <div className="text-center md:text-left space-y-3 flex-1">
            <div>
                <h2 className="text-3xl md:text-5xl font-script font-bold text-jasmine-800 leading-tight">
                Uncle Iroh
                </h2>
                <div className="flex items-center justify-center md:justify-start gap-3 mt-1 text-xs md:text-sm text-jasmine-700/70 font-semibold uppercase tracking-widest">
                <span>The Dragon of the West</span>
                <span className="w-1 h-1 bg-fire-400 rounded-full"></span>
                <span>Grand Lotus</span>
                </div>
            </div>
            
            <div className="relative">
                <span className="absolute -top-4 -left-2 text-4xl text-jasmine-300 font-serif opacity-50">"</span>
                <p className="text-gray-600 font-sans text-base md:text-lg leading-relaxed relative z-10 px-2">
                It is important to draw wisdom from many different places. If you take it from only one place, it becomes rigid and stale.
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};