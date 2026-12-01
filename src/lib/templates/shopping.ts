import { Template, FormSection, TemplateVariant } from '@/types';

const groceryBillSections: FormSection[] = [
  {
    id: 'store',
    title: 'Store & Bill Details',
    icon: 'store',
    fields: [
      { name: 'storeName', label: 'Store Name *', type: 'text', required: true },
      { name: 'storeAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'gstin', label: 'GSTIN', type: 'text' },
      { name: 'fssai', label: 'FSSAI', type: 'text' },
      { name: 'billNo', label: 'Bill No. *', type: 'text', required: true },
      { name: 'dateTime', label: 'Date & Time *', type: 'datetime-local', required: true },
      { name: 'cashierCounter', label: 'Cashier / Counter No.', type: 'text' },
      { name: 'customerName', label: 'Customer Name', type: 'text' },
      { name: 'customerMobile', label: 'Customer Mobile', type: 'tel' },
    ],
  },
  {
    id: 'items',
    title: 'Items',
    icon: 'shopping-cart',
    fields: [
      { name: 'items', label: 'Grocery Items', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Totals & Payment',
    icon: 'calculator',
    fields: [
      { name: 'subtotal', label: 'Subtotal (Auto)', type: 'readonly' },
      { name: 'taxSplit', label: 'Tax Split (Auto)', type: 'readonly' },
      { name: 'savings', label: 'Savings / Discount', type: 'currency', defaultValue: 0 },
      { name: 'total', label: 'Total *', type: 'currency', required: true },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Card', label: 'Card' },
      ] },
    ],
  },
];

export const groceryBillTemplate: Template = {
  id: 'grocery-bill',
  slug: 'grocery-bill',
  name: 'Grocery Bill',
  shortName: 'Grocery',
  description: 'Supermarket & kirana itemized bill with weight units',
  category: 'Shopping',
  categoryId: 'shopping',
  tags: ['Weight Units', 'Kirana', 'GST'],
  icon: 'shopping-cart',
  variants: [
    { id: 'supermarket', name: 'Supermarket Style', description: 'Full supermarket receipt', paperFormat: 'thermal-80mm', previewComponent: 'GrocerySupermarket' },
    { id: 'kirana', name: 'Kirana Style', description: 'Traditional kirana bill', paperFormat: 'A5', previewComponent: 'GroceryKirana' },
  ],
  defaultVariant: 'supermarket',
  sections: groceryBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const dMartBillSections: FormSection[] = [
  {
    id: 'store',
    title: 'Store Header',
    icon: 'store',
    fields: [
      { name: 'storeName', label: 'Mart / Store Name *', type: 'text', required: true },
      { name: 'branchLocation', label: 'Branch Location *', type: 'text', required: true },
      { name: 'address', label: 'Address *', type: 'textarea', required: true },
      { name: 'cin', label: 'CIN', type: 'text' },
      { name: 'gstin', label: 'GSTIN *', type: 'text', required: true },
      { name: 'fssaiNo', label: 'FSSAI No.', type: 'text' },
      { name: 'billNo', label: 'Bill / Memo No. *', type: 'text', required: true },
      { name: 'posTerminalId', label: 'POS Terminal ID', type: 'text' },
      { name: 'cashierId', label: 'Cashier ID', type: 'text' },
      { name: 'dateTime', label: 'Date & Time *', type: 'datetime-local', required: true },
      { name: 'customerName', label: 'Customer Name / Mobile', type: 'text' },
    ],
  },
  {
    id: 'items',
    title: 'Items with HSN & GST Slabs',
    icon: 'tag',
    fields: [
      { name: 'items', label: 'Products', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'taxSummary',
    title: 'GST Slab Summary (Auto-Generated)',
    icon: 'calculator',
    fields: [
      { name: 'taxSummary', label: 'GST Breakdown', type: 'hidden' },
      { name: 'totalItems', label: 'Total Items/Qty (Auto)', type: 'readonly' },
      { name: 'totalSavings', label: 'Total Savings vs MRP (Auto)', type: 'readonly' },
      { name: 'netPayable', label: 'Net Payable *', type: 'currency', required: true },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'Card', label: 'Card' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Cash', label: 'Cash' },
      ] },
    ],
  },
];

export const dMartBillTemplate: Template = {
  id: 'd-mart-bill',
  slug: 'd-mart-bill',
  name: 'D Mart Style Retail Bill',
  shortName: 'D Mart',
  description: 'Hypermarket thermal POS with HSN & GST slab summary table',
  category: 'Shopping',
  categoryId: 'shopping',
  tags: ['HSN', 'GST Slabs', 'MRP Savings', 'Thermal'],
  icon: 'store',
  variants: [
    { id: 'thermal', name: 'Thermal POS', description: '80mm thermal with GST table', paperFormat: 'thermal-80mm', previewComponent: 'DMartThermal' },
    { id: 'a4', name: 'A4 Detailed', description: 'Full A4 with tax summary', paperFormat: 'A4', previewComponent: 'DMartA4' },
  ],
  defaultVariant: 'thermal',
  sections: dMartBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const bookReceiptSections: FormSection[] = [
  {
    id: 'store',
    title: 'Store & Customer',
    icon: 'book',
    fields: [
      { name: 'storeName', label: 'Bookstore Name *', type: 'text', required: true },
      { name: 'storeAddress', label: 'Store Address *', type: 'textarea', required: true },
      { name: 'gstin', label: 'GSTIN', type: 'text' },
      { name: 'receiptNo', label: 'Receipt No. *', type: 'text', required: true },
      { name: 'purchaseDate', label: 'Purchase Date *', type: 'date', required: true },
      { name: 'customerName', label: 'Customer Name *', type: 'text', required: true },
    ],
  },
  {
    id: 'books',
    title: 'Book Details',
    icon: 'book',
    fields: [
      { name: 'items', label: 'Books', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Totals',
    icon: 'calculator',
    fields: [
      { name: 'totalAmount', label: 'Total Amount *', type: 'currency', required: true },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Card', label: 'Card' },
      ] },
    ],
  },
];

export const bookReceiptTemplate: Template = {
  id: 'book-receipt',
  slug: 'book-receipt',
  name: 'Book Receipt',
  shortName: 'Book Receipt',
  description: 'Bookstore invoice with ISBN, author, publisher fields',
  category: 'Shopping',
  categoryId: 'shopping',
  tags: ['ISBN', 'Author', 'Publisher'],
  icon: 'book',
  variants: [
    { id: 'standard', name: 'Standard Receipt', description: 'Bookstore receipt', paperFormat: 'A5', previewComponent: 'BookStandard' },
    { id: 'detailed', name: 'Detailed Invoice', description: 'With ISBN & publisher', paperFormat: 'A4', previewComponent: 'BookDetailed' },
  ],
  defaultVariant: 'standard',
  sections: bookReceiptSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const eCommerceBillSections: FormSection[] = [
  {
    id: 'platform',
    title: 'Platform & Seller',
    icon: 'globe',
    fields: [
      { name: 'marketplace', label: 'Marketplace *', type: 'select', required: true, options: [
        { value: 'Amazon', label: 'Amazon' },
        { value: 'Flipkart', label: 'Flipkart' },
        { value: 'Myntra', label: 'Myntra' },
        { value: 'Meesho', label: 'Meesho' },
        { value: 'Custom', label: 'Custom' },
      ] },
      { name: 'sellerName', label: 'Seller Name *', type: 'text', required: true },
      { name: 'sellerAddress', label: 'Seller Address *', type: 'textarea', required: true },
      { name: 'sellerGstin', label: 'Seller GSTIN *', type: 'text', required: true },
      { name: 'sellerPan', label: 'Seller PAN', type: 'text' },
      { name: 'orderId', label: 'Order ID *', type: 'text', required: true },
      { name: 'orderDate', label: 'Order Date *', type: 'date', required: true },
      { name: 'invoiceNo', label: 'Invoice No. *', type: 'text', required: true },
      { name: 'invoiceDate', label: 'Invoice Date *', type: 'date', required: true },
      { name: 'placeOfSupply', label: 'Place of Supply *', type: 'select', required: true, options: [
        { value: 'Same State', label: 'Same State (CGST+SGST)' },
        { value: 'Inter State', label: 'Inter-State (IGST)' },
      ] },
    ],
  },
  {
    id: 'addresses',
    title: 'Billing & Shipping',
    icon: 'map-pin',
    fields: [
      { name: 'billingName', label: 'Billing Name *', type: 'text', required: true },
      { name: 'billingAddress', label: 'Billing Address *', type: 'textarea', required: true },
      { name: 'shippingName', label: 'Shipping Name', type: 'text' },
      { name: 'shippingAddress', label: 'Shipping Address', type: 'textarea' },
      { name: 'customerGstin', label: 'Customer GSTIN (B2B)', type: 'text' },
    ],
  },
  {
    id: 'products',
    title: 'Products',
    icon: 'package',
    fields: [
      { name: 'items', label: 'Products', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Totals & Signing',
    icon: 'calculator',
    fields: [
      { name: 'shippingCharges', label: 'Shipping Charges', type: 'currency', defaultValue: 0 },
      { name: 'grandTotal', label: 'Grand Total *', type: 'currency', required: true },
      { name: 'amountInWords', label: 'Amount in Words (Auto)', type: 'readonly' },
      { name: 'authorizedSignatory', label: 'Authorized Signatory', type: 'image' },
    ],
  },
];

export const eCommerceBillTemplate: Template = {
  id: 'e-commerce-bill',
  slug: 'e-commerce-bill',
  name: 'E-Commerce Bill',
  shortName: 'E-Commerce',
  description: 'Online marketplace tax invoice (Amazon, Flipkart style)',
  category: 'Shopping',
  categoryId: 'shopping',
  tags: ['Marketplace', 'B2B', 'IGST/CGST'],
  icon: 'globe',
  variants: [
    { id: 'standard', name: 'Standard Invoice', description: 'Marketplace tax invoice', paperFormat: 'A4', previewComponent: 'ECommerceStandard' },
  ],
  defaultVariant: 'standard',
  sections: eCommerceBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const electronicsBillSections: FormSection[] = [
  {
    id: 'store',
    title: 'Store & Invoice',
    icon: 'monitor',
    fields: [
      { name: 'storeName', label: 'Store / Dealer Name *', type: 'text', required: true },
      { name: 'storeAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'gstin', label: 'GSTIN *', type: 'text', required: true },
      { name: 'invoiceNo', label: 'Invoice No. *', type: 'text', required: true },
      { name: 'invoiceDate', label: 'Invoice Date *', type: 'date', required: true },
      { name: 'placeOfSupply', label: 'Place of Supply *', type: 'select', required: true, options: [
        { value: 'Same State', label: 'Same State (CGST+SGST)' },
        { value: 'Inter State', label: 'Inter-State (IGST)' },
      ] },
    ],
  },
  {
    id: 'customer',
    title: 'Customer Details',
    icon: 'user',
    fields: [
      { name: 'customerName', label: 'Customer Name *', type: 'text', required: true },
      { name: 'customerAddress', label: 'Customer Address *', type: 'textarea', required: true },
      { name: 'customerMobile', label: 'Mobile *', type: 'tel', required: true },
      { name: 'customerGstin', label: 'Customer GSTIN (B2B)', type: 'text' },
    ],
  },
  {
    id: 'devices',
    title: 'Device Lines',
    icon: 'smartphone',
    fields: [
      { name: 'items', label: 'Electronics', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Totals & Warranty',
    icon: 'calculator',
    fields: [
      { name: 'warrantyTerms', label: 'Warranty Terms', type: 'textarea' },
      { name: 'ewasteNote', label: 'E-Waste Declaration', type: 'textarea' },
      { name: 'grandTotal', label: 'Grand Total *', type: 'currency', required: true },
      { name: 'authorizedSignature', label: 'Authorized Signature', type: 'image' },
    ],
  },
];

export const electronicsBillTemplate: Template = {
  id: 'electronics-bill',
  slug: 'electronics-bill',
  name: 'Electronics Bill',
  shortName: 'Electronics',
  description: 'Mobile, laptop & appliance GST invoice with IMEI/Serial tracking',
  category: 'Shopping',
  categoryId: 'shopping',
  tags: ['IMEI/Serial', 'Warranty', 'E-Waste', '18%/28% GST'],
  icon: 'smartphone',
  variants: [
    { id: 'standard', name: 'Standard Invoice', description: 'Full electronics invoice', paperFormat: 'A4', previewComponent: 'ElectronicsStandard' },
  ],
  defaultVariant: 'standard',
  sections: electronicsBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const stationeryBillSections: FormSection[] = [
  {
    id: 'shop',
    title: 'Shop & Customer',
    icon: 'file-text',
    fields: [
      { name: 'shopName', label: 'Stationery Shop Name *', type: 'text', required: true },
      { name: 'shopAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'gstin', label: 'GSTIN', type: 'text' },
      { name: 'registrationNo', label: 'Registration No.', type: 'text' },
      { name: 'invoiceNo', label: 'Invoice No. *', type: 'text', required: true },
      { name: 'billDate', label: 'Bill Date *', type: 'date', required: true },
      { name: 'customerName', label: 'Customer / Company Name *', type: 'text', required: true },
      { name: 'customerAddress', label: 'Customer Address *', type: 'textarea', required: true },
      { name: 'customerGstin', label: 'Customer GSTIN', type: 'text' },
      { name: 'poReference', label: 'PO Reference', type: 'text' },
      { name: 'placeOfSupply', label: 'Place of Supply *', type: 'select', required: true, options: [
        { value: 'Same State', label: 'Same State (CGST+SGST)' },
        { value: 'Inter State', label: 'Inter-State (IGST)' },
      ] },
    ],
  },
  {
    id: 'items',
    title: 'Stationery Items',
    icon: 'pen',
    fields: [
      { name: 'items', label: 'Items', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Totals',
    icon: 'calculator',
    fields: [
      { name: 'taxableSubtotal', label: 'Taxable Subtotal (Auto)', type: 'readonly' },
      { name: 'cgstSgstIgst', label: 'CGST/SGST or IGST (Auto)', type: 'readonly' },
      { name: 'roundOff', label: 'Round Off', type: 'currency', defaultValue: 0 },
      { name: 'invoiceTotal', label: 'Invoice Total *', type: 'currency', required: true },
      { name: 'remarks', label: 'Remarks', type: 'textarea' },
      { name: 'signature', label: 'Signature', type: 'image' },
    ],
  },
];

export const stationeryBillTemplate: Template = {
  id: 'stationery-bill',
  slug: 'stationery-bill',
  name: 'Stationery Bill',
  shortName: 'Stationery',
  description: 'Office supplies & stationery tax invoice with HSN codes',
  category: 'Shopping',
  categoryId: 'shopping',
  tags: ['HSN', 'B2B', 'Office Supplies'],
  icon: 'pen',
  variants: [
    { id: 'standard', name: 'Standard Invoice', description: 'Stationery tax invoice', paperFormat: 'A4', previewComponent: 'StationeryStandard' },
  ],
  defaultVariant: 'standard',
  sections: stationeryBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

export const shoppingTemplates = [
  groceryBillTemplate,
  dMartBillTemplate,
  bookReceiptTemplate,
  eCommerceBillTemplate,
  electronicsBillTemplate,
  stationeryBillTemplate,
];