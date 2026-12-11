import React, {useState} from 'react';
import {SvgIllustrationType} from '../types';

interface MenuIllustrationProps {
  type: SvgIllustrationType;
  className?: string;
}

export const MenuIllustration: React.FC<MenuIllustrationProps> = ({type, className = ''}) => {
  if (type === 'lemon-tea') {
    return (
      <svg
        viewBox="0 0 160 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="160" height="120" fill="#EFF6FF" />
        <ellipse cx="80" cy="100" rx="34" ry="7" fill="#DBEAFE" />
        {/* Tall Iced Glass */}
        <path
          d="M57 28H103L97 95C96.6 98.4 93.7 101 90.3 101H69.7C66.3 101 63.4 98.4 63 95L57 28Z"
          fill="#FFFFFF"
          stroke="#2563EB"
          strokeWidth="2.5"
        />
        {/* Tea Liquid */}
        <path
          d="M60 44H100L95 93C94.7 95.8 92.4 98 89.6 98H70.4C67.6 98 65.3 95.8 65 93L60 44Z"
          fill="#DBEAFE"
        />
        {/* Ice Cubes */}
        <rect x="65" y="50" width="13" height="13" rx="3" transform="rotate(-10 65 50)" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.5" />
        <rect x="82" y="53" width="12" height="12" rx="3" transform="rotate(14 82 53)" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.5" />
        <rect x="72" y="68" width="13" height="13" rx="3" transform="rotate(6 72 68)" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.5" />
        {/* Lemon Wheel */}
        <circle cx="99" cy="30" r="13" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2.2" />
        <circle cx="99" cy="30" r="9" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.2" />
        <path d="M99 21V39M90 30H108M92.6 23.6L105.4 36.4M105.4 23.6L92.6 36.4" stroke="#2563EB" strokeWidth="1.2" />
        {/* Straw */}
        <path d="M74 14L82 88" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'avocado-choco') {
    return (
      <svg
        viewBox="0 0 160 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="160" height="120" fill="#EFF6FF" />
        <ellipse cx="80" cy="101" rx="32" ry="6.5" fill="#DBEAFE" />
        {/* Smoothie Cup */}
        <path
          d="M58 32H102L95 94C94.5 97.4 91.6 100 88.2 100H71.8C68.4 100 65.5 97.4 65 94L58 32Z"
          fill="#FFFFFF"
          stroke="#1E3A8A"
          strokeWidth="2.5"
        />
        {/* Layered Smoothie */}
        <path
          d="M61 44H99L93.5 92.5C93.2 95.1 91 97 88.4 97H71.6C69 97 66.8 95.1 66.5 92.5L61 44Z"
          fill="#BFDBFE"
        />
        {/* Chocolate Swirl Layer */}
        <path
          d="M63 62C69 57 74 66 80 61C86 56 91 65 97 60L93.5 92.5C93.2 95.1 91 97 88.4 97H71.6C69 97 66.8 95.1 66.5 92.5L63 62Z"
          fill="#1E3A8A"
          fillOpacity="0.85"
        />
        {/* Creamy Foam Dome */}
        <path
          d="M58 32C58 23 68 18 80 18C92 18 102 23 102 32H58Z"
          fill="#FFFFFF"
          stroke="#2563EB"
          strokeWidth="2"
        />
        {/* Drizzle Lines */}
        <path d="M68 26C73 30 78 23 84 27C88 30 92 25 94 27" stroke="#1E3A8A" strokeWidth="2.2" strokeLinecap="round" />
        {/* Straw */}
        <path d="M88 12L83 45" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'french-fries') {
    return (
      <svg
        viewBox="0 0 160 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="160" height="120" fill="#EFF6FF" />
        <ellipse cx="80" cy="100" rx="40" ry="7" fill="#DBEAFE" />
        {/* Fries Sticks */}
        <rect x="58" y="26" width="8" height="44" rx="2.5" transform="rotate(-10 58 26)" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
        <rect x="70" y="20" width="8" height="48" rx="2.5" transform="rotate(-3 70 20)" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="2" />
        <rect x="82" y="22" width="8" height="46" rx="2.5" transform="rotate(4 82 22)" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
        <rect x="94" y="28" width="8" height="42" rx="2.5" transform="rotate(12 94 28)" fill="#DBEAFE" stroke="#1E3A8A" strokeWidth="2" />
        <rect x="64" y="34" width="8" height="36" rx="2.5" transform="rotate(-6 64 34)" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2" />
        <rect x="77" y="32" width="8" height="38" rx="2.5" transform="rotate(2 77 32)" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2" />
        <rect x="88" y="35" width="8" height="35" rx="2.5" transform="rotate(8 88 35)" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2" />
        {/* Fries Holder Box */}
        <path
          d="M52 54C65 61 95 61 108 54L101 94C100.5 96.9 98 99 95 99H65C62 99 59.5 96.9 59 94L52 54Z"
          fill="#2563EB"
          stroke="#1E3A8A"
          strokeWidth="2.4"
        />
        <circle cx="80" cy="78" r="8" fill="#FFFFFF" />
        <path d="M77 78H83M80 75V81" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  // Generic dish fallback
  return (
    <svg
      viewBox="0 0 160 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="160" height="120" fill="#EFF6FF" />
      <circle cx="80" cy="60" r="36" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
      <circle cx="80" cy="60" r="25" fill="#DBEAFE" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M68 55H92M72 64H88" stroke="#1E3A8A" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
};

interface MenuThumbnailProps {
  imageUrl?: string;
  svgType: SvgIllustrationType;
  alt: string;
  className?: string;
}

export const MenuThumbnail: React.FC<MenuThumbnailProps> = ({
  imageUrl,
  svgType,
  alt,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imageUrl || imgFailed) {
    return (
      <div className={`overflow-hidden bg-[#EFF6FF] flex items-center justify-center ${className}`}>
        <MenuIllustration type={svgType} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EFF6FF] ${className}`}>
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};
