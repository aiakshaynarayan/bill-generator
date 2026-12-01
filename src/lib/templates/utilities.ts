import { Template, FormSection, TemplateVariant } from '@/types';

const internetBillSections: FormSection[] = [
  {
    id: 'isp',
    title: 'ISP & Account Details',
    icon: 'wifi',
    fields: [
      { name: 'ispName', label: 'ISP Provider *', type: 'select', required: true, options: [
        { value: 'Airtel', label: 'Airtel' },
        { value: 'JioFiber', label: 'JioFiber' },
        { value: 'ACT', label: 'ACT Fibernet' },
        { value: 'TataPlay', label: 'Tata Play Fiber' },
        { value: 'Hathway', label: 'Hathway' },
        { value: 'Custom', label: 'Custom' },
      ] },
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'address', label: 'ISP Address *', type: 'textarea', required: true },
      { name: 'gstin', label: 'GSTIN', type: 'text' },
      { name: 'customerId', label: 'Account / Customer ID *', type: 'text', required: true },
      { name: 'invoiceNo', label: 'Invoice No. *', type: 'text', required: true },
      { name: 'billDate', label: 'Bill Date *', type: 'date', required: true },
      { name: 'dueDate', label: 'Due Date *', type: 'date', required: true },
      { name: 'billingPeriod', label: 'Billing Period (From - To) *', type: 'text', required: true, placeholder: 'e.g., 01 Jan 2024 - 31 Jan 2024' },
    ],
  },
  {
    id: 'customer',
    title: 'Customer & Plan',
    icon: 'user',
    fields: [
      { name: 'customerName', label: 'Customer Name *', type: 'text', required: true },
      { name: 'installationAddress', label: 'Installation Address *', type: 'textarea', required: true },
      { name: 'mobileEmail', label: 'Mobile / Email', type: 'text' },
      { name: 'planName', label: 'Plan Name *', type: 'text', required: true, placeholder: 'e.g., 300 Mbps Unlimited' },
      { name: 'sacCode', label: 'SAC Code', type: 'text', defaultValue: '998422' },
      { name: 'planRental', label: 'Plan Rental / Charges *', type: 'currency', required: true },
      { name: 'staticIpRouter', label: 'Static IP / Router Charges', type: 'currency', defaultValue: 0 },
      { name: 'discount', label: 'Discount', type: 'currency', defaultValue: 0 },
      { name: 'cgstPercent', label: 'CGST %', type: 'percentage', defaultValue: 9 },
      { name: 'sgstPercent', label: 'SGST %', type: 'percentage', defaultValue: 9 },
      { name: 'totalPayable', label: 'Total Payable *', type: 'currency', required: true },
      { name: 'paymentStatus', label: 'Payment Status / Method *', type: 'select', required: true, options: [
        { value: 'Paid', label: 'Paid' },
        { value: 'Pending', label: 'Pending' },
        { value: 'Overdue', label: 'Overdue' },
      ] },
    ],
  },
];

export const internetBillTemplate: Template = {
  id: 'internet-bill',
  slug: 'internet-bill',
  name: 'Internet Bill',
  shortName: 'Internet',
  description: 'Broadband & fiber ISP invoice with SAC code',
  category: 'Utilities',
  categoryId: 'utilities',
  tags: ['ISP', 'SAC 998422', 'Recurring'],
  icon: 'wifi',
  variants: [
    { id: 'standard', name: 'Standard Invoice', description: 'ISP monthly bill', paperFormat: 'A4', previewComponent: 'InternetStandard' },
  ],
  defaultVariant: 'standard',
  sections: internetBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const rechargeBillSections: FormSection[] = [
  {
    id: 'operator',
    title: 'Operator & Transaction',
    icon: 'smartphone',
    fields: [
      { name: 'operator', label: 'Operator *', type: 'select', required: true, options: [
        { value: 'Jio', label: 'Jio' },
        { value: 'Airtel', label: 'Airtel' },
        { value: 'Vi', label: 'Vi (Vodafone Idea)' },
        { value: 'BSNL', label: 'BSNL' },
        { value: 'TataPlay', label: 'Tata Play' },
        { value: 'DishTV', label: 'DishTV' },
      ] },
      { name: 'transactionId', label: 'Transaction / Reference ID *', type: 'text', required: true },
      { name: 'receiptNo', label: 'Receipt No. *', type: 'text', required: true },
      { name: 'dateTime', label: 'Date & Time *', type: 'datetime-local', required: true },
      { name: 'serviceType', label: 'Service Type *', type: 'select', required: true, options: [
        { value: 'Mobile Prepaid', label: 'Mobile Prepaid' },
        { value: 'Mobile Postpaid', label: 'Mobile Postpaid' },
        { value: 'DTH', label: 'DTH' },
        { value: 'Data Card', label: 'Data Card' },
      ] },
    ],
  },
  {
    id: 'subscriber',
    title: 'Subscriber & Plan',
    icon: 'user',
    fields: [
      { name: 'subscriberName', label: 'Subscriber Name', type: 'text' },
      { name: 'subscriberId', label: 'Mobile / Subscriber ID *', type: 'text', required: true },
      { name: 'circle', label: 'Circle / State', type: 'text' },
      { name: 'planDescription', label: 'Plan Description / Validity *', type: 'text', required: true },
      { name: 'baseAmount', label: 'Base Amount *', type: 'currency', required: true },
      { name: 'gstInclusive', label: 'GST 18% Inclusive', type: 'checkbox', defaultValue: true },
      { name: 'totalPaid', label: 'Total Paid *', type: 'currency', required: true },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'UPI', label: 'UPI' },
        { value: 'Card', label: 'Card' },
        { value: 'Wallet', label: 'Wallet' },
      ] },
    ],
  },
];

export const rechargeBillTemplate: Template = {
  id: 'recharge-bill',
  slug: 'recharge-bill',
  name: 'Recharge Bill',
  shortName: 'Recharge',
  description: 'Mobile prepaid/postpaid & DTH receipt with GST toggle',
  category: 'Utilities',
  categoryId: 'utilities',
  tags: ['Mobile', 'DTH', 'GST Toggle'],
  icon: 'smartphone',
  variants: [
    { id: 'thermal', name: 'Thermal Receipt', description: '80mm recharge slip', paperFormat: 'thermal-80mm', previewComponent: 'RechargeThermal' },
    { id: 'standard', name: 'Standard Receipt', description: 'A5 recharge receipt', paperFormat: 'A5', previewComponent: 'RechargeStandard' },
  ],
  defaultVariant: 'thermal',
  sections: rechargeBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const newspaperBillSections: FormSection[] = [
  {
    id: 'agency',
    title: 'Agency & Customer',
    icon: 'newspaper',
    fields: [
      { name: 'agencyName', label: 'News Agency / Vendor Name *', type: 'text', required: true },
      { name: 'agencyAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'contact', label: 'Contact', type: 'tel' },
      { name: 'billNo', label: 'Bill No. *', type: 'text', required: true },
      { name: 'billingPeriod', label: 'Billing Month / Period *', type: 'text', required: true, placeholder: 'e.g., January 2024' },
      { name: 'billDate', label: 'Bill Date *', type: 'date', required: true },
      { name: 'customerName', label: 'Customer Name *', type: 'text', required: true },
      { name: 'deliveryAddress', label: 'Delivery Address *', type: 'textarea', required: true },
    ],
  },
  {
    id: 'publications',
    title: 'Publications',
    icon: 'newspaper',
    fields: [
      { name: 'items', label: 'Publications', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Totals',
    icon: 'calculator',
    fields: [
      { name: 'deliveryCharges', label: 'Delivery Charges', type: 'currency', defaultValue: 0 },
      { name: 'arrears', label: 'Arrears / Balance', type: 'currency', defaultValue: 0 },
      { name: 'totalAmount', label: 'Total Amount *', type: 'currency', required: true },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Bank Transfer', label: 'Bank Transfer' },
      ] },
      { name: 'vendorSignature', label: 'Vendor Signature', type: 'image' },
    ],
  },
];

export const newspaperBillTemplate: Template = {
  id: 'newspaper-bill',
  slug: 'newspaper-bill',
  name: 'Newspaper Bill',
  shortName: 'Newspaper',
  description: 'Monthly newspaper & magazine subscription receipt',
  category: 'Utilities',
  categoryId: 'utilities',
  tags: ['Subscription', 'Monthly', 'Vendor'],
  icon: 'newspaper',
  variants: [
    { id: 'standard', name: 'Standard Receipt', description: 'Monthly newspaper bill', paperFormat: 'A5', previewComponent: 'NewspaperStandard' },
  ],
  defaultVariant: 'standard',
  sections: newspaperBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

export const utilitiesTemplates = [
  internetBillTemplate,
  rechargeBillTemplate,
  newspaperBillTemplate,
];