'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useNotebookStore } from '@/store/useNotebookStore';
import { NotebookCard } from '@/components/library/NotebookCard';
import { NewNotebookModal } from '@/components/library/NewNotebookModal';
import { NotebookCover, TextureType, PageColor } from '@/lib/types';

export default function LibraryPage() {
  const router = useRouter();
  const { notebooks, createNotebook, deleteNotebook } = useNotebookStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  const handleCreate = (params: {
    title: string;
    cover: NotebookCover;
    texture: TextureType;
    pageColor: PageColor;
  }) => {
    const nb = createNotebook(params);
    setActiveIndex(notebooks.length); // new notebook will be at end
    router.push(`/notebook/${nb.id}`);
  };

  const activeNotebook = notebooks[activeIndex];

  const handleSwipeLeft = () => setActiveIndex(Math.min(activeIndex + 1, notebooks.length - 1));
  const handleSwipeRight = () => setActiveIndex(Math.max(activeIndex - 1, 0));

  if (!isMounted) {
    return <div className="h-screen w-screen" style={{ background: '#1a1f35' }} />;
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col" style={{ background: '#1a1f35' }}>
      {/* Top Navigation */}
      <div className="flex items-center justify-between px-6 pt-6 pb-2">
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full glass flex items-center justify-center">
            <svg className="w-5 h-5 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <button className="w-10 h-10 rounded-full glass flex items-center justify-center">
            <svg className="w-5 h-5 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h8M4 12h8m-8 6h8M14 6h6M14 12h6M14 18h6" />
            </svg>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full glass flex items-center justify-center">
            <svg className="w-5 h-5 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
          </button>
          <button className="w-10 h-10 rounded-full glass flex items-center justify-center">
            <svg className="w-5 h-5 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Title */}
      {activeNotebook && (
        <motion.div
          key={activeIndex}
          className="text-center py-4"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold text-white">{activeNotebook.title}</h1>
          <p className="text-white/50 text-sm mt-1 flex items-center justify-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            {activeNotebook.pages.length} Pages
          </p>
        </motion.div>
      )}

      {/* Cover Flow */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden"
        onPointerDown={(e) => {
          const startX = e.clientX;
          const onMove = (ev: PointerEvent) => {
            if (ev.clientX - startX < -50) { handleSwipeLeft(); window.removeEventListener('pointermove', onMove); }
            if (ev.clientX - startX > 50) { handleSwipeRight(); window.removeEventListener('pointermove', onMove); }
          };
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', () => window.removeEventListener('pointermove', onMove), { once: true });
        }}
      >
        {notebooks.length === 0 ? (
          <div className="text-center">
            <div className="w-32 h-44 rounded-2xl glass mx-auto mb-6 flex items-center justify-center">
              <svg className="w-12 h-12 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <p className="text-white/40 text-sm">Tap + to create your first notebook</p>
          </div>
        ) : (
          <div className="relative w-full h-72" style={{ perspective: '1000px' }}>
            {notebooks.map((nb, i) => (
              <div key={nb.id} className="absolute inset-0 flex items-center justify-center">
                <NotebookCard
                  notebook={nb}
                  isActive={i === activeIndex}
                  offset={i - activeIndex}
                  onClick={() => {
                    if (i === activeIndex) {
                      router.push(`/notebook/${nb.id}`);
                    } else {
                      setActiveIndex(i);
                    }
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-center gap-4 pb-10">
        <button className="w-12 h-12 rounded-full glass flex items-center justify-center">
          <svg className="w-5 h-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01" />
          </svg>
        </button>
        <button className="w-12 h-12 rounded-full glass flex items-center justify-center">
          <svg className="w-5 h-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
        </button>
        {activeNotebook && (
          <button
            className="w-12 h-12 rounded-full glass flex items-center justify-center"
            onClick={() => deleteNotebook(activeNotebook.id)}
          >
            <svg className="w-5 h-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg text-[#1a1f35]"
          style={{ background: 'linear-gradient(135deg, #e0e8ff, #a5b4fc)' }}
        >
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      <NewNotebookModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreate}
      />
    </div>
  );
}
