import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import {
  Notebook,
  NotebookPage,
  Stroke,
  ToolType,
  TextureType,
  PageColor,
  NotebookCover,
} from '@/lib/types';
import { getBrushConfig } from '@/lib/brushes';

interface NotebookStore {
  notebooks: Notebook[];
  activeTool: ToolType;
  activeColor: string;
  brushSize: number;
  // Actions
  createNotebook: (params: {
    title: string;
    cover: NotebookCover;
    texture: TextureType;
    pageColor: PageColor;
  }) => Notebook;
  deleteNotebook: (id: string) => void;
  getNotebook: (id: string) => Notebook | undefined;
  addPage: (notebookId: string) => NotebookPage;
  deletePage: (notebookId: string, pageId: string) => void;
  getPage: (notebookId: string, pageId: string) => NotebookPage | undefined;
  addStroke: (notebookId: string, pageId: string, stroke: Stroke) => void;
  undoStroke: (notebookId: string, pageId: string) => void;
  clearPage: (notebookId: string, pageId: string) => void;
  updateThumbnail: (notebookId: string, pageId: string, thumbnail: string) => void;
  setActiveTool: (tool: ToolType) => void;
  setActiveColor: (color: string) => void;
  setBrushSize: (size: number) => void;
}

const createDefaultPage = (index: number, texture: TextureType, pageColor: PageColor): NotebookPage => ({
  id: uuidv4(),
  index,
  strokes: [],
  texture,
  pageColor,
  createdAt: Date.now(),
  updatedAt: Date.now(),
});

export const useNotebookStore = create<NotebookStore>()(
  persist(
    (set, get) => ({
      notebooks: [],
      activeTool: 'pen',
      activeColor: '#1a1a2e',
      brushSize: 4,

      createNotebook: ({ title, cover, texture, pageColor }) => {
        const defaultPage = createDefaultPage(0, texture, pageColor);
        const notebook: Notebook = {
          id: uuidv4(),
          title,
          cover,
          pages: [defaultPage],
          texture,
          pageColor,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set((state) => ({ notebooks: [...state.notebooks, notebook] }));
        return notebook;
      },

      deleteNotebook: (id) => {
        set((state) => ({
          notebooks: state.notebooks.filter((n) => n.id !== id),
        }));
      },

      getNotebook: (id) => get().notebooks.find((n) => n.id === id),

      addPage: (notebookId) => {
        const notebook = get().getNotebook(notebookId);
        if (!notebook) throw new Error('Notebook not found');
        const newPage = createDefaultPage(notebook.pages.length, notebook.texture, notebook.pageColor);
        set((state) => ({
          notebooks: state.notebooks.map((n) =>
            n.id === notebookId
              ? { ...n, pages: [...n.pages, newPage], updatedAt: Date.now() }
              : n
          ),
        }));
        return newPage;
      },

      deletePage: (notebookId, pageId) => {
        set((state) => ({
          notebooks: state.notebooks.map((n) =>
            n.id === notebookId
              ? {
                  ...n,
                  pages: n.pages
                    .filter((p) => p.id !== pageId)
                    .map((p, i) => ({ ...p, index: i })),
                  updatedAt: Date.now(),
                }
              : n
          ),
        }));
      },

      getPage: (notebookId, pageId) => {
        const notebook = get().getNotebook(notebookId);
        return notebook?.pages.find((p) => p.id === pageId);
      },

      addStroke: (notebookId, pageId, stroke) => {
        set((state) => ({
          notebooks: state.notebooks.map((n) =>
            n.id === notebookId
              ? {
                  ...n,
                  pages: n.pages.map((p) =>
                    p.id === pageId
                      ? { ...p, strokes: [...p.strokes, stroke], updatedAt: Date.now() }
                      : p
                  ),
                  updatedAt: Date.now(),
                }
              : n
          ),
        }));
      },

      undoStroke: (notebookId, pageId) => {
        set((state) => ({
          notebooks: state.notebooks.map((n) =>
            n.id === notebookId
              ? {
                  ...n,
                  pages: n.pages.map((p) =>
                    p.id === pageId
                      ? { ...p, strokes: p.strokes.slice(0, -1), updatedAt: Date.now() }
                      : p
                  ),
                }
              : n
          ),
        }));
      },

      clearPage: (notebookId, pageId) => {
        set((state) => ({
          notebooks: state.notebooks.map((n) =>
            n.id === notebookId
              ? {
                  ...n,
                  pages: n.pages.map((p) =>
                    p.id === pageId ? { ...p, strokes: [], updatedAt: Date.now() } : p
                  ),
                }
              : n
          ),
        }));
      },

      updateThumbnail: (notebookId, pageId, thumbnail) => {
        set((state) => ({
          notebooks: state.notebooks.map((n) =>
            n.id === notebookId
              ? {
                  ...n,
                  pages: n.pages.map((p) =>
                    p.id === pageId ? { ...p, thumbnail } : p
                  ),
                }
              : n
          ),
        }));
      },

      setActiveTool: (tool) => set({ activeTool: tool }),
      setActiveColor: (color) => set({ activeColor: color }),
      setBrushSize: (size) => set({ brushSize: size }),
    }),
    {
      name: 'sketchpad-storage',
      partialize: (state) => ({ notebooks: state.notebooks }),
    }
  )
);
