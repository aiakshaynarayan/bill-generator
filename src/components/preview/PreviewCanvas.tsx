'use client';

import React from 'react';
import { PaperFormat } from '@/types';
import { cn } from '@/lib/utils';
import { Minus, Plus, RotateCcw, Download, Print } from 'lucide-react';

interface PreviewCanvasProps {
  children: React.ReactNode;
  paperFormat: PaperFormat;
  zoom: number;
  setZoom: (zoom: number) => void;
  watermark?: boolean;
  onDownload: () => void;
  onPrint: () => void;
  className?: string;
}

const PAPER_STYLES: Record<string, React.CSSProperties> = {
  'A4': { width: '210mm', height: '297mm' },
  'A5': { width: '148mm', height: '210mm' },
  'thermal-80mm': { width: '80mm', height: 'auto', minHeight: '297mm' },
  'compact-slip': { width: '100mm', height: 'auto', minHeight: '180mm' },
};

export function PreviewCanvas({ 
  children, 
  paperFormat, 
  zoom, 
  setZoom, 
  watermark, 
  onDownload, 
  onPrint,
  className 
}: PreviewCanvasProps) {
  const paperStyle = PAPER_STYLES[paperFormat.id] || PAPER_STYLES.A4;
  
  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <div className="flex items-center gap-4 p-4 bg-background border rounded-lg w-full max-w-2xl">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => setZoom(Math.max(0.5, zoom - 0.25))} aria-label="Zoom out">
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-20 text-center text-sm font-mono">{Math.round(zoom * 100)}%</span>
          <Button variant="outline" size="icon" onClick={() => setZoom(Math.min(2, zoom + 0.25))} aria-label="Zoom in">
            <Plus className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => setZoom(1)} aria-label="Reset zoom">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex-1" />
        
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={onPrint}>
            <Print className="h-4 w-4 mr-1" />
            Print
          </Button>
          <Button variant="primary" size="sm" onClick={onDownload}>
            <Download className="h-4 w-4 mr-1" />
            Download PDF
          </Button>
        </div>
      </div>
      
      <div className="relative w-full max-w-2xl">
        <div 
          className="shadow-xl bg-white"
          style={{
            ...paperStyle,
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
            margin: '0 auto',
            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
          }}
        >
          <div className="p-6 md:p-8" style={{ minHeight: paperStyle.minHeight || 'auto' }}>
            {children}
          </div>
          
          {watermark && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 10 }}>
              <div className="text-4xl md:text-6xl font-bold text-gray-200 rotate-12 select-none px-8">
                PREVIEW ONLY
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface PaperFormatSelectorProps {
  formats: PaperFormat[];
  selectedFormat: PaperFormat;
  onFormatChange: (format: PaperFormat) => void;
}

export function PaperFormatSelector({ formats, selectedFormat, onFormatChange }: PaperFormatSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <Label className="text-sm font-medium">Format:</Label>
      <div className="flex gap-1 bg-muted p-1 rounded-md">
        {formats.map((format) => (
          <button
            key={format.id}
            onClick={() => onFormatChange(format)}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded transition-all',
              selectedFormat.id === format.id
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {format.name}
          </button>
        ))}
      </div>
    </div>
  );
}

interface ZoomControlsProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

export function ZoomControls({ zoom, onZoomChange, min = 0.5, max = 2, step = 0.25 }: ZoomControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <Label className="text-sm font-medium">Zoom:</Label>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={() => onZoomChange(Math.max(min, zoom - step))} disabled={zoom <= min}>
          <Minus className="h-4 w-4" />
        </Button>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={zoom}
          onChange={(e) => onZoomChange(parseFloat(e.target.value))}
          className="w-32 h-2 accent-primary"
        />
        <span className="w-16 text-center text-sm font-mono">{Math.round(zoom * 100)}%</span>
        <Button variant="outline" size="icon" onClick={() => onZoomChange(Math.min(max, zoom + step))} disabled={zoom >= max}>
          <Plus className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={() => onZoomChange(1)}>
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}