'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NOTEBOOK_COVERS, CoverSVG } from '@/lib/covers';
import { NotebookCover, TextureType, PageColor } from '@/lib/types';

interface NewNotebookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (params: {
    title: string;
    cover: NotebookCover;
    texture: TextureType;
    pageColor: PageColor;
  }) => void;
}

const TEXTURES: { id: TextureType; label: string; preview: React.ReactNode }[] = [
  {
    id: 'blank',
    label: 'Blank',
    preview: <div className="w-full h-full bg-white rounded" />,
  },
  {
    id: 'lined',
    label: 'Lined',
    preview: (
      <div className="w-full h-full bg-white rounded flex flex-col justify-around p-1">
        {[0,1,2,3].map(i => <div key={i} className="h-px bg-blue-200" />)}
      </div>
    ),
  },
  {
    id: 'grid',
    label: 'Grid',
    preview: (
      <svg viewBox="0 0 40 40" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" fill="white"/>
        {[8,16,24,32].map(v => (
          <g key={v}>
            <line x1={v} y1="0" x2={v} y2="40" stroke="#93c5fd" strokeWidth="0.5"/>
            <line x1="0" y1={v} x2="40" y2={v} stroke="#93c5fd" strokeWidth="0.5"/>
          </g>
        ))}
      </svg>
    ),
  },
  {
    id: 'dotted',
    label: 'Dots',
    preview: (
      <svg viewBox="0 0 40 40" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" fill="white"/>
        {[8,16,24,32].flatMap(y => [8,16,24,32].map(x => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1" fill="#93c5fd"/>
        )))}
      </svg>
    ),
  },
];

export function NewNotebookModal({ isOpen, onClose, onCreate }: NewNotebookModalProps) {
  const [step, setStep] = useState(0);
  const [selectedCover, setSelectedCover] = useState(NOTEBOOK_COVERS[0]);
  const [selectedTexture, setSelectedTexture] = useState<TextureType>('blank');
  const [selectedColor, setSelectedColor] = useState<PageColor>('white');
  const [title, setTitle] = useState('');

  const handleCreate = () => {
    onCreate({
      title: title.trim() || 'Untitled Notebook',
      cover: selectedCover,
      texture: selectedTexture,
      pageColor: selectedColor,
    });
    // Reset
    setStep(0);
    setSelectedCover(NOTEBOOK_COVERS[0]);
    setSelectedTexture('blank');
    setSelectedColor('white');
    setTitle('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl glass-dark overflow-hidden"
            style={{ maxHeight: '88vh' }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-4 pb-2">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            <div className="px-6 pb-8 overflow-y-auto" style={{ maxHeight: '80vh' }}>
              <h2 className="text-xl font-bold text-white mb-6">New Notebook</h2>

              {/* Step 0: Cover selection */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-3">Cover</h3>
                <div className="grid grid-cols-5 gap-3">
                  {NOTEBOOK_COVERS.map((cover) => (
                    <button
                      key={cover.id}
                      onClick={() => setSelectedCover(cover)}
                      className={`relative rounded-xl overflow-hidden aspect-[3/4] transition-all ${
                        selectedCover.id === cover.id
                          ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent scale-105'
                          : 'opacity-70 hover:opacity-90'
                      }`}
                    >
                      <CoverSVG coverId={cover.id} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 1: Texture */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-3">Page Style</h3>
                <div className="grid grid-cols-4 gap-3">
                  {TEXTURES.map(({ id, label, preview }) => (
                    <button
                      key={id}
                      onClick={() => setSelectedTexture(id)}
                      className={`flex flex-col items-center gap-2 p-2 rounded-xl transition-all ${
                        selectedTexture === id
                          ? 'bg-white/15 ring-1 ring-white/40'
                          : 'bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden">{preview}</div>
                      <span className="text-white/80 text-xs">{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Page Color */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-3">Page Color</h3>
                <div className="flex gap-4">
                  {(['white', 'cream'] as PageColor[]).map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                        selectedColor === color ? 'ring-2 ring-white/50 bg-white/10' : 'bg-white/5'
                      }`}
                    >
                      <div
                        className="w-5 h-5 rounded-full border border-white/20"
                        style={{ backgroundColor: color === 'white' ? '#ffffff' : '#fef9ef' }}
                      />
                      <span className="text-white/80 text-sm capitalize">{color}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Title */}
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-3">Name</h3>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Untitled Notebook"
                  className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 text-base"
                  style={{ background: 'rgba(255,255,255,0.06)' }}
                />
              </div>

              {/* Create Button */}
              <button
                onClick={handleCreate}
                className="w-full py-4 rounded-2xl font-semibold text-base text-[#1a1f35] transition-transform active:scale-98"
                style={{ background: 'linear-gradient(135deg, #e0e8ff, #a5b4fc)' }}
              >
                Create Notebook
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
