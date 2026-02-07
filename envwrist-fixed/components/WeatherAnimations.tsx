
import React from 'react';

export const SunAnimation: React.FC = () => (
  <div className="relative w-48 h-48 flex items-center justify-center">
    <div className="absolute w-32 h-32 bg-yellow-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
    <svg viewBox="0 0 100 100" className="w-32 h-32 text-yellow-500 animate-[spin_10s_linear_infinite]">
      <circle cx="50" cy="50" r="20" fill="currentColor" />
      {[...Array(12)].map((_, i) => (
        <rect
          key={i}
          x="48" y="5"
          width="4" height="15"
          fill="currentColor"
          transform={`rotate(${i * 30} 50 50)`}
          rx="2"
        />
      ))}
    </svg>
  </div>
);

export const CloudAnimation: React.FC = () => (
  <div className="relative w-48 h-48 flex items-center justify-center">
    <svg viewBox="0 0 100 100" className="w-32 h-32 text-gray-300 animate-float">
      <path d="M25 60 a15 15 0 1 1 5 -30 a20 20 0 1 1 30 0 a15 15 0 1 1 15 30 z" fill="currentColor" />
    </svg>
    <svg viewBox="0 0 100 100" className="absolute w-24 h-24 text-gray-400 opacity-60 translate-x-10 translate-y-4 animate-[float_4s_ease-in-out_infinite]">
      <path d="M25 60 a15 15 0 1 1 5 -30 a20 20 0 1 1 30 0 a15 15 0 1 1 15 30 z" fill="currentColor" />
    </svg>
  </div>
);

export const RainAnimation: React.FC = () => (
  <div className="relative w-48 h-48 flex items-center justify-center">
     <svg viewBox="0 0 100 100" className="w-32 h-32 text-blue-400">
        <path d="M25 50 a12 12 0 1 1 4 -24 a16 16 0 1 1 24 0 a12 12 0 1 1 12 24 z" fill="currentColor" opacity="0.8" />
        {[...Array(5)].map((_, i) => (
          <rect
            key={i}
            x={30 + i * 10}
            y="60"
            width="2"
            height="8"
            fill="#60a5fa"
            className={`animate-[bounce_1.5s_infinite]`}
            style={{ animationDelay: `${i * 0.2}s` }}
            rx="1"
          />
        ))}
     </svg>
  </div>
);

export const ThunderAnimation: React.FC = () => (
  <div className="relative w-48 h-48 flex items-center justify-center">
     <svg viewBox="0 0 100 100" className="w-32 h-32 text-indigo-400">
        <path d="M25 50 a12 12 0 1 1 4 -24 a16 16 0 1 1 24 0 a12 12 0 1 1 12 24 z" fill="#4b5563" />
        <path
          d="M50 50 L40 70 L50 70 L45 90"
          fill="none"
          stroke="#facc15"
          strokeWidth="3"
          strokeLinecap="round"
          className="animate-pulse"
        />
     </svg>
  </div>
);

export const FogAnimation: React.FC = () => (
  <div className="relative w-48 h-48 flex items-center justify-center">
    <div className="space-y-4 w-32">
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className="h-2 bg-gray-400 rounded-full opacity-30 animate-[float_3s_ease-in-out_infinite]"
          style={{ animationDelay: `${i * 0.5}s`, width: `${80 + i * 10}%` }}
        ></div>
      ))}
    </div>
  </div>
);
