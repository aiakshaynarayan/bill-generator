'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Circle } from 'lucide-react';

interface RadioGroupProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  label?: string;
  options: Array<{ value: string; label: string; description?: string; disabled?: boolean }>;
  direction?: 'horizontal' | 'vertical';
}

export const RadioGroup = React.forwardRef<HTMLFieldSetElement, RadioGroupProps>(
  ({ className, label, options, direction = 'vertical', id, ...props }, ref) => {
    const groupId = id || label?.toLowerCase().replace(/\s+/g, '-');
    
    return (
      <fieldset ref={ref} id={groupId} className={cn('space-y-3', className)} {...props}>
        {label && (
          <legend className="text-sm font-medium text-foreground">{label}</legend>
        )}
        <div className={cn(
          'space-y-2',
          direction === 'horizontal' && 'flex flex-wrap gap-4'
        )}>
          {options.map((option) => (
            <div key={option.value} className={cn(
              'flex items-center space-x-2',
              direction === 'horizontal' && 'space-x-2'
            )}>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name={groupId}
                  value={option.value}
                  disabled={option.disabled}
                  className={cn(
                    'h-4 w-4 shrink-0 rounded-full border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
                  )}
                />
                <div className="flex items-center space-x-2">
                  <div className="relative h-4 w-4 rounded-full border border-input">
                    <Circle className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 text-primary opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{option.label}</span>
                </div>
              </label>
              {option.description && (
                <p className="text-sm text-muted-foreground ml-6">{option.description}</p>
              )}
            </div>
          ))}
        </div>
      </fieldset>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';