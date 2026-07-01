'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import getStroke from 'perfect-freehand';
import { Stroke, Point, ToolType } from '@/lib/types';
import { getBrushConfig, getSvgPathFromStroke } from '@/lib/brushes';
import { useNotebookStore } from '@/store/useNotebookStore';
import { v4 as uuidv4 } from 'uuid';

interface DrawingCanvasProps {
  notebookId: string;
  pageId: string;
  texture: string;
  pageColor: string;
  width: number;
  height: number;
}

interface ActiveStroke {
  id: string;
  points: Point[];
  tool: ToolType;
  color: string;
  size: number;
}

function renderTextureOnCanvas(ctx: CanvasRenderingContext2D, texture: string, pageColor: string, w: number, h: number) {
  // Page background
  ctx.fillStyle = pageColor === 'cream' ? '#fef9ef' : '#ffffff';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#c7d2fe';
  ctx.lineWidth = 0.5;

  if (texture === 'lined') {
    for (let y = 40; y < h; y += 28) {
      ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(w - 20, y); ctx.stroke();
    }
    // Red margin line
    ctx.strokeStyle = '#fca5a5';
    ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(60, h); ctx.stroke();
  } else if (texture === 'grid') {
    ctx.strokeStyle = '#c7d2fe';
    for (let x = 20; x < w; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 20; y < h; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  } else if (texture === 'dotted') {
    ctx.fillStyle = '#a5b4fc';
    for (let x = 24; x < w; x += 24) {
      for (let y = 24; y < h; y += 24) {
        ctx.beginPath(); ctx.arc(x, y, 1, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
}

export function DrawingCanvas({ notebookId, pageId, texture, pageColor, width, height }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);

  const { activeTool, activeColor, getPage, addStroke, undoStroke, updateThumbnail } = useNotebookStore();

  const activeStrokeRef = useRef<ActiveStroke | null>(null);
  const [committedPaths, setCommittedPaths] = useState<{ id: string; d: string; color: string; opacity: number; blendMode: string }[]>([]);
  const rafRef = useRef<number>(0);

  // Initialize background texture
  useEffect(() => {
    const bg = bgCanvasRef.current;
    if (!bg) return;
    const ctx = bg.getContext('2d');
    if (!ctx) return;
    bg.width = width;
    bg.height = height;
    renderTextureOnCanvas(ctx, texture, pageColor, width, height);
  }, [texture, pageColor, width, height]);

  // Load existing strokes on mount
  useEffect(() => {
    const page = getPage(notebookId, pageId);
    if (!page) return;
    const paths = page.strokes.map((s: Stroke) => {
      const config = getBrushConfig(s.brush.tool, s.brush.color);
      const inputPoints = s.points.map((p: Point) => [p.x, p.y, p.pressure]);
      const strokePts = getStroke(inputPoints, {
        size: s.brush.size,
        thinning: s.brush.thinning,
        smoothing: s.brush.smoothing,
        streamline: s.brush.streamline,
        simulatePressure: s.brush.simulatePressure,
      });
      return {
        id: s.id,
        d: getSvgPathFromStroke(strokePts),
        color: s.brush.tool === 'eraser' ? pageColor === 'cream' ? '#fef9ef' : '#ffffff' : s.brush.color,
        opacity: s.brush.opacity,
        blendMode: s.brush.tool === 'highlighter' ? 'multiply' : 'source-over',
      };
    });
    setCommittedPaths(paths);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notebookId, pageId]);

  // Update live preview canvas
  const renderActiveStroke = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    const stroke = activeStrokeRef.current;
    if (!stroke || stroke.points.length < 2) return;

    const config = getBrushConfig(stroke.tool, stroke.color);
    const inputPoints = stroke.points.map((p) => [p.x, p.y, p.pressure]);
    const pts = getStroke(inputPoints, {
      size: stroke.size,
      thinning: config.thinning,
      smoothing: config.smoothing,
      streamline: config.streamline,
      simulatePressure: config.simulatePressure,
    });

    const d = getSvgPathFromStroke(pts);
    const path2d = new Path2D(d);
    ctx.globalAlpha = config.opacity;
    ctx.globalCompositeOperation = stroke.tool === 'highlighter' ? 'multiply' : stroke.tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.fillStyle = stroke.tool === 'eraser'
      ? (pageColor === 'cream' ? '#fef9ef' : '#ffffff')
      : stroke.color;
    ctx.fill(path2d);
  }, [width, height, pageColor]);

  const onPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);

    const config = getBrushConfig(activeTool, activeColor);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pressure = e.pressure > 0 ? e.pressure : 0.5;

    activeStrokeRef.current = {
      id: uuidv4(),
      points: [{ x, y, pressure }],
      tool: activeTool,
      color: activeColor,
      size: config.size,
    };
  }, [activeTool, activeColor]);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!activeStrokeRef.current) return;
    e.preventDefault();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const pressure = e.pressure > 0 ? e.pressure : 0.5;

    activeStrokeRef.current.points.push({ x, y, pressure });

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(renderActiveStroke);
  }, [renderActiveStroke]);

  const onPointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const stroke = activeStrokeRef.current;
    if (!stroke) return;
    activeStrokeRef.current = null;

    cancelAnimationFrame(rafRef.current);

    // Clear live canvas
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, width, height);
    }

    if (stroke.points.length < 2) return;

    const config = getBrushConfig(stroke.tool, stroke.color);
    const inputPoints = stroke.points.map((p) => [p.x, p.y, p.pressure]);
    const pts = getStroke(inputPoints, {
      size: stroke.size,
      thinning: config.thinning,
      smoothing: config.smoothing,
      streamline: config.streamline,
      simulatePressure: config.simulatePressure,
    });

    const d = getSvgPathFromStroke(pts);
    const strokeColor = stroke.tool === 'eraser' ? (pageColor === 'cream' ? '#fef9ef' : '#ffffff') : stroke.color;

    // Add to committed paths
    const newPath = {
      id: stroke.id,
      d,
      color: strokeColor,
      opacity: config.opacity,
      blendMode: stroke.tool === 'highlighter' ? 'multiply' : 'source-over',
    };
    setCommittedPaths((prev) => [...prev, newPath]);

    // Persist to store
    const strokeData: Stroke = {
      id: stroke.id,
      points: stroke.points,
      brush: config,
    };
    addStroke(notebookId, pageId, strokeData);

    // Capture thumbnail
    setTimeout(() => {
      const svg = svgRef.current;
      if (!svg) return;
      const svgData = new XMLSerializer().serializeToString(svg);
      const blob = new Blob([svgData], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const thumbCanvas = document.createElement('canvas');
        thumbCanvas.width = 440; thumbCanvas.height = 320;
        const tCtx = thumbCanvas.getContext('2d')!;
        tCtx.drawImage(img, 0, 0, 440, 320);
        updateThumbnail(notebookId, pageId, thumbCanvas.toDataURL());
        URL.revokeObjectURL(url);
      };
      img.src = url;
    }, 100);
  }, [width, height, pageColor, notebookId, pageId, addStroke, updateThumbnail]);

  return (
    <div
      className="relative"
      style={{ width, height, touchAction: 'none' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      {/* Texture background */}
      <canvas
        ref={bgCanvasRef}
        width={width}
        height={height}
        className="absolute inset-0 rounded-2xl"
        style={{ pointerEvents: 'none' }}
      />

      {/* Committed SVG strokes */}
      <svg
        ref={svgRef}
        className="absolute inset-0 rounded-2xl overflow-hidden"
        width={width}
        height={height}
        style={{ pointerEvents: 'none' }}
      >
        {committedPaths.map((p) => (
          <path
            key={p.id}
            d={p.d}
            fill={p.color}
            opacity={p.opacity}
            style={{ mixBlendMode: p.blendMode as any }}
          />
        ))}
      </svg>

      {/* Live-drawing overlay canvas */}
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="absolute inset-0 rounded-2xl"
        style={{ pointerEvents: 'none' }}
      />
    </div>
  );
}
