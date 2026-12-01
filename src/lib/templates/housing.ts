import { Template, FormSection, TemplateVariant } from '@/types';

const rentReceiptSections: FormSection[] = [
  {
    id: 'period',
    title: 'Period & Currency',
    icon: 'calendar',
    fields: [
      { name: 'currency', label: 'Currency *', type: 'select', required: true, options: [
        { value: 'INR', label: 'INR (₹)' },
        { value: 'USD', label: 'USD ($)' },
      ], defaultValue: 'INR' },
      { name: 'mode', label: 'Generation Mode *', type: 'radio', required: true, options: [
        { value: 'single', label: 'Single Month' },
        { value: 'recurring', label: 'Date Range (Up to 12 Months)' },
      ], defaultValue: 'single' },
      { name: 'singleMonth', label: 'Month', type: 'text', placeholder: 'e.g., January 2024', dependsOn: [{ field: 'mode', value: 'single' }] },
      { name: 'fromDate', label: 'From Date *', type: 'date', dependsOn: [{ field: 'mode', value: 'recurring' }] },
      { name: 'toDate', label: 'To Date *', type: 'date', dependsOn: [{ field: 'mode', value: 'recurring' }] },
      { name: 'frequency', label: 'Frequency *', type: 'select', dependsOn: [{ field: 'mode', value: 'recurring' }], options: [
        { value: 'monthly', label: 'Monthly' },
        { value: 'quarterly', label: 'Quarterly' },
        { value: 'half-yearly', label: 'Half-Yearly' },
        { value: 'yearly', label: 'Yearly' },
      ], defaultValue: 'monthly' },
      { name: 'exportFormat', label: 'Export Format *', type: 'select', dependsOn: [{ field: 'mode', value: 'recurring' }], options: [
        { value: 'combined-pdf', label: 'Single Combined PDF' },
        { value: 'zip', label: 'ZIP of Individual PDFs' },
      ], defaultValue: 'combined-pdf' },
    ],
  },
  {
    id: 'tenant',
    title: 'Tenant & Property',
    icon: 'home',
    fields: [
      { name: 'tenantName', label: 'Tenant / Employee Name *', type: 'text', required: true },
      { name: 'propertyAddress', label: 'Rented Property Full Address *', type: 'textarea', required: true },
      { name: 'rentAmount', label: 'Monthly / Period Rent Amount *', type: 'currency', required: true },
    ],
  },
  {
    id: 'landlord',
    title: 'Landlord & Payment',
    icon: 'user',
    fields: [
      { name: 'landlordName', label: 'Landlord Name *', type: 'text', required: true },
      { name: 'landlordPan', label: 'Landlord PAN Number', type: 'text', placeholder: 'Required if annual rent > ₹1,00,000', helperText: 'PAN mandatory for HRA claims above ₹1L/year' },
      { name: 'receivedBy', label: 'Received By', type: 'select', options: [
        { value: 'Landlord', label: 'Landlord' },
        { value: 'Manager', label: 'Property Manager' },
      ], defaultValue: 'Landlord' },
      { name: 'paymentMethod', label: 'Payment Method *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Bank Transfer', label: 'Bank Transfer / NEFT' },
        { value: 'Cheque', label: 'Cheque' },
      ] },
      { name: 'receiptDate', label: 'Receipt Date *', type: 'date', required: true },
      { name: 'revenueStamp', label: '₹1 Revenue Stamp', type: 'checkbox', helperText: 'Auto-suggested for Cash payments > ₹5,000' },
      { name: 'landlordSignature', label: 'Landlord Signature', type: 'image' },
    ],
  },
];

export const rentReceiptTemplate: Template = {
  id: 'rent-receipt',
  slug: 'rent-receipt',
  name: 'Rent Receipt',
  shortName: 'Rent Receipt',
  description: 'Single & up to 12-month HRA generator with combined PDF or ZIP export',
  category: 'Housing',
  categoryId: 'housing',
  tags: ['HRA', '12 Months', 'ZIP/PDF', 'PAN Helper'],
  icon: 'home',
  variants: [
    { id: 'standard', name: 'Standard Receipt', description: 'Classic rent receipt format', paperFormat: 'A4', previewComponent: 'RentStandard' },
    { id: 'hra', name: 'HRA Optimized', description: 'With PAN & revenue stamp fields', paperFormat: 'A4', previewComponent: 'RentHRA' },
  ],
  defaultVariant: 'standard',
  sections: rentReceiptSections,
  supportsBulk: false,
  supportsRecurring: true,
  maxRecurringMonths: 12,
  creditCost: 1,
  isPopular: true,
  isNew: true,
  seo: {
    title: 'Rent Receipt Generator - HRA Compliant with 12-Month Bulk',
    description: 'Generate rent receipts for HRA claims. Single or 12-month bulk mode. PAN helper, revenue stamp auto-suggest, combined PDF or ZIP export.',
    keywords: ['rent receipt', 'HRA receipt', 'rent receipt generator', '12 month rent receipt', 'landlord PAN'],
    faqs: [
      { question: 'Is PAN mandatory for rent receipts?', answer: 'PAN is required if annual rent exceeds ₹1,00,000 for HRA exemption claims.' },
      { question: 'Can I generate 12 months at once?', answer: 'Yes, recurring mode generates up to 12 months as combined PDF or individual PDFs in a ZIP.' },
      { question: 'When is revenue stamp required?', answer: 'Revenue stamp (₹1) is legally required for cash payments exceeding ₹5,000.' },
    ],
  },
};

export const housingTemplates = [rentReceiptTemplate];