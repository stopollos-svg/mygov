
import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  theme?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ size = 'md', theme = 'light' }) => {
  const isDark = theme === 'dark';
  
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-24 h-24'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-5xl'
  };

  return (
    <div className="flex flex-col items-center gap-3 select-none">
      <div className={`${iconSizes[size]} relative flex items-center justify-center shrink-0`}>
        {/* Round Ugandan Theme Icon */}
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
          {/* Concentric Circles for National Colors */}
          <circle cx="50" cy="50" r="48" fill="#000000" />
          <circle cx="50" cy="50" r="38" fill="#FCD34D" />
          <circle cx="50" cy="50" r="28" fill="#EF4444" />
          
          {/* White Center for the Crane Silhouette */}
          <circle cx="50" cy="50" r="18" fill="white" />
          
          {/* Stylized Crane Silhouette */}
          <path 
            d="M50 40C52 40 54 42 54 44C54 46 52 48 50 48C48 48 46 46 46 44C46 42 48 40 50 40ZM50 50C54 50 58 54 58 60V65H42V60C42 54 46 50 50 50Z" 
            fill="#000000" 
          />
          <path d="M45 42L40 35M55 42L60 35M50 38V30" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <h1 className={`${textSizes[size]} font-black tracking-tighter italic ${isDark ? 'text-white' : 'text-slate-900'}`}>
        <span className="text-red-600 uppercase">aSK</span>GOV
      </h1>
    </div>
  );
};

export default Logo;
