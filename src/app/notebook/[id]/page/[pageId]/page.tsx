'use client';

import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { useNotebookStore } from '@/store/useNotebookStore';
import { DrawingCanvas } from '@/components/canvas/DrawingCanvas';
import { Toolbar } from '@/components/canvas/Toolbar';

export default function DrawingEditorPage() {
  const router = useRouter();
  const params = useParams<{ id: string; pageId: string }>();
  const { id: notebookId, pageId } = params;
  const containerRef = useRef<HTMLDivElement>(null);

  const { getPage, undoStroke, clearPage, notebooks } = useNotebookStore();
  const page = getPage(notebookId, pageId);

  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!containerRef.current) return;
    const updateDimensions = () => {
      setDimensions({
        width: containerRef.current?.clientWidth || 0,
        height: containerRef.current?.clientHeight || 0,
      });
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  if (!page) {
    return (
      <div className="h-screen flex items-center justify-center text-white/50">
        Page not found.{' '}
        <button onClick={() => router.push(`/notebook/${notebookId}`)} className="ml-2 underline">
          Go back
        </button>
      </div>
    );
  }

  const handleClose = () => {
    router.push(`/notebook/${notebookId}`);
  };

  const handleUndo = () => {
    undoStroke(notebookId, pageId);
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear this page?')) {
      clearPage(notebookId, pageId);
    }
  };

  // We need to re-render when notebooks change to reflect undo
  // The page object itself is fine, but strokes inside it change
  
  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-black">
      {/* Top Bar Overlay */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 pointer-events-none">
        <button
          onClick={handleClose}
          className="w-12 h-12 rounded-full glass-dark flex items-center justify-center pointer-events-auto hover:bg-white/10 transition-colors"
        >
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex gap-3 pointer-events-auto">
          <button
            onClick={handleClear}
            className="w-12 h-12 rounded-full glass-dark flex items-center justify-center hover:bg-red-500/20 transition-colors group"
            title="Clear Page"
          >
            <svg className="w-5 h-5 text-white/70 group-hover:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
          <button
            onClick={handleUndo}
            disabled={page.strokes.length === 0}
            className="w-12 h-12 rounded-full glass-dark flex items-center justify-center hover:bg-white/10 transition-colors disabled:opacity-50"
            title="Undo"
          >
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 w-full h-full p-4 pt-20 pb-32" ref={containerRef}>
        {dimensions.width > 0 && dimensions.height > 0 && (
          <DrawingCanvas
            notebookId={notebookId}
            pageId={pageId}
            texture={page.texture}
            pageColor={page.pageColor}
            width={dimensions.width}
            height={dimensions.height}
          />
        )}
      </div>

      {/* Toolbar Overlay */}
      <div className="z-10">
        <Toolbar />
      </div>
    </div>
  );
}
