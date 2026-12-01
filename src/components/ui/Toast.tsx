'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

interface ToastProps {
  title?: string;
  description?: string;
  variant?: 'default' | 'success' | 'destructive' | 'warning';
  onClose: () => void;
  duration?: number;
}

export function Toast({ title, description, variant = 'default', onClose, duration = 5000 }: ToastProps) {
  React.useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);
  
  const variants = {
    default: 'border-l-4 border-primary bg-background',
    success: 'border-l-4 border-emerald-500 bg-emerald-50',
    destructive: 'border-l-4 border-destructive bg-destructive/10',
    warning: 'border-l-4 border-amber-500 bg-amber-50',
  };
  
  const icons = {
    default: <Info className="h-5 w-5 text-primary" />,
    success: <CheckCircle className="h-5 w-5 text-emerald-500" />,
    destructive: <AlertCircle className="h-5 w-5 text-destructive" />,
    warning: <AlertCircle className="h-5 w-5 text-amber-500" />,
  };
  
  return (
    <div className={cn('flex items-start gap-3 p-4 rounded-lg shadow-lg border', variants[variant])} role="alert">
      <div className="flex-shrink-0 mt-0.5">{icons[variant]}</div>
      <div className="flex-1 min-w-0">
        {title && (
          <p className="text-sm font-medium text-foreground">{title}</p>
        )}
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      <button
        onClick={onClose}
        className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Close"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

interface ToastContainerProps {
  toasts: Array<ToastProps & { id: string }>;
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  if (toasts.length === 0) return null;
  
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-80 max-w-[calc(100vw-2rem)]">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} />
      ))}
    </div>
  );
}