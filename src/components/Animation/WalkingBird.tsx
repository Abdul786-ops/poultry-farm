import { useState, useEffect } from "react";

const WalkingBird = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationPhase, setAnimationPhase] = useState<'walking' | 'scratching' | 'pecking' | 'laying'>('walking');

  useEffect(() => {
    const startAnimation = () => {
      setIsAnimating(true);
      setAnimationPhase('walking');
      
      // Walking phase (15 seconds)
      setTimeout(() => {
        setAnimationPhase('scratching');
      }, 15000);
      
      // Scratching phase (2 seconds)
      setTimeout(() => {
        setAnimationPhase('pecking');
      }, 17000);
      
      // Pecking phase (2 seconds)
      setTimeout(() => {
        setAnimationPhase('laying');
      }, 19000);
      
      // Laying phase (1 second)
      setTimeout(() => {
        setIsAnimating(false);
      }, 20000);
    };

    // Start immediately, then repeat every 10 minutes
    startAnimation();
    const interval = setInterval(startAnimation, 600000); // 10 minutes

    return () => clearInterval(interval);
  }, []);

  if (!isAnimating) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full h-32 pointer-events-none z-40 overflow-hidden">
      {/* Walking Bird */}
      <div 
        className={`absolute bottom-8 transition-all duration-1000 ${
          animationPhase === 'walking' ? 'animate-walk' : ''
        } ${
          animationPhase === 'scratching' ? 'animate-scratch' : ''
        } ${
          animationPhase === 'pecking' ? 'animate-peck' : ''
        }`}
        style={{
          left: animationPhase === 'walking' ? '-100px' : 'calc(100vw - 200px)'
        }}
      >
        {/* Bird SVG */}
        <div className="relative">
          <svg 
            width="80" 
            height="60" 
            viewBox="0 0 80 60" 
            className="drop-shadow-lg"
          >
            {/* Body */}
            <ellipse cx="40" cy="35" rx="25" ry="15" fill="#3B82F6" />
            
            {/* Head */}
            <circle cx="20" cy="25" r="12" fill="#3B82F6" />
            
            {/* Comb */}
            <path d="M15 15 Q18 10 20 15 Q22 10 25 15" fill="#EF4444" />
            
            {/* Beak */}
            <path d="M8 25 L15 27 L12 30 Z" fill="#F59E0B" />
            
            {/* Eye */}
            <circle cx="18" cy="22" r="3" fill="white" />
            <circle cx="19" cy="21" r="1.5" fill="black" />
            
            {/* Wing */}
            <path d="M25 30 Q45 25 50 35 Q45 40 25 38 Z" fill="#1E40AF" />
            
            {/* Tail */}
            <path d="M60 30 Q70 25 75 35 Q70 40 60 38 Z" fill="#1E40AF" />
            
            {/* Legs */}
            <line x1="30" y1="48" x2="30" y2="55" stroke="#F59E0B" strokeWidth="3" />
            <line x1="45" y1="48" x2="45" y2="55" stroke="#F59E0B" strokeWidth="3" />
            
            {/* Feet */}
            <path d="M25 55 L35 55 M27 55 L27 58 M30 55 L30 58 M33 55 L33 58" 
                  stroke="#F59E0B" strokeWidth="2" fill="none" />
            <path d="M40 55 L50 55 M42 55 L42 58 M45 55 L45 58 M48 55 L48 58" 
                  stroke="#F59E0B" strokeWidth="2" fill="none" />
          </svg>
          
          {/* Egg (appears during laying phase) */}
          {animationPhase === 'laying' && (
            <div className="absolute -bottom-2 left-8 animate-bounce">
              <div className="w-4 h-5 bg-white rounded-full opacity-80"></div>
            </div>
          )}
        </div>
      </div>
      
      {/* Ground line */}
      <div className="absolute bottom-0 w-full h-1 bg-muted"></div>
    </div>
  );
};

export default WalkingBird;