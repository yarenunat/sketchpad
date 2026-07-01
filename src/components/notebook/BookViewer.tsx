'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate, PanInfo } from 'framer-motion';
import { Notebook, NotebookPage } from '@/lib/types';
import { CoverSVG } from '@/lib/covers';

interface BookViewerProps {
  notebook: Notebook;
  onPageClick: (pageId: string) => void;
}

// Cartoon-style page content
function PaperFace({ 
  type, 
  page, 
  notebook 
}: { 
  type: 'cover' | 'page' | 'back-cover', 
  page?: NotebookPage, 
  notebook: Notebook
}) {
  const isCream = notebook.pageColor === 'cream';
  const bgColor = isCream ? '#fdf8f0' : '#ffffff';

  if (type === 'cover' || type === 'back-cover') {
    return (
      <div className="w-full h-full relative overflow-hidden border-[4px] border-[#2d3142] rounded-[32px] shadow-[6px_6px_0px_rgba(0,0,0,0.15)] bg-white select-none">
        <CoverSVG coverId={notebook.cover.id} />
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/15 pointer-events-none" />
      </div>
    );
  }

  if (page) {
    return (
      <div 
        className="w-full h-full relative overflow-hidden border-[4px] border-[#2d3142] rounded-[32px] shadow-[4px_4px_0px_rgba(0,0,0,0.05)] select-none" 
        style={{ backgroundColor: bgColor }}
      >
        {page.texture === 'lined' && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 440 600" preserveAspectRatio="none">
            {Array.from({ length: 16 }).map((_, i) => (
              <line key={i} x1="0" y1={50 + i * 34} x2="440" y2={50 + i * 34} stroke="#8592e0" strokeWidth="2.5" strokeDasharray="5 5" />
            ))}
            <line x1="60" y1="0" x2="60" y2="600" stroke="#ff7b93" strokeWidth="3" />
          </svg>
        )}
        {page.texture === 'grid' && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25" viewBox="0 0 440 600" preserveAspectRatio="none">
            {Array.from({ length: 15 }).map((_, x) => (
              <line key={`v${x}`} x1={x * 30} y1="0" x2={x * 30} y2="600" stroke="#8592e0" strokeWidth="2.5" />
            ))}
            {Array.from({ length: 20 }).map((_, y) => (
              <line key={`h${y}`} x1="0" y1={y * 30} x2="440" y2={y * 30} stroke="#8592e0" strokeWidth="2.5" />
            ))}
          </svg>
        )}
        {page.texture === 'dotted' && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 440 600" preserveAspectRatio="none">
            {Array.from({ length: 20 }).flatMap((_, y) =>
              Array.from({ length: 15 }).map((_, x) => (
                <circle key={`${x}${y}`} cx={x * 30 + 15} cy={y * 30 + 15} r="2.5" fill="#8592e0" />
              ))
            )}
          </svg>
        )}

        {page.thumbnail && (
          <img src={page.thumbnail} alt="" className="absolute inset-0 w-full h-full object-contain pointer-events-none" />
        )}

        {/* Page shadow for depth */}
        <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-black/5 to-transparent pointer-events-none" />

        {/* Page number */}
        <div className="absolute bottom-5 right-8 text-[#2d3142]/40 text-xs font-bold">
          {page.index + 1}
        </div>
      </div>
    );
  }

  return null;
}

export function BookViewer({ notebook, onPageClick }: BookViewerProps) {
  // Construct list of pages (1 cover, N pages, 1 back cover)
  const items: { id: string; type: any; page?: NotebookPage }[] = [];
  items.push({ id: 'cover', type: 'cover' });
  notebook.pages.forEach((p) => {
    items.push({ id: `page-${p.id}`, type: 'page', page: p });
  });
  items.push({ id: 'back-cover', type: 'back-cover' });

  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Motion value for horizontal position of the entire strip container
  const x = useMotionValue(0);

  // Layout calculations
  const pageWidth = 430; // standard width of each page card
  const pageGap = 40;    // horizontal gap between page cards
  const step = pageWidth + pageGap;

  // We set the starting translation so that activeIndex is centered
  useEffect(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.clientWidth;
      const centerOffset = (containerWidth - pageWidth) / 2;
      x.set(centerOffset - activeIndex * step);
    }
  }, [activeIndex, x, step]);

  const onDrag = (e: any, info: PanInfo) => {
    // When dragging, we move x continuously without snapping
    const containerWidth = containerRef.current?.clientWidth || 0;
    const centerOffset = (containerWidth - pageWidth) / 2;
    
    // Bounds constraints (can drag slightly beyond limits with elastic feel)
    const minX = centerOffset - (items.length - 1) * step;
    const maxX = centerOffset;
    
    let targetX = x.get() + info.delta.x;
    if (targetX > maxX) {
      targetX = maxX + (targetX - maxX) * 0.2; // drag resistance
    } else if (targetX < minX) {
      targetX = minX + (targetX - minX) * 0.2;
    }
    x.set(targetX);
  };

  const onDragEnd = (e: any, info: PanInfo) => {
    const containerWidth = containerRef.current?.clientWidth || 0;
    const centerOffset = (containerWidth - pageWidth) / 2;
    const currentX = x.get();
    
    // Determine closest index based on position
    const rawIndex = (centerOffset - currentX) / step;
    let targetIndex = Math.round(rawIndex);

    // Support momentum/swipe velocity
    const velocityThreshold = 500;
    if (info.velocity.x < -velocityThreshold && activeIndex < items.length - 1) {
      targetIndex = Math.max(targetIndex, activeIndex + 1);
    } else if (info.velocity.x > velocityThreshold && activeIndex > 0) {
      targetIndex = Math.min(targetIndex, activeIndex - 1);
    }

    // Boundary locks
    targetIndex = Math.max(0, Math.min(targetIndex, items.length - 1));

    setActiveIndex(targetIndex);

    // Animate container to snap position with ease/spring
    const snapPosition = centerOffset - targetIndex * step;
    animate(x, snapPosition, {
      type: 'spring',
      stiffness: 220,
      damping: 26,
      mass: 0.9,
    });
  };

  return (
    <div 
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden select-none"
      ref={containerRef}
    >
      
      {/* Horizontal Strip Container */}
      <motion.div
        className="flex items-center absolute cursor-grab active:cursor-grabbing"
        style={{ 
          x, 
          height: '560px',
          gap: `${pageGap}px`,
        }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0} // custom drag handler controls bounds
        onDrag={onDrag}
        onDragEnd={onDragEnd}
      >
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          
          // Subtle scale parallax: active page is 1.0, adjacent pages are 0.97
          const distance = Math.abs(index - activeIndex);
          const isAdjacent = distance === 1;
          const targetScale = isActive ? 1.0 : (isAdjacent ? 0.97 : 0.94);

          return (
            <motion.div
              key={item.id}
              className="flex-shrink-0"
              style={{ 
                width: `${pageWidth}px`, 
                height: '560px',
              }}
              animate={{ 
                scale: targetScale,
                opacity: isActive ? 1.0 : 0.45,
              }}
              transition={{ 
                type: 'spring', 
                stiffness: 220, 
                damping: 26 
              }}
            >
              <div 
                className="w-full h-full relative"
                onClick={() => {
                  if (isActive && item.type === 'page' && item.page?.id !== 'dummy') {
                    onPageClick(item.page.id);
                  }
                }}
              >
                <PaperFace type={item.type} page={item.page} notebook={notebook} />
                
                {/* Visual click overlay indicator only on active page */}
                {isActive && item.type === 'page' && (
                  <div className="absolute inset-0 cursor-pointer rounded-[32px] hover:bg-black/5 transition-colors" />
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Mini top visual hint (no carousel indicators, just natural info) */}
      <div className="absolute top-20 text-white/30 text-xs font-bold tracking-widest uppercase pointer-events-none">
        Swipe horizontally to browse journal pages
      </div>
    </div>
  );
}
