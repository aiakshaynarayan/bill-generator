'use client';

import React from 'react';
import { FieldConfig, FormData } from '@/types';
import { Input, Select, Button } from '@/components/ui';
import { cn } from '@/lib/utils';
import { useFormContext, Controller } from 'react-hook-form';
import { Plus, Trash2, GripVertical } from 'lucide-react';

interface LineItemField extends FieldConfig {
  compute?: (values: FormData) => any;
}

interface LineItemsTableProps {
  fields: LineItemField[];
  addButtonLabel?: string;
  minItems?: number;
  maxItems?: number;
}

export function LineItemsTable({ fields, addButtonLabel = 'Add Item', minItems = 0, maxItems = 50 }: LineItemsTableProps) {
  const { control, watch, formState: { errors }, setValue, trigger } = useFormContext();
  const items = watch('items') || [];
  const itemErrors = errors.items;
  
  const handleAddItem = () => {
    if (items.length >= maxItems) return;
    const newItem: FormData = {};
    fields.forEach(field => {
      newItem[field.name] = field.defaultValue ?? '';
    });
    setValue('items', [...items, newItem], { shouldValidate: true });
  };
  
  const handleRemoveItem = (index: number) => {
    if (items.length <= minItems) return;
    const newItems = items.filter((_, i) => i !== index);
    setValue('items', newItems, { shouldValidate: true });
  };
  
  const handleMoveItem = (fromIndex: number, toIndex: number) => {
    const newItems = [...items];
    const [removed] = newItems.splice(fromIndex, 1);
    newItems.splice(toIndex, 0, removed);
    setValue('items', newItems, { shouldValidate: true });
  };
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-foreground">Line Items</h4>
        {items.length < maxItems && (
          <Button variant="outline" size="sm" onClick={handleAddItem} className="gap-1">
            <Plus className="h-4 w-4" />
            {addButtonLabel}
          </Button>
        )}
      </div>
      
      {items.length === 0 && (
        <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
          No items added yet. Click "{addButtonLabel}" to add your first item.
        </div>
      )}
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {fields.map((field) => (
                <th key={field.name} className="text-left p-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {field.label}
                </th>
              ))}
              <th className="text-right p-3 text-xs font-medium text-muted-foreground uppercase tracking-wider w-16">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index} className="border-b border-border/50 hover:bg-muted/50">
                {fields.map((field) => (
                  <td key={field.name} className="p-3 align-top">
                    <Controller
                      name={`items.${index}.${field.name}`}
                      control={control}
                      rules={{
                        required: field.required ? 'This field is required' : undefined,
                        min: field.validation?.min,
                        max: field.validation?.max,
                        pattern: field.validation?.pattern,
                        validate: field.validation?.custom ? (value) => field.validation.custom!(value, item) : undefined,
                      }}
                      render={({ field: controllerField }) => {
                        const error = itemErrors?.[index]?.[field.name]?.message;
                        
                        switch (field.type) {
                          case 'select':
                            return (
                              <Select
                                value={controllerField.value}
                                onValueChange={(value) => {
                                  controllerField.onChange(value);
                                  if (field.compute) {
                                    const computed = field.compute({ ...item, [field.name]: value });
                                    Object.entries(computed).forEach(([key, val]) => {
                                      setValue(`items.${index}.${key}`, val);
                                    });
                                  }
                                }}
                                options={field.options || []}
                                placeholder={field.placeholder}
                                error={error}
                                className="w-full"
                              />
                            );
                          case 'number':
                          case 'currency':
                          case 'percentage':
                            return (
                              <Input
                                type="number"
                                value={controllerField.value}
                                onChange={(e) => {
                                  const val = e.target.value ? parseFloat(e.target.value) : '';
                                  controllerField.onChange(val);
                                  if (field.compute) {
                                    const computed = field.compute({ ...item, [field.name]: val });
                                    Object.entries(computed).forEach(([key, val]) => {
                                      setValue(`items.${index}.${key}`, val);
                                    });
                                  }
                                }}
                                step={field.type === 'percentage' ? '0.1' : field.type === 'currency' ? '0.01' : '1'}
                                min={field.validation?.min}
                                max={field.validation?.max}
                                placeholder={field.placeholder}
                                error={error}
                                className="w-full"
                              />
                            );
                          case 'textarea':
                            return (
                              <Controller
                                name={`items.${index}.${field.name}`}
                                control={control}
                                render={({ field: controllerField }) => (
                                  <Textarea
                                    {...controllerField}
                                    placeholder={field.placeholder}
                                    rows={2}
                                    error={error}
                                    className="w-full"
                                  />
                                )}
                              />
                            );
                          default:
                            return (
                              <Input
                                {...controllerField}
                                type={field.type}
                                placeholder={field.placeholder}
                                error={error}
                                className="w-full"
                              />
                            );
                        }
                      }}
                    />
                  </td>
                ))}
                <td className="p-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => index > 0 && handleMoveItem(index, index - 1)}
                        disabled={index === 0}
                        className="p-1 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
                        aria-label="Move up"
                      >
                        <GripVertical className="h-4 w-4" />
                      </button>
                    )}
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => index < items.length - 1 && handleMoveItem(index, index + 1)}
                        disabled={index === items.length - 1}
                        className="p-1 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
                        aria-label="Move down"
                      >
                        <GripVertical className="h-4 w-4 rotate-180" />
                      </button>
                    )}
                    {items.length > minItems && (
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(index)}
                        className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}