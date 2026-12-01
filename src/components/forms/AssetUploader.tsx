'use client';

import React from 'react';
import { Asset } from '@/types';
import { Button, Input } from '@/components/ui';
import { cn } from '@/lib/utils';
import { Upload, Image, X, Download } from 'lucide-react';

interface AssetUploaderProps {
  label: string;
  value?: Asset | string | null;
  onChange: (asset: Asset | null) => void;
  accept?: string;
  multiple?: boolean;
  maxSizeMB?: number;
  preview?: boolean;
}

export function AssetUploader({ 
  label, 
  value, 
  onChange, 
  accept = 'image/*', 
  multiple = false, 
  maxSizeMB = 5,
  preview = true 
}: AssetUploaderProps) {
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
  const [dragging, setDragging] = React.useState(false);
  
  React.useEffect(() => {
    if (value && typeof value === 'object' && 'url' in value) {
      setPreviewUrl(value.url);
    } else if (typeof value === 'string') {
      setPreviewUrl(value);
    } else {
      setPreviewUrl(null);
    }
  }, [value]);
  
  const handleFileSelect = (file: File | null) => {
    if (!file) {
      onChange(null);
      setPreviewUrl(null);
      return;
    }
    
    if (!validateFileType(file, [accept.split('/')[0]])) {
      alert(`Please select a valid file type: ${accept}`);
      return;
    }
    
    if (!validateFileSize(file, maxSizeMB)) {
      alert(`File size must be less than ${maxSizeMB}MB`);
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const asset: Asset = {
        id: `asset_${Date.now()}`,
        type: accept.startsWith('image') ? 'logo' : 'signature',
        name: file.name,
        url: e.target?.result as string,
        file,
        createdAt: new Date().toISOString(),
      };
      onChange(asset);
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
  };
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    handleFileSelect(file);
  };
  
  const handleRemove = () => {
    onChange(null);
    setPreviewUrl(null);
  };
  
  const isAsset = value && typeof value === 'object' && 'url' in value;
  
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div
        className={cn(
          'relative border-2 border-dashed rounded-lg p-6 transition-colors',
          dragging ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept={accept}
          onChange={handleInputChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          id={`${label.toLowerCase().replace(/\s+/g, '-')}-upload`}
        />
        
        {previewUrl && preview ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative h-20 w-20 rounded-lg overflow-hidden border">
                  <img src={previewUrl} alt="Preview" className="h-full w-full object-cover" />
                </div>
                <div>
                  <p className="font-medium text-sm">{isAsset && 'name' in value ? (value as Asset).name : 'Uploaded file'}</p>
                  <p className="text-xs text-muted-foreground">Ready to use</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={handleRemove}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 text-center">
            <div className={cn('p-3 rounded-full', dragging ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground')}>
              <Upload className="h-8 w-8" />
            </div>
            <div>
              <p className="font-medium">Drag & drop or click to upload</p>
              <p className="text-sm text-muted-foreground">
                {accept.startsWith('image') ? 'PNG, JPG, SVG up to ' : 'File up to '}
                {maxSizeMB}MB
              </p>
            </div>
          </div>
        )}
        
        <label htmlFor={`${label.toLowerCase().replace(/\s+/g, '-')}-upload`} className="absolute inset-0 cursor-pointer" />
      </div>
    </div>
  );
}

function validateFileType(file: File, allowedTypes: string[]): boolean {
  return allowedTypes.some(type => file.type.startsWith(type));
}

function validateFileSize(file: File, maxSizeMB: number): boolean {
  return file.size <= maxSizeMB * 1024 * 1024;
}

export function AssetGallery({ assets, onSelect, selectedId, type }: { 
  assets: Asset[]; 
  onSelect: (asset: Asset) => void;
  selectedId?: string;
  type: 'logo' | 'signature' | 'stamp';
}) {
  const filteredAssets = assets.filter(a => a.type === type);
  
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium text-foreground capitalize">{type}s</h4>
      <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredAssets.map((asset) => (
          <button
            key={asset.id}
            onClick={() => onSelect(asset)}
            className={cn(
              'relative aspect-square rounded-lg border overflow-hidden transition-all',
              selectedId === asset.id ? 'border-primary ring-2 ring-primary' : 'border-border hover:border-primary/50'
            )}
          >
            <img src={asset.url} alt={asset.name} className="h-full w-full object-cover" />
            {selectedId === asset.id && (
              <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                <svg className="h-6 w-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}