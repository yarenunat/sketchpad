// Core types for the iPad sketch application

export type ToolType =
  | 'pencil'
  | 'pen'
  | 'marker'
  | 'brush'
  | 'highlighter'
  | 'eraser';

export type TextureType = 'blank' | 'lined' | 'grid' | 'dotted';
export type PageColor = 'white' | 'cream';

export interface BrushConfig {
  tool: ToolType;
  size: number;
  thinning: number;
  smoothing: number;
  streamline: number;
  opacity: number;
  color: string;
  simulatePressure: boolean;
}

export interface Point {
  x: number;
  y: number;
  pressure: number;
}

export interface Stroke {
  id: string;
  points: Point[];
  brush: BrushConfig;
}

export interface NotebookPage {
  id: string;
  index: number;
  strokes: Stroke[];
  thumbnail?: string; // base64 data URL
  texture: TextureType;
  pageColor: PageColor;
  createdAt: number;
  updatedAt: number;
}

export interface NotebookCover {
  id: string;
  name: string;
  type: 'svg' | 'color';
}

export interface Notebook {
  id: string;
  title: string;
  cover: NotebookCover;
  pages: NotebookPage[];
  texture: TextureType;
  pageColor: PageColor;
  createdAt: number;
  updatedAt: number;
}

export interface AppState {
  notebooks: Notebook[];
  activeNotebookId: string | null;
  activePageId: string | null;
  activeTool: ToolType;
  activeColor: string;
  brushSize: number;
  undoStack: Stroke[][];
  redoStack: Stroke[][];
}
