'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: 'single' | 'multiple';
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
}

const AccordionContext = React.createContext<{ type: 'single' | 'multiple'; value: string[]; onItemClick: (value: string) => void } | null>(null);

export function Accordion({ type = 'single', defaultValue = [], onValueChange, children, className, ...props }: AccordionProps) {
  const initialValue = Array.isArray(defaultValue) ? defaultValue : [defaultValue].filter(Boolean);
  const [value, setValue] = React.useState<string[]>(initialValue);
  
  const handleItemClick = (itemValue: string) => {
    let newValue: string[];
    if (type === 'single') {
      newValue = value.includes(itemValue) ? [] : [itemValue];
    } else {
      newValue = value.includes(itemValue) 
        ? value.filter(v => v !== itemValue) 
        : [...value, itemValue];
    }
    setValue(newValue);
    onValueChange?.(type === 'single' ? newValue[0] : newValue);
  };
  
  return (
    <AccordionContext.Provider value={{ type, value, onItemClick: handleItemClick }}>
      <div className={cn('w-full', className)} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, value, children, ...props }, ref) => {
    const context = React.useContext(AccordionContext);
    if (!context) throw new Error('AccordionItem must be used within Accordion');
    
    const isOpen = context.value.includes(value);
    
    return (
      <div ref={ref} className={cn('border rounded-lg', className)} {...props}>
        {React.Children.map(children, child => 
          React.isValidElement(child) && (child.type === AccordionTrigger || child.type === AccordionContent)
            ? React.cloneElement(child, { value, isOpen, onClick: () => context.onItemClick(value) })
            : child
        )}
      </div>
    );
  }
);
AccordionItem.displayName = 'AccordionItem';

interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  isOpen: boolean;
  onClick: () => void;
}

export const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, value, isOpen, onClick, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        onClick={onClick}
        className={cn(
          'flex flex-1 items-center justify-between py-4 px-5 text-left font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180',
          className
        )}
        {...props}
      >
        {children}
        <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" />
      </button>
    );
  }
);
AccordionTrigger.displayName = 'AccordionTrigger';

interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  isOpen: boolean;
}

export const AccordionContent = React.forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, value, isOpen, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'overflow-hidden text-sm transition-all duration-200',
          isOpen ? 'pb-4 pt-0' : 'pb-0 pt-0'
        )}
        {...props}
      >
        <div className={cn('px-5', className)}>
          {children}
        </div>
      </div>
    );
  }
);
AccordionContent.displayName = 'AccordionContent';