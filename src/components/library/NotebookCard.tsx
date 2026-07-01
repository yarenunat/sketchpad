'use client';

import { motion } from 'framer-motion';
import { Notebook } from '@/lib/types';
import { CoverSVG } from '@/lib/covers';

interface NotebookCardProps {
  notebook: Notebook;
  isActive: boolean;
  offset: number; // -1, 0, 1, 2...
  onClick: () => void;
}

export function NotebookCard({ notebook, isActive, offset, onClick }: NotebookCardProps) {
  const scale = isActive ? 1 : 0.88 - Math.abs(offset) * 0.04;
  const x = offset * 280;
  const rotateY = offset * -12;
  const zIndex = isActive ? 10 : 5 - Math.abs(offset);
  const opacity = Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.2;

  return (
    <motion.div
      className="absolute cursor-pointer select-none"
      style={{ zIndex, transformStyle: 'preserve-3d' }}
      animate={{
        x,
        scale,
        rotateY,
        opacity,
      }}
      transition={{ type: 'spring', stiffness: 280, damping: 30 }}
      onClick={onClick}
      whileTap={{ scale: scale * 0.97 }}
    >
      {/* Card shadow */}
      <div className="absolute inset-0 translate-y-6 blur-2xl opacity-40 rounded-xl"
        style={{ background: 'rgba(0,0,0,0.6)' }} />

      {/* Card */}
      <div className="relative w-48 rounded-xl overflow-hidden shadow-2xl"
        style={{ height: '270px' }}>
        <CoverSVG coverId={notebook.cover.id} />

        {/* Shine overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />

        {/* Info bar */}
        <div className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-black/70 to-transparent">
          <p className="text-white text-xs font-semibold truncate">{notebook.title}</p>
          <p className="text-white/60 text-[10px]">{notebook.pages.length} page{notebook.pages.length !== 1 ? 's' : ''}</p>
        </div>
      </div>
    </motion.div>
  );
}
