'use client';

import { useNotebookStore } from '@/store/useNotebookStore';
import { BRUSH_COLORS } from '@/lib/brushes';
import { ToolType } from '@/lib/types';

export function Toolbar() {
  const { activeTool, setActiveTool, activeColor, setActiveColor } = useNotebookStore();

  const tools: { id: ToolType; label: string; icon: JSX.Element }[] = [
    {
      id: 'pen',
      label: 'Pen',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <path d="M2 2l7.586 7.586" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      )
    },
    {
      id: 'pencil',
      label: 'Pencil',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      )
    },
    {
      id: 'marker',
      label: 'Marker',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <rect x="5" y="2" width="14" height="4" rx="1" />
          <rect x="7" y="6" width="10" height="14" rx="2" />
          <path d="M9 20v2h6v-2" />
        </svg>
      )
    },
    {
      id: 'brush',
      label: 'Brush',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      )
    },
    {
      id: 'highlighter',
      label: 'Highlighter',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      )
    },
    {
      id: 'eraser',
      label: 'Eraser',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M2.5 15L15 2.5a2.121 2.121 0 0 1 3 3L5.5 18H2v-3z" />
          <path d="M10.5 7.5l6 6" />
          <path d="M18 15l-6-6" />
        </svg>
      )
    }
  ];

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col gap-3">
      {/* Colors */}
      <div className="glass-dark rounded-full px-4 py-3 flex items-center justify-center gap-3">
        {BRUSH_COLORS.map(color => (
          <button
            key={color}
            onClick={() => setActiveColor(color)}
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
              activeColor === color ? 'scale-125 ring-2 ring-white ring-offset-2 ring-offset-[#1a1f35]' : 'hover:scale-110'
            }`}
            style={{ backgroundColor: color, border: color === '#ffffff' ? '1px solid #e2e8f0' : 'none' }}
          />
        ))}
        <div className="w-px h-6 bg-white/20 mx-1" />
        <button className="w-7 h-7 rounded-full border-2 border-dashed border-white/40 flex items-center justify-center hover:border-white/80 transition-colors">
          <svg className="w-4 h-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Tools */}
      <div className="glass-dark rounded-full px-4 py-3 flex items-center justify-center gap-2">
        {tools.map(tool => (
          <button
            key={tool.id}
            onClick={() => setActiveTool(tool.id)}
            className={`relative w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              activeTool === tool.id
                ? 'bg-white/20 text-white shadow-inner scale-105'
                : 'text-white/50 hover:bg-white/10 hover:text-white/80'
            }`}
            title={tool.label}
          >
            {tool.icon}
            {activeTool === tool.id && tool.id !== 'eraser' && (
              <div 
                className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-1 rounded-full"
                style={{ backgroundColor: activeColor }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
