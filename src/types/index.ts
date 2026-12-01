export type FieldType = 
  | 'text' 
  | 'textarea' 
  | 'number' 
  | 'date' 
  | 'time' 
  | 'datetime-local'
  | 'select' 
  | 'multiselect'
  | 'checkbox' 
  | 'radio' 
  | 'file' 
  | 'image' 
  | 'currency' 
  | 'percentage'
  | 'email' 
  | 'tel' 
  | 'url'
  | 'readonly'
  | 'hidden';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  defaultValue?: any;
  options?: SelectOption[];
  validation?: {
    min?: number;
    max?: number;
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    custom?: (value: any, allValues: Record<string, any>) => string | undefined;
  };
  dependsOn?: {
    field: string;
    value: any;
  }[];
  gridCol?: number;
  row?: boolean;
  helperText?: string;
  compute?: (values: Record<string, any>) => any;
  section?: string;
  hidden?: boolean;
}

export interface FormSection {
  id: string;
  title: string;
  description?: string;
  icon?: string;
  fields: FieldConfig[];
  collapsible?: boolean;
  defaultOpen?: boolean;
}

export interface TemplateVariant {
  id: string;
  name: string;
  description: string;
  thumbnail?: string;
  paperFormat: 'A4' | 'A5' | 'thermal-80mm' | 'compact-slip';
  previewComponent: string;
}

export interface TemplateCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  templates: string[];
}

export interface Template {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  category: string;
  categoryId: string;
  tags: string[];
  icon: string;
  variants: TemplateVariant[];
  defaultVariant: string;
  sections: FormSection[];
  supportsBulk: boolean;
  supportsRecurring: boolean;
  maxBulkItems?: number;
  maxRecurringMonths?: number;
  creditCost: number;
  isNew?: boolean;
  isPopular?: boolean;
  seo?: {
    title: string;
    description: string;
    keywords: string[];
    faqs: { question: string; answer: string }[];
  };
}

export interface FormData {
  [key: string]: any;
}

export interface BulkItemData {
  [key: string]: any;
}

export interface RecurringConfig {
  fromDate: string;
  toDate: string;
  frequency: 'monthly' | 'quarterly' | 'half-yearly' | 'yearly';
  exportFormat: 'combined-pdf' | 'zip';
}

export interface CreditWallet {
  balance: number;
  freeCreditsUsed: boolean;
  transactions: CreditTransaction[];
}

export interface CreditTransaction {
  id: string;
  type: 'purchase' | 'usage' | 'refund' | 'bonus';
  amount: number;
  credits: number;
  description: string;
  date: string;
  referenceId?: string;
}

export interface SavedProfile {
  id: string;
  name: string;
  type: 'company' | 'personal';
  data: FormData;
  createdAt: string;
  updatedAt: string;
}

export interface Asset {
  id: string;
  type: 'logo' | 'signature' | 'stamp';
  name: string;
  url: string;
  file?: File;
  createdAt: string;
}

export interface PaperFormat {
  id: string;
  name: string;
  width: number;
  height: number;
  unit: 'mm' | 'in';
  cssClass: string;
}

export const PAPER_FORMATS: PaperFormat[] = [
  { id: 'A4', name: 'A4 (210 × 297 mm)', width: 210, height: 297, unit: 'mm', cssClass: 'paper-a4' },
  { id: 'A5', name: 'A5 (148 × 210 mm)', width: 148, height: 210, unit: 'mm', cssClass: 'paper-a5' },
  { id: 'thermal-80mm', name: 'Thermal 80mm', width: 80, height: 297, unit: 'mm', cssClass: 'paper-thermal' },
  { id: 'compact-slip', name: 'Compact Slip', width: 100, height: 180, unit: 'mm', cssClass: 'paper-compact' },
];

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', locale: 'en-IN' },
  { code: 'USD', symbol: '$', name: 'US Dollar', locale: 'en-US' },
  { code: 'EUR', symbol: '€', name: 'Euro', locale: 'de-DE' },
  { code: 'GBP', symbol: '£', name: 'British Pound', locale: 'en-GB' },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', locale: 'ar-AE' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', locale: 'en-SG' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', locale: 'en-CA' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', locale: 'en-AU' },
];

export const GST_RATES = [0, 5, 12, 18, 28];
export const GST_TYPES = ['none', 'cgst-sgst', 'igst', 'vat'] as const;
export type GSTType = typeof GST_TYPES[number];

export const PAYMENT_MODES = [
  'Cash', 'UPI', 'Credit Card', 'Debit Card', 'Net Banking', 
  'Cheque', 'Bank Transfer', 'Wallet', 'Fleet Card', 'Other'
];

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli',
  'Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep',
  'Puducherry'
];

export function formatCurrency(amount: number, currencyCode: string = 'INR'): string {
  const currency = CURRENCIES.find(c => c.code === currencyCode) || CURRENCIES[0];
  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(num: number, currencyCode: string = 'INR'): string {
  const currency = CURRENCIES.find(c => c.code === currencyCode) || CURRENCIES[0];
  return new Intl.NumberFormat(currency.locale).format(num);
}

export function parseNumber(value: string): number {
  return parseFloat(value.replace(/[^\d.-]/g, '')) || 0;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function formatDate(date: string | Date, format: 'short' | 'long' | 'iso' = 'short'): string {
  const d = new Date(date);
  if (format === 'iso') return d.toISOString().split('T')[0];
  if (format === 'long') {
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function formatTime(time: string): string {
  if (!time) return '';
  const [hours, minutes] = time.split(':');
  const h = parseInt(hours);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}