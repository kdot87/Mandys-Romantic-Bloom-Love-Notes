
import React, { useState, useEffect, useCallback } from 'react';
import { AppStage } from './types';
import RosePetals from './components/RosePetals';
import { generateLoveNote } from './services/geminiService';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.GREETING);
  const [loveNote, setLoveNote] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [isBlooming, setIsBlooming] = useState(false);

  const fetchNote = useCallback(async () => {
    setLoading(true);
    const note = await generateLoveNote();
    setLoveNote(note);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchNote();
  }, [fetchNote]);

  const handleBloom = () => {
    setIsBlooming(true);
    // Short delay for the "scale down" effect of the card before switching stage
    setTimeout(() => {
      setStage(AppStage.BLOOMING);
    }, 400);
  };

  return (
    <div 
      className="relative min-h-screen w-full flex flex-col items-center justify-center p-6 transition-all duration-1000 overflow-hidden cursor-pointer"
      onClick={stage === AppStage.GREETING ? handleBloom : undefined}
      style={{ 
        background: 'radial-gradient(circle, #fff0f3 0%, #ffccd5 100%)' 
      }}
    >
      {/* Bloom Particles */}
      {stage === AppStage.BLOOMING && <RosePetals burst={true} />}

      <main className="z-20 text-center max-w-xl w-full">
        {stage === AppStage.GREETING ? (
          <div 
            className={`transition-all duration-500 transform ${isBlooming ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
          >
            <div className="space-y-6">
              <span className="text-8xl md:text-9xl block animate-bounce drop-shadow-2xl select-none">
                🧸
              </span>
              
              <div className="bg-white/95 backdrop-blur-md p-10 rounded-[40px] border-[4px] border-rose-500 shadow-[0_25px_60px_rgba(255,77,109,0.35)] transition-transform hover:scale-105 active:scale-95">
                <h1 className="text-rose-600 text-5xl md:text-6xl font-romantic font-bold mb-2">
                  For Mandy,
                </h1>
                <p className="text-rose-400 text-xl font-medium tracking-wide">
                  The prettiest girl ever...
                </p>
                <p className="text-4xl md:text-5xl font-romantic text-rose-700 mt-6 font-bold">
                  I love you
                </p>
                <div className="mt-10 pt-4 border-t border-rose-100 text-rose-300 text-sm font-bold uppercase tracking-[0.25em] animate-pulse">
                  ❤ Tap to Start the Bloom ❤
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-12 animate-in zoom-in-50 fade-in duration-1000">
             <div className="text-7xl md:text-8xl select-none drop-shadow-xl animate-pulse">
              💖
            </div>
            
            <div className="space-y-8">
              <h1 className="text-6xl md:text-8xl font-romantic text-rose-900 font-bold drop-shadow-[0_4px_4px_white]">
                Hope you enjoy your day, Mandy!
              </h1>
              
              <div className="relative group mx-auto max-w-lg">
                <div className="absolute -inset-2 bg-gradient-to-r from-rose-400 via-pink-500 to-rose-400 rounded-[40px] blur-lg opacity-40 group-hover:opacity-70 transition duration-1000 animate-pulse"></div>
                <div className="relative bg-white/90 backdrop-blur-2xl p-12 rounded-[40px] border border-white shadow-2xl min-h-[220px] flex flex-col items-center justify-center">
                  {loading ? (
                    <div className="flex space-x-4">
                      <div className="w-5 h-5 bg-rose-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-5 h-5 bg-rose-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-5 h-5 bg-rose-500 rounded-full animate-bounce"></div>
                    </div>
                  ) : (
                    <>
                      <p className="text-3xl md:text-4xl italic text-gray-800 font-romantic leading-snug animate-in slide-in-from-bottom-8 duration-1000 px-2">
                        "{loveNote}"
                      </p>
                      <div className="mt-6 flex gap-2 text-rose-300">
                        <span>✨</span><span>✨</span><span>✨</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="pt-4 flex flex-col items-center gap-8">
                 <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    fetchNote();
                  }}
                  className="group relative bg-gradient-to-br from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold py-5 px-12 rounded-full shadow-[0_15px_30px_rgba(225,29,72,0.4)] transition-all transform hover:scale-110 active:scale-95 flex items-center gap-4 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <span className="text-2xl relative">💌</span>
                  <span className="text-xl relative">Another Reason I Love Mandy</span>
                </button>
                
                <div className="flex gap-8 text-5xl animate-bounce">
                  <span className="drop-shadow-md">🌸</span>
                  <span className="drop-shadow-md">🌹</span>
                  <span className="drop-shadow-md">🌷</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Background Layer (Lower Z-Index) */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
        <div className="absolute top-10 left-10 text-9xl rotate-12 blur-[2px]">🌸</div>
        <div className="absolute bottom-20 right-10 text-9xl -rotate-12 blur-[1px]">🌷</div>
        <div className="absolute top-1/2 right-20 text-7xl rotate-45 blur-[3px]">✨</div>
        <div className="absolute bottom-1/4 left-20 text-8xl -rotate-45 blur-[2px]">💖</div>
      </div>
    </div>
  );
};

export default App;
