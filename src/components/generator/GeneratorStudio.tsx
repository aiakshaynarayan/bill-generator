'use client';

import React, { useState, useEffect } from 'react';
import { useForm, Controller, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/Accordion';
import { Badge } from '@/components/ui/Badge';
import { Separator } from '@/components/ui/Separator';
import { Toast, ToastContainer } from '@/components/ui/Toast';
import { Modal, ConfirmModal } from '@/components/ui/Modal';
import { PreviewCanvas, PaperFormatSelector, ZoomControls } from '@/components/preview/PreviewCanvas';
import { FormSectionRenderer, AccordionFormSection, LineItemsTable } from '@/components/forms/FormRenderer';
import { AssetUploader } from '@/components/forms/AssetUploader';
import { useApp } from '@/hooks/useApp';
import { getTemplateBySlug, allTemplates } from '@/lib/template-registry';
import { Template, FormData, FormSection, PaperFormat, PAPER_FORMATS, calculateTotals, formatCurrency, numberToWords, formatDate, GSTType } from '@/types';
import { 
  Download, Print, Save, Plus, RotateCcw, 
  ChevronLeft, ChevronRight, Settings, 
  FileText, Zap, Package, Star,
  Loader2, CheckCircle, AlertCircle, Star as StarIcon
} from 'lucide-react';

const generateSchema = (sections: FormSection[]) => {
  const shape: Record<string, any> = {};
  sections.forEach(section => {
    section.fields.forEach(field => {
      if (field.type === 'hidden') return;
      let validator: any = z.any();
      if (field.required) {
        if (field.type === 'checkbox') {
          validator = z.boolean().refine(v => v === true, 'Required');
        } else {
          validator = z.string().min(1, 'Required');
        }
      } else {
        validator = z.any().optional();
      }
      if (field.validation?.min !== undefined) validator = validator.min(field.validation.min);
      if (field.validation?.max !== undefined) validator = validator.max(field.validation.max);
      if (field.validation?.pattern) validator = validator.regex(new RegExp(field.validation.pattern));
      shape[field.name] = validator;
    });
  });
  
  shape.items = z.array(z.record(z.any())).optional();
  return z.object(shape);
};

export function GeneratorStudio() {
  const { 
    currentTemplate, 
    setCurrentTemplate, 
    creditWallet, 
    consumeCredits, 
    checkDownloadPermission,
    draftData,
    saveDraft,
    loadDraft,
    assets,
    savedProfiles,
    refreshAssets,
    refreshProfiles,
  } = useApp();
  
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [paperFormat, setPaperFormat] = useState<PaperFormat>(PAPER_FORMATS[0]);
  const [zoom, setZoom] = useState(1);
  const [watermark, setWatermark] = useState(true);
  const [showWatermark, setShowWatermark] = useState(true);
  const [toasts, setToasts] = useState<Array<{id: string, title: string, description?: string, variant?: 'default' | 'success' | 'destructive' | 'warning'}>>([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<number | null>(null);
  const [bulkMode, setBulkMode] = useState(false);
  const [recurringConfig, setRecurringConfig] = useState<{fromDate: string; toDate: string; frequency: 'monthly' | 'quarterly' | 'half-yearly' | 'yearly'; exportFormat: 'combined-pdf' | 'zip'}>({
    fromDate: '',
    toDate: '',
    frequency: 'monthly',
    exportFormat: 'combined-pdf',
  });
  
  const template = currentTemplate;
  if (!template) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center">
          <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Select a Template</h2>
          <p className="text-muted-foreground mb-6">Choose from 30+ professional templates to get started</p>
          <Button asChild>
            <a href="#templates">Browse Templates</a>
          </Button>
        </div>
      </div>
    );
  }
  
  const schema = generateSchema(template.sections);
  type FormValues = z.infer<typeof schema>;
  
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: draftData || {},
    mode: 'onChange',
  });
  
  const { watch, setValue, handleSubmit, formState: { errors, isSubmitting, isValid } } = form;
  const formValues = watch();
  
  useEffect(() => {
    if (template) {
      const saved = loadDraft(template.slug);
      if (saved && Object.keys(saved).length > 0) {
        form.reset(saved);
      }
    }
  }, [template?.slug]);
  
  useEffect(() => {
    if (template) {
      const timeout = setTimeout(() => {
        saveDraft(template.slug, formValues);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [formValues, template?.slug]);
  
  const addToast = (toast: Omit<typeof toasts[0], 'id'>) => {
    const id = `toast_${Date.now()}`;
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => removeToast(id), 5000);
  };
  
  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };
  
  const permission = checkDownloadPermission(template);
  
  const handleDownload = async () => {
    if (!permission.allowed) {
      addToast({ title: 'Insufficient Credits', description: permission.reason, variant: 'destructive' });
      return;
    }
    
    const success = consumeCredits(template);
    if (success) {
      setShowWatermark(false);
      addToast({ title: 'Success', description: 'PDF downloaded successfully', variant: 'success' });
      setTimeout(() => setShowWatermark(true), 2000);
    }
  };
  
  const handlePrint = () => {
    window.print();
  };
  
  const handleSaveProfile = () => {
    const name = prompt('Enter profile name:');
    if (name) {
      addToast({ title: 'Saved', description: `Profile "${name}" saved`, variant: 'success' });
    }
  };
  
  const handleNewInvoice = () => {
    form.reset({});
    setValue('items', []);
  };
  
  const handleLoadProfile = (profile: any) => {
    form.reset(profile.data);
    addToast({ title: 'Loaded', description: `Profile "${profile.name}" loaded`, variant: 'success' });
  };
  
  const computeItemTotals = (values: FormData) => {
    const items = values.items || [];
    return items.map((item: any) => {
      const qty = parseFloat(item.quantity) || 0;
      const rate = parseFloat(item.rate) || 0;
      const tax = parseFloat(item.taxPercent) || 0;
      const discount = parseFloat(item.discount) || 0;
      const base = qty * rate;
      const discAmt = base * (discount / 100);
      const taxable = base - discAmt;
      const taxAmt = taxable * (tax / 100);
      return { ...item, baseAmount: base, discountAmount: discAmt, taxableAmount: taxable, taxAmount: taxAmt, total: taxable + taxAmt };
    });
  };
  
  const totals = calculateTotals(
    (formValues.items || []).map((item: any) => ({
      quantity: parseFloat(item.quantity) || 0,
      rate: parseFloat(item.rate) || 0,
      taxPercent: parseFloat(item.taxPercent) || 0,
      discount: parseFloat(item.discount) || 0,
    })),
    parseFloat(formValues.discountPercent) || 0,
    parseFloat(formValues.shippingAmount) || 0,
    formValues.gstType as GSTType || 'cgst-sgst'
  );
  
  const renderPreview = () => {
    if (!template) return null;
    
    return (
      <div className="font-sans text-sm" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
        <div className="mb-6 pb-4 border-b-2">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl">
                INV
              </div>
              <div>
                <h1 className="text-2xl font-bold">{formValues.companyName || template.name}</h1>
                <p className="text-muted-foreground text-sm">Professional Invoice</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Invoice</p>
              <p className="text-2xl font-bold text-primary">{formValues.invoiceNumber || 'INV-001'}</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-muted/50 p-4 rounded">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">From</p>
            <p className="font-semibold">{formValues.companyName || 'Your Company'}</p>
            <p className="text-sm text-muted-foreground whitespace-pre-line">{formValues.companyAddress}</p>
            <p className="text-sm text-muted-foreground">{formValues.companyEmail}</p>
            <p className="text-sm text-muted-foreground">{formValues.companyPhone}</p>
          </div>
          <div className="bg-muted/50 p-4 rounded">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Bill To</p>
            <p className="font-semibold">{formValues.clientName || 'Client Name'}</p>
            <p className="text-sm text-muted-foreground whitespace-pre-line">{formValues.clientAddress}</p>
            <p className="text-sm text-muted-foreground">{formValues.clientEmail}</p>
            <p className="text-sm text-muted-foreground">{formValues.clientPhone}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-muted/50 p-4 rounded">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Invoice Date</p>
            <p className="font-semibold">{formValues.invoiceDate ? formatDate(formValues.invoiceDate) : '—'}</p>
          </div>
          <div className="bg-muted/50 p-4 rounded">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Due Date</p>
            <p className="font-semibold">{formValues.dueDate ? formatDate(formValues.dueDate) : '—'}</p>
          </div>
        </div>
        
        <table className="w-full mb-6">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider w-1/2">Description</th>
              <th className="text-center p-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Qty</th>
              <th className="text-right p-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Rate</th>
              <th className="text-center p-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tax%</th>
              <th className="text-right p-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Amount</th>
            </tr>
          </thead>
          <tbody>
            {(formValues.items || []).map((item: any, index: number) => (
              <tr key={index} className="border-b border-border/50">
                <td className="p-3">
                  <p className="font-medium">{item.description}</p>
                  {item.hsnCode && <p className="text-xs text-muted-foreground">HSN: {item.hsnCode}</p>}
                </td>
                <td className="p-3 text-center">{item.quantity}</td>
                <td className="p-3 text-right">{formatCurrency(parseFloat(item.rate) || 0, formValues.currency || 'INR')}</td>
                <td className="p-3 text-center">{item.taxPercent || 0}%</td>
                <td className="p-3 text-right font-medium">
                  {formatCurrency(
                    ((parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0)) * (1 + ((parseFloat(item.taxPercent) || 0) / 100)),
                    formValues.currency || 'INR'
                  )}
                </td>
              </tr>
            ))}
            {(formValues.items || []).length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-8 text-muted-foreground">No items added</td>
              </tr>
            )}
          </tbody>
        </table>
        
        <div className="w-full max-w-xs ml-auto space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">{formatCurrency(totals.subtotal, formValues.currency || 'INR')}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax Total</span>
            <span className="font-medium">{formatCurrency(totals.totalTax, formValues.currency || 'INR')}</span>
          </div>
          {totals.totalDiscount > 0 && (
            <div className="flex justify-between text-sm text-destructive">
              <span>Discount</span>
              <span>-{formatCurrency(totals.totalDiscount, formValues.currency || 'INR')}</span>
            </div>
          )}
          {totals.shipping > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>{formatCurrency(totals.shipping, formValues.currency || 'INR')}</span>
            </div>
          )}
          <div className="border-t border-primary pt-2 flex justify-between text-lg font-bold text-primary">
            <span>Total</span>
            <span>{formatCurrency(totals.grandTotal, formValues.currency || 'INR')}</span>
          </div>
        </div>
        
        {formValues.notes && (
          <div className="mt-6 pt-4 border-t border-dashed">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Notes</p>
            <p className="text-sm text-muted-foreground">{formValues.notes}</p>
          </div>
        )}
      </div>
    );
  };
  
  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <aside className="w-full md:w-3/5 lg:w-4/7 border-r bg-background overflow-y-auto">
        <div className="p-4 border-b sticky top-0 bg-background/95 backdrop-blur z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">{template.category}</Badge>
            <h2 className="font-semibold">{template.name}</h2>
            {template.isPopular && <Badge variant="default" className="text-xs"><StarIcon className="h-2.5 w-2.5 mr-1" />Popular</Badge>}
            {template.isNew && <Badge variant="destructive" className="text-xs"><Zap className="h-2.5 w-2.5 mr-1" />New</Badge>}
          </div>
          <div className="flex items-center gap-2">
            <PaperFormatSelector formats={template.variants.map(v => v.paperFormat).filter((v, i, a) => a.indexOf(v) === i).map(id => PAPER_FORMATS.find(f => f.id === id)!).filter(Boolean) as PaperFormat[]} selectedFormat={paperFormat} onFormatChange={setPaperFormat} />
            <ZoomControls zoom={zoom} onZoomChange={setZoom} />
          </div>
        </div>
        
        <div className="p-4 border-b sticky top-16 bg-background/95 backdrop-blur z-10 flex flex-wrap items-center gap-2">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
            <TabsList className="h-8 w-full">
              <TabsTrigger value="edit" className="flex-1">Edit Details</TabsTrigger>
              <TabsTrigger value="preview" className="flex-1">Live Preview</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center gap-2 ml-auto">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={showWatermark} onChange={(e) => setShowWatermark(e.target.checked)} className="h-4 w-4" />
              Watermark
            </label>
          </div>
        </div>
        
        <FormProvider {...form}>
          <form onSubmit={handleSubmit(handleDownload)} className="p-4 space-y-6">
            <Accordion type="multiple" defaultValue={template.sections.map(s => s.id)}>
              {template.sections.map(section => (
                <AccordionFormSection key={section.id} section={section} watch={watch} setValue={setValue} />
              ))}
              
              {template.supportsBulk && (
                <AccordionItem value="bulk">
                  <AccordionTrigger>Bulk Generation (up to {template.maxBulkItems} items)</AccordionTrigger>
                  <AccordionContent>
                    <div className="p-4 border rounded-lg bg-muted/30">
                      <label className="flex items-center gap-2 mb-4">
                        <input type="checkbox" checked={bulkMode} onChange={(e) => setBulkMode(e.target.checked)} className="h-4 w-4" />
                        <span className="font-medium">Enable Bulk Mode</span>
                      </label>
                      {bulkMode && (
                        <LineItemsTable
                          fields={[
                            { name: 'date', label: 'Date', type: 'date', required: true },
                            { name: 'time', label: 'Time', type: 'time' },
                            { name: 'receiptNo', label: 'Receipt No.', type: 'text', required: true },
                            { name: 'amount', label: 'Amount', type: 'currency', required: true },
                          ]}
                          addButtonLabel="Add Bulk Item"
                          maxItems={template.maxBulkItems || 10}
                        />
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )}
              
              {template.supportsRecurring && (
                <AccordionItem value="recurring">
                  <AccordionTrigger>Recurring / Multi-Period (up to {template.maxRecurringMonths} months)</AccordionTrigger>
                  <AccordionContent>
                    <div className="p-4 border rounded-lg bg-muted/30 grid gap-4 md:grid-cols-4">
                      <input 
                        type="date" 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        label="From Date"
                        value={recurringConfig.fromDate} 
                        onChange={(e) => setRecurringConfig({...recurringConfig, fromDate: e.target.value})} 
                      />
                      <input 
                        type="date" 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        label="To Date"
                        value={recurringConfig.toDate} 
                        onChange={(e) => setRecurringConfig({...recurringConfig, toDate: e.target.value})} 
                      />
                      <select 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        label="Frequency" 
                        value={recurringConfig.frequency} 
                        onChange={(e) => setRecurringConfig({...recurringConfig, frequency: e.target.value as any})}
                      >
                        <option value="monthly">Monthly</option>
                        <option value="quarterly">Quarterly</option>
                        <option value="half-yearly">Half-Yearly</option>
                        <option value="yearly">Yearly</option>
                      </select>
                      <select 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        label="Export Format" 
                        value={recurringConfig.exportFormat} 
                        onChange={(e) => setRecurringConfig({...recurringConfig, exportFormat: e.target.value as any})}
                      >
                        <option value="combined-pdf">Combined PDF</option>
                        <option value="zip">ZIP of Individual PDFs</option>
                      </select>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )}
            </Accordion>
            
            <div className="sticky bottom-0 border-t bg-background/95 backdrop-blur p-4 flex flex-wrap gap-3">
              <Button type="submit" className="flex-1 sm:flex-none" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Download className="h-4 w-4 mr-2" />}
                Download PDF {permission.cost === 0 ? '(Free)' : `(${permission.cost} Credit${permission.cost > 1 ? 's' : ''})`}
              </Button>
              <Button type="button" variant="secondary" onClick={handlePrint}>
                <Print className="h-4 w-4 mr-2" />
                Print
              </Button>
              <Button type="button" variant="outline" onClick={handleSaveProfile}>
                <Save className="h-4 w-4 mr-2" />
                Save Profile
              </Button>
              <Button type="button" variant="outline" onClick={handleNewInvoice}>
                <Plus className="h-4 w-4 mr-2" />
                New Invoice
              </Button>
            </div>
          </form>
        </FormProvider>
      </aside>
      
      <main className="flex-1 overflow-y-auto">
        <PreviewCanvas
          paperFormat={paperFormat}
          zoom={zoom}
          setZoom={setZoom}
          watermark={showWatermark && watermark}
          onDownload={handleDownload}
          onPrint={handlePrint}
        >
          {renderPreview()}
        </PreviewCanvas>
      </main>
    </div>
    
    <ToastContainer toasts={toasts.map(t => ({ ...t, onClose: () => removeToast(t.id) }))} />
  );
}
