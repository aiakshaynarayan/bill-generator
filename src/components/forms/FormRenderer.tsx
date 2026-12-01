'use client';

import React from 'react';
import { FieldConfig, FormSection } from '@/types';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { Label } from '@/components/ui/Label';
import { cn } from '@/lib/utils';
import { useFormContext, Controller } from 'react-hook-form';

interface FormFieldProps {
  field: FieldConfig;
  watch?: any;
  setValue?: any;
}

export function FormField({ field, watch, setValue }: FormFieldProps) {
  const { control, register, formState: { errors }, setValue: formSetValue } = useFormContext();
  const watchedValues = watch();
  const value = watchedValues[field.name];
  
  const isHidden = field.dependsOn?.some(dep => {
    const depValue = watchedValues[dep.field];
    return depValue !== dep.value;
  }) ?? false;
  
  if (field.hidden || isHidden) {
    return null;
  }
  
  const error = errors[field.name]?.message;
  
  const handleChange = (newValue: any) => {
    const setter = setValue || formSetValue;
    setter(field.name, newValue, { shouldValidate: true, shouldDirty: true });
    
    if (field.compute) {
      const computedValue = field.compute(watchedValues);
      if (computedValue !== undefined) {
        setter(field.name, computedValue, { shouldValidate: true, shouldDirty: true });
      }
    }
  };
  
  const renderInput = () => {
    switch (field.type) {
      case 'textarea':
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: controllerField }) => (
              <Textarea
                {...controllerField}
                placeholder={field.placeholder}
                rows={3}
                error={error}
                helperText={field.helperText}
                onChange={(e) => handleChange(e.target.value)}
              />
            )}
          />
        );
      
      case 'select':
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: controllerField }) => (
              <Select
                {...controllerField}
                options={field.options || []}
                placeholder={field.placeholder}
                error={error}
                helperText={field.helperText}
                onValueChange={(value) => handleChange(value)}
              />
            )}
          />
        );
      
      case 'checkbox':
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: controllerField }) => (
              <Checkbox
                {...controllerField}
                label={field.label}
                description={field.helperText}
                checked={controllerField.value}
                onCheckedChange={(checked) => handleChange(checked)}
              />
            )}
          />
        );
      
      case 'radio':
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: controllerField }) => (
              <RadioGroup
                label={field.label}
                options={field.options || []}
                value={controllerField.value}
                onValueChange={(value) => handleChange(value)}
                direction={field.row ? 'horizontal' : 'vertical'}
              />
            )}
          />
        );
      
      case 'number':
      case 'currency':
      case 'percentage':
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: controllerField }) => (
              <Input
                type="number"
                {...controllerField}
                placeholder={field.placeholder}
                step={field.type === 'percentage' ? '0.1' : field.type === 'currency' ? '0.01' : '1'}
                min={field.validation?.min}
                max={field.validation?.max}
                error={error}
                helperText={field.helperText}
                onChange={(e) => handleChange(e.target.value ? parseFloat(e.target.value) : '')}
              />
            )}
          />
        );
      
      case 'date':
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: controllerField }) => (
              <Input
                type="date"
                {...controllerField}
                placeholder={field.placeholder}
                error={error}
                helperText={field.helperText}
                onChange={(e) => handleChange(e.target.value)}
              />
            )}
          />
        );
      
      case 'time':
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: controllerField }) => (
              <Input
                type="time"
                {...controllerField}
                placeholder={field.placeholder}
                error={error}
                helperText={field.helperText}
                onChange={(e) => handleChange(e.target.value)}
              />
            )}
          />
        );
      
      case 'datetime-local':
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: controllerField }) => (
              <Input
                type="datetime-local"
                {...controllerField}
                placeholder={field.placeholder}
                error={error}
                helperText={field.helperText}
                onChange={(e) => handleChange(e.target.value)}
              />
            )}
          />
        );
      
      case 'file':
      case 'image':
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: controllerField }) => (
              <div className="space-y-2">
                <input
                  type="file"
                  accept={field.type === 'image' ? 'image/*' : '*/*'}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    handleChange(file);
                    controllerField.onChange(file);
                  }}
                  className="text-sm"
                />
                {controllerField.value && (
                  <div className="flex items-center gap-2">
                    {field.type === 'image' && (
                      <img 
                        src={URL.createObjectURL(controllerField.value)} 
                        alt="Preview" 
                        className="h-16 w-auto rounded border"
                      />
                    )}
                    <span className="text-sm text-muted-foreground">{controllerField.value.name}</span>
                    <button
                      type="button"
                      onClick={() => handleChange(null)}
                      className="text-sm text-destructive hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
                {error && <p className="text-sm text-destructive">{error}</p>}
                {field.helperText && !error && <p className="text-sm text-muted-foreground">{field.helperText}</p>}
              </div>
            )}
          />
        );
      
      case 'readonly':
        return (
          <div className="flex h-10 items-center px-3 bg-muted rounded-md text-sm text-muted-foreground">
            {value || field.placeholder || '-'}
          </div>
        );
      
      default:
        return (
          <Controller
            name={field.name}
            control={control}
            render={({ field: controllerField }) => (
              <Input
                {...controllerField}
                type={field.type}
                placeholder={field.placeholder}
                error={error}
                helperText={field.helperText}
                onChange={(e) => handleChange(e.target.value)}
              />
            )}
          />
        );
    }
  };
  
  return (
    <div className={cn('space-y-2', field.gridCol && `col-span-${field.gridCol}`)}>
      {(field.label || field.type === 'radio') && field.type !== 'checkbox' && (
        <Label htmlFor={field.name}>{field.label}</Label>
      )}
      {renderInput()}
    </div>
  );
}

export function FormSectionRenderer({ section, watch, setValue }: { section: FormSection; watch: any; setValue: any }) {
  const fields = section.fields.filter(f => !f.hidden);
  if (fields.length === 0) return null;
  
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-semibold text-foreground">{section.title}</h3>
        {section.description && <span className="text-sm text-muted-foreground">{section.description}</span>}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {fields.map((field) => (
          <FormField key={field.name} field={field} watch={watch} setValue={setValue} />
        ))}
      </div>
    </div>
  );
}

export function AccordionFormSection({ section, watch, setValue }: { section: FormSection; watch: any; setValue: any }) {
  const fields = section.fields.filter(f => !f.hidden);
  if (fields.length === 0) return null;
  
  return (
    <AccordionItem value={section.id}>
      <AccordionTrigger>
        <div className="flex items-center gap-2">
          {section.icon && <span className="text-lg">{section.icon}</span>}
          <span className="font-medium">{section.title}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <FormSectionRenderer section={section} watch={watch} setValue={setValue} />
      </AccordionContent>
    </AccordionItem>
  );
}