'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useNotebookStore } from '@/store/useNotebookStore';
import { BookViewer } from '@/components/notebook/BookViewer';

export default function NotebookPreviewPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const notebookId = params.id;

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  const { getNotebook, addPage } = useNotebookStore();
  const notebook = getNotebook(notebookId);

  if (!isMounted) {
    return <div className="h-screen flex items-center justify-center text-white" style={{ background: '#1a1f35' }}>Loading...</div>;
  }

  if (!notebook) {
    return (
      <div className="h-screen flex items-center justify-center text-white/50">
        Notebook not found.{' '}
        <button onClick={() => router.push('/')} className="ml-2 underline">Go back</button>
      </div>
    );
  }

  const handlePageClick = (pageId: string) => {
    router.push(`/notebook/${notebookId}/page/${pageId}`);
  };

  const handleAddPage = () => {
    addPage(notebookId);
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col" style={{ background: '#1a1f35' }}>
      {/* Top Nav */}
      <div className="flex items-center justify-between px-6 pt-6 pb-2 z-10 relative pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            className="w-10 h-10 rounded-full glass flex items-center justify-center transition-colors hover:bg-white/10"
            onClick={() => router.push('/')}
          >
            <svg className="w-5 h-5 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
        
        <div className="text-center pointer-events-auto">
          <h1 className="text-xl font-bold text-white">{notebook.title}</h1>
          <p className="text-white/50 text-sm mt-0.5 flex items-center justify-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            {notebook.pages.length} Pages
          </p>
        </div>

        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            className="w-10 h-10 rounded-full glass flex items-center justify-center transition-colors hover:bg-white/10 text-white"
            onClick={handleAddPage}
            title="Add Page"
          >
            <svg className="w-5 h-5 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>

      {/* 3D Book Viewer */}
      <div className="flex-1 relative overflow-hidden -mt-10">
        <BookViewer notebook={notebook} onPageClick={handlePageClick} />
      </div>
    </div>
  );
}
