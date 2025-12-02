import { useEffect, useState } from "react";
import { Camera } from "lucide-react";
import "./Loading.css";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onLoadingComplete, 500);
    }, 3000); // enough for writing animation

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center 
      bg-gradient-to-br from-yellow-200 via-pink-200 to-orange-200 
      transition-opacity duration-500 overflow-hidden ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Floating particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <span
          key={i}
          className="absolute w-2 h-2 rounded-full bg-pink-400/70 animate-float"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        />
      ))}

      <div className="text-center relative z-10 space-y-6">
        <div className="animate-pulse-scale">
          <Camera className="w-20 h-20 text-black-400 mx-auto drop-shadow-[0_0_15px_rgba(255,215,0,0.6)]" />
        </div>

        {/* Handwriting animation */}
        <svg width="480" height="120" viewBox="0 0 480 120" className="mx-auto">
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="50%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>

          <text
            x="50%"
            y="50%"
            dominantBaseline="middle"
            textAnchor="middle"
            fontFamily="Great Vibes"
            fontSize="72"
            fill="transparent"
            stroke="url(#grad)"
            strokeWidth="1.8"
            strokeDasharray="500"
            strokeDashoffset="500"
            className="stroke-text"
          >
            Vishesham
          </text>
        </svg>

        <p className="text-lg md:text-xl font-bold tracking-wider animate-fadeUp delay-500 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 bg-clip-text text-transparent animate-gradientFlow">
          crafting your celebrations
        </p>
      </div>

      {/* moving gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-yellow-100/10 to-pink-200/10 animate-gradientMove"></div>
    </div>
  );
};

export default LoadingScreen;
