import React from 'react';
import { NotebookCover } from './types';

// 10 distinct SVG notebook cover designs
export const NOTEBOOK_COVERS: NotebookCover[] = [
  { id: 'geo-red', name: 'Geometric Red', type: 'svg' },
  { id: 'navy-solid', name: 'Deep Navy', type: 'color' },
  { id: 'forest-green', name: 'Forest', type: 'svg' },
  { id: 'sunset', name: 'Sunset', type: 'svg' },
  { id: 'midnight', name: 'Midnight', type: 'svg' },
  { id: 'cream-linen', name: 'Linen', type: 'color' },
  { id: 'aurora', name: 'Aurora', type: 'svg' },
  { id: 'charcoal', name: 'Charcoal', type: 'color' },
  { id: 'rose', name: 'Rose Garden', type: 'svg' },
  { id: 'ocean', name: 'Ocean', type: 'svg' },
];

interface CoverSVGProps {
  coverId: string;
  className?: string;
}

export function CoverSVG({ coverId, className = '' }: CoverSVGProps) {
  const cls = `w-full h-full ${className}`;

  switch (coverId) {
    case 'geo-red':
      return (
        <svg viewBox="0 0 200 280" className={cls} xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="280" fill="#c1121f"/>
          <polygon points="0,0 100,0 0,100" fill="#e63946" opacity="0.6"/>
          <polygon points="200,280 100,280 200,180" fill="#a4161a" opacity="0.8"/>
          <circle cx="140" cy="80" r="45" fill="#ff6b6b" opacity="0.35"/>
          <rect x="20" y="120" width="80" height="80" rx="4" fill="#fff" opacity="0.08"/>
          <line x1="0" y1="200" x2="200" y2="200" stroke="#fff" strokeWidth="1" opacity="0.15"/>
          <circle cx="60" cy="200" r="20" fill="#ffd60a" opacity="0.5"/>
          <text x="20" y="260" fontFamily="serif" fontSize="11" fill="white" opacity="0.6">NOTEBOOK</text>
        </svg>
      );

    case 'navy-solid':
      return (
        <svg viewBox="0 0 200 280" className={cls} xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="280" fill="#1b3a6b"/>
          <rect x="0" y="0" width="12" height="280" fill="#0d2246"/>
          {[40,80,120,160,200,240].map((y) => (
            <ellipse key={y} cx="6" cy={y} rx="5" ry="7" fill="#2d5fa6" stroke="#4a7fc1" strokeWidth="1"/>
          ))}
          <rect x="20" y="90" width="140" height="70" rx="3" fill="white" opacity="0.07"/>
          <text x="50" y="130" fontFamily="serif" fontSize="13" fill="white" opacity="0.5">journal</text>
        </svg>
      );

    case 'forest-green':
      return (
        <svg viewBox="0 0 200 280" className={cls} xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="280" fill="#1f4e3d"/>
          <path d="M100,20 L140,100 H60 Z" fill="#2d7a5e" opacity="0.7"/>
          <path d="M100,60 L150,160 H50 Z" fill="#3a9672" opacity="0.5"/>
          <path d="M100,100 L160,220 H40 Z" fill="#52b788" opacity="0.35"/>
          <circle cx="160" cy="40" r="25" fill="#a8e6cf" opacity="0.2"/>
          <rect x="85" y="220" width="30" height="40" fill="#5c4033" opacity="0.6"/>
          <line x1="0" y1="260" x2="200" y2="260" stroke="#a8e6cf" strokeWidth="1" opacity="0.2"/>
        </svg>
      );

    case 'sunset':
      return (
        <svg viewBox="0 0 200 280" className={cls} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="sunsetGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2d1b69"/>
              <stop offset="50%" stopColor="#c1440e"/>
              <stop offset="100%" stopColor="#f4a261"/>
            </linearGradient>
          </defs>
          <rect width="200" height="280" fill="url(#sunsetGrad)"/>
          <circle cx="100" cy="180" r="50" fill="#ffd60a" opacity="0.8"/>
          <rect x="0" y="200" width="200" height="80" fill="#1a0a00" opacity="0.6"/>
          {[20,50,80,110,140,170].map((x) => (
            <rect key={x} x={x} y="200" width="3" height={20 + Math.random() * 40} fill="#1a0a00" rx="1"/>
          ))}
        </svg>
      );

    case 'midnight':
      return (
        <svg viewBox="0 0 200 280" className={cls} xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="280" fill="#0d1117"/>
          {Array.from({length: 30}).map((_, i) => (
            <circle key={i} cx={Math.sin(i * 47) * 90 + 100} cy={Math.cos(i * 31) * 120 + 140} r={Math.random() * 1.5 + 0.5} fill="white" opacity={0.4 + Math.random() * 0.5}/>
          ))}
          <path d="M120,60 A40,40 0 0,1 80,60 A50,50 0 1,0 120,60 Z" fill="#f0f0f0" opacity="0.9"/>
          <circle cx="130" cy="55" r="32" fill="#0d1117"/>
        </svg>
      );

    case 'cream-linen':
      return (
        <svg viewBox="0 0 200 280" className={cls} xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="280" fill="#f5f0e8"/>
          {Array.from({length: 14}).map((_, i) => (
            <line key={i} x1="0" y1={20 + i * 20} x2="200" y2={20 + i * 20} stroke="#d4c9b0" strokeWidth="0.5"/>
          ))}
          <rect x="0" y="0" width="12" height="280" fill="#c9b89a"/>
          {[35,75,115,155,195,235].map((y) => (
            <circle key={y} cx="6" cy={y} r="4" fill="#d4c9b0" stroke="#b0a080" strokeWidth="0.8"/>
          ))}
          <text x="25" y="260" fontFamily="serif" fontSize="10" fill="#8b7355" opacity="0.7" fontStyle="italic">my journal</text>
        </svg>
      );

    case 'aurora':
      return (
        <svg viewBox="0 0 200 280" className={cls} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="auroraGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0d3b2e"/>
              <stop offset="100%" stopColor="#1a1f35"/>
            </linearGradient>
          </defs>
          <rect width="200" height="280" fill="url(#auroraGrad)"/>
          <path d="M0,100 Q50,40 100,80 Q150,120 200,60" stroke="#00ff88" strokeWidth="3" fill="none" opacity="0.5"/>
          <path d="M0,130 Q50,70 100,110 Q150,150 200,90" stroke="#00ccff" strokeWidth="2" fill="none" opacity="0.4"/>
          <path d="M0,160 Q50,100 100,140 Q150,180 200,120" stroke="#8855ff" strokeWidth="2" fill="none" opacity="0.4"/>
          <path d="M0,190 Q60,140 120,170 Q170,190 200,160" stroke="#ff55aa" strokeWidth="1.5" fill="none" opacity="0.3"/>
        </svg>
      );

    case 'charcoal':
      return (
        <svg viewBox="0 0 200 280" className={cls} xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="280" fill="#1c1c1e"/>
          <rect x="0" y="0" width="10" height="280" fill="#111"/>
          {[30,70,110,150,190,230,270].map((y) => (
            <ellipse key={y} cx="5" cy={y} rx="4" ry="6" fill="#2c2c2e" stroke="#555" strokeWidth="0.7"/>
          ))}
          <rect x="16" y="30" width="2" height="220" fill="#333"/>
          <path d="M30,60 L170,60" stroke="#444" strokeWidth="0.5"/>
          <path d="M30,80 L150,80" stroke="#444" strokeWidth="0.5"/>
          <path d="M30,100 L160,100" stroke="#444" strokeWidth="0.5"/>
          <text x="30" y="250" fontFamily="monospace" fontSize="9" fill="#888">NOTEBOOK</text>
        </svg>
      );

    case 'rose':
      return (
        <svg viewBox="0 0 200 280" className={cls} xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="280" fill="#6d2b47"/>
          <circle cx="100" cy="120" r="55" fill="#a4375c" opacity="0.5"/>
          {[0,60,120,180,240,300].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x = 100 + Math.cos(rad) * 35;
            const y = 120 + Math.sin(rad) * 35;
            return <ellipse key={i} cx={x} cy={y} rx="20" ry="28" fill="#e8779a" opacity="0.6" transform={`rotate(${angle}, ${x}, ${y})`}/>;
          })}
          <circle cx="100" cy="120" r="12" fill="#ffd6e0" opacity="0.8"/>
          <line x1="100" y1="175" x2="100" y2="240" stroke="#3d7a3d" strokeWidth="2" opacity="0.7"/>
          <ellipse cx="80" cy="210" rx="18" ry="10" fill="#3d7a3d" opacity="0.6" transform="rotate(-30, 80, 210)"/>
        </svg>
      );

    case 'ocean':
      return (
        <svg viewBox="0 0 200 280" className={cls} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0077b6"/>
              <stop offset="100%" stopColor="#023e8a"/>
            </linearGradient>
          </defs>
          <rect width="200" height="280" fill="url(#oceanGrad)"/>
          <path d="M0,200 Q50,180 100,200 Q150,220 200,200 L200,280 L0,280 Z" fill="#00b4d8" opacity="0.4"/>
          <path d="M0,220 Q50,200 100,220 Q150,240 200,220 L200,280 L0,280 Z" fill="#90e0ef" opacity="0.3"/>
          <circle cx="100" cy="100" r="3" fill="white" opacity="0.6"/>
          {Array.from({length: 8}).map((_, i) => (
            <path key={i} d={`M${20 + i*22},${80 + i*8} Q${30 + i*22},${70 + i*8} ${40 + i*22},${80 + i*8}`} stroke="white" strokeWidth="1" fill="none" opacity="0.25"/>
          ))}
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 200 280" className={cls} xmlns="http://www.w3.org/2000/svg">
          <rect width="200" height="280" fill="#4361ee"/>
        </svg>
      );
  }
}
