import { BrushConfig, ToolType } from './types';

export const BRUSH_COLORS = [
  '#1a1a2e', // Dark navy
  '#e63946', // Red
  '#e8a838', // Amber
  '#2dc653', // Green
  '#4361ee', // Blue
  '#7b2d8b', // Purple
  '#06d6a0', // Teal
  '#ffffff', // White
];

export const BRUSH_CONFIGS: Record<ToolType, Omit<BrushConfig, 'color'>> = {
  pencil: {
    tool: 'pencil',
    size: 4,
    thinning: 0.6,
    smoothing: 0.5,
    streamline: 0.5,
    opacity: 0.88,
    simulatePressure: false,
  },
  pen: {
    tool: 'pen',
    size: 3,
    thinning: 0.3,
    smoothing: 0.7,
    streamline: 0.6,
    opacity: 1.0,
    simulatePressure: false,
  },
  marker: {
    tool: 'marker',
    size: 22,
    thinning: 0.05,
    smoothing: 0.3,
    streamline: 0.3,
    opacity: 0.5,
    simulatePressure: false,
  },
  brush: {
    tool: 'brush',
    size: 28,
    thinning: 0.8,
    smoothing: 0.5,
    streamline: 0.4,
    opacity: 0.55,
    simulatePressure: false,
  },
  highlighter: {
    tool: 'highlighter',
    size: 26,
    thinning: 0.0,
    smoothing: 0.5,
    streamline: 0.5,
    opacity: 0.32,
    simulatePressure: false,
  },
  eraser: {
    tool: 'eraser',
    size: 20,
    thinning: 0.0,
    smoothing: 0.5,
    streamline: 0.5,
    opacity: 1.0,
    simulatePressure: false,
  },
};

export const getBrushConfig = (tool: ToolType, color: string): BrushConfig => ({
  ...BRUSH_CONFIGS[tool],
  color: tool === 'eraser' ? '#ffffff' : color,
});

export function getSvgPathFromStroke(stroke: number[][]): string {
  if (!stroke.length) return '';

  const d = stroke.reduce(
    (acc: string[], [x0, y0]: number[], i: number, arr: number[][]) => {
      const [x1, y1] = arr[(i + 1) % arr.length];
      acc.push(x0.toString(), y0.toString(), ((x0 + x1) / 2).toString(), ((y0 + y1) / 2).toString());
      return acc;
    },
    ['M', ...stroke[0].map(String), 'Q']
  );

  d.push('Z');
  return d.join(' ');
}
