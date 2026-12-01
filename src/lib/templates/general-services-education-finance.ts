import { Template, FormSection, TemplateVariant } from '@/types';

const generalBillSections: FormSection[] = [
  {
    id: 'shop',
    title: 'Shop & Customer',
    icon: 'store',
    fields: [
      { name: 'shopName', label: 'Shop / Business Name *', type: 'text', required: true },
      { name: 'shopAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'contact', label: 'Contact', type: 'tel' },
      { name: 'gstin', label: 'GSTIN', type: 'text' },
      { name: 'invoiceNo', label: 'Invoice / Memo No. *', type: 'text', required: true },
      { name: 'billDate', label: 'Bill Date *', type: 'date', required: true },
      { name: 'customerName', label: 'Customer Name *', type: 'text', required: true },
      { name: 'customerLocation', label: 'Customer Location *', type: 'text', required: true },
      { name: 'shippingAddress', label: 'Customer Shipping Address', type: 'textarea' },
      { name: 'soldBy', label: 'Sold By Details', type: 'text' },
    ],
  },
  {
    id: 'items',
    title: 'Items',
    icon: 'list',
    fields: [
      { name: 'items', label: 'Products/Services', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Totals & Payment',
    icon: 'calculator',
    fields: [
      { name: 'subtotal', label: 'Subtotal (Auto)', type: 'readonly' },
      { name: 'tax', label: 'Tax (Auto)', type: 'readonly' },
      { name: 'discount', label: 'Discount', type: 'currency', defaultValue: 0 },
      { name: 'grandTotal', label: 'Grand Total *', type: 'currency', required: true },
      { name: 'paymentMethod', label: 'Payment Method *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Card', label: 'Card' },
        { value: 'Bank Transfer', label: 'Bank Transfer' },
      ] },
      { name: 'notes', label: 'Notes', type: 'textarea' },
      { name: 'signature', label: 'Signature', type: 'image' },
    ],
  },
];

export const generalBillTemplate: Template = {
  id: 'general-bill',
  slug: 'general-bill',
  name: 'General Bill',
  shortName: 'General Bill',
  description: 'Universal cash memo & commercial invoice for any business',
  category: 'General',
  categoryId: 'general',
  tags: ['Universal', 'Cash Memo', 'Commercial'],
  icon: 'file-text',
  variants: [
    { id: 'cash-memo', name: 'Cash Memo', description: 'Simple cash memo format', paperFormat: 'A5', previewComponent: 'GeneralCashMemo' },
    { id: 'commercial', name: 'Commercial Invoice', description: 'Full commercial invoice', paperFormat: 'A4', previewComponent: 'GeneralCommercial' },
  ],
  defaultVariant: 'cash-memo',
  sections: generalBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const donationReceiptSections: FormSection[] = [
  {
    id: 'org',
    title: 'Organisation Details',
    icon: 'heart',
    fields: [
      { name: 'orgName', label: 'Organisation / Trust Name *', type: 'text', required: true },
      { name: 'registrationNo', label: 'Registration No. / 80G / 12A No.', type: 'text' },
      { name: 'pan', label: 'PAN', type: 'text' },
      { name: 'address', label: 'Address *', type: 'textarea', required: true },
      { name: 'contact', label: 'Contact', type: 'tel' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'website', label: 'Website', type: 'url' },
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'receiptNo', label: 'Receipt No. *', type: 'text', required: true },
      { name: 'donationDate', label: 'Donation Date *', type: 'date', required: true },
    ],
  },
  {
    id: 'donor',
    title: 'Donor & Amount',
    icon: 'user',
    fields: [
      { name: 'donorName', label: 'Donor Name *', type: 'text', required: true },
      { name: 'donorAddress', label: 'Donor Address', type: 'textarea' },
      { name: 'donorPanMobile', label: 'Donor PAN / Mobile', type: 'text' },
      { name: 'currency', label: 'Currency *', type: 'select', required: true, options: [
        { value: 'INR', label: 'INR (₹)' },
        { value: 'USD', label: 'USD ($)' },
      ], defaultValue: 'INR' },
      { name: 'totalAmount', label: 'Total Amount *', type: 'currency', required: true },
      { name: 'amountInWords', label: 'Amount in Words *', type: 'text', required: true },
      { name: 'paymentMethod', label: 'Payment Method *', type: 'select', required: true, options: [
        { value: 'UPI', label: 'UPI' },
        { value: 'Cheque/DD', label: 'Cheque / DD' },
        { value: 'Bank Transfer', label: 'Bank Transfer' },
        { value: 'Cash', label: 'Cash' },
      ] },
      { name: 'chequeDetails', label: 'Cheque / DD No. & Date', type: 'text', dependsOn: [{ field: 'paymentMethod', value: 'Cheque/DD' }] },
    ],
  },
  {
    id: 'purpose',
    title: 'Donation Purpose & Authorization',
    icon: 'file-text',
    fields: [
      { name: 'donationPurpose', label: 'Donation Description / Purpose *', type: 'select', required: true, options: [
        { value: 'Corpus', label: 'Corpus Fund' },
        { value: 'Education', label: 'Education' },
        { value: 'Medical Relief', label: 'Medical Relief' },
        { value: 'General', label: 'General Donation' },
      ] },
      { name: 'receivedBy', label: 'Received By', type: 'text' },
      { name: 'authorizedSignatory', label: 'Authorized Signatory', type: 'image' },
    ],
  },
];

export const donationReceiptTemplate: Template = {
  id: 'donation-receipt',
  slug: 'donation-receipt',
  name: 'Donation Receipt',
  shortName: 'Donation',
  description: 'NGO, trust & charity receipt with 80G compliance option',
  category: 'Services',
  categoryId: 'services',
  tags: ['80G', '12A', 'NGO', 'Trust'],
  icon: 'heart',
  variants: [
    { id: 'standard', name: 'Standard Receipt', description: 'Donation receipt', paperFormat: 'A4', previewComponent: 'DonationStandard' },
    { id: '80g', name: '80G Compliant', description: 'With 80G/12A fields', paperFormat: 'A4', previewComponent: 'Donation80G' },
  ],
  defaultVariant: 'standard',
  sections: donationReceiptSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const schoolReceiptSections: FormSection[] = [
  {
    id: 'institution',
    title: 'Institution & Student',
    icon: 'graduation-cap',
    fields: [
      { name: 'schoolName', label: 'School / Institute Name *', type: 'text', required: true },
      { name: 'affiliationNo', label: 'Affiliation / Reg No.', type: 'text' },
      { name: 'address', label: 'Address *', type: 'textarea', required: true },
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'receiptNo', label: 'Invoice / Receipt No. *', type: 'text', required: true },
      { name: 'date', label: 'Date *', type: 'date', required: true },
      { name: 'academicSession', label: 'Academic Session *', type: 'text', required: true, placeholder: 'e.g., 2026-27' },
      { name: 'studentName', label: 'Pupil / Student Name *', type: 'text', required: true },
      { name: 'classGrade', label: 'Class / Grade & Section *', type: 'text', required: true },
      { name: 'rollNo', label: 'Roll / Admission No. *', type: 'text', required: true },
      { name: 'payerName', label: 'Payer / Parent Name *', type: 'text', required: true },
    ],
  },
  {
    id: 'fees',
    title: 'Fee Breakdown',
    icon: 'list',
    fields: [
      { name: 'items', label: 'Fee Heads', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Totals & Payment',
    icon: 'calculator',
    fields: [
      { name: 'lateFee', label: 'Late Fee', type: 'currency', defaultValue: 0 },
      { name: 'concession', label: 'Concession / Discount', type: 'currency', defaultValue: 0 },
      { name: 'totalFee', label: 'Total Fee Paid *', type: 'currency', required: true },
      { name: 'amountInWords', label: 'Amount in Words (Auto)', type: 'readonly' },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Card', label: 'Card' },
        { value: 'Cheque', label: 'Cheque' },
        { value: 'Bank Transfer', label: 'Bank Transfer' },
      ] },
      { name: 'accountantSignature', label: 'Accountant / Principal Signature', type: 'image' },
    ],
  },
];

export const schoolReceiptTemplate: Template = {
  id: 'school-receipt',
  slug: 'school-receipt',
  name: 'School Receipt',
  shortName: 'School',
  description: 'School, college & preschool fee receipt with academic session',
  category: 'Education',
  categoryId: 'education',
  tags: ['Academic Session', 'Fee Heads', 'Concession'],
  icon: 'graduation-cap',
  variants: [
    { id: 'standard', name: 'Standard Receipt', description: 'School fee receipt', paperFormat: 'A4', previewComponent: 'SchoolStandard' },
    { id: 'detailed', name: 'Detailed Breakdown', description: 'Term-wise fee breakdown', paperFormat: 'A4', previewComponent: 'SchoolDetailed' },
  ],
  defaultVariant: 'standard',
  sections: schoolReceiptSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const laundryBillSections: FormSection[] = [
  {
    id: 'shop',
    title: 'Shop & Order',
    icon: 'shirt',
    fields: [
      { name: 'shopName', label: 'Laundry / Dry-Cleaner Name *', type: 'text', required: true },
      { name: 'shopAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'gstin', label: 'GSTIN', type: 'text' },
      { name: 'orderNo', label: 'Order / Tag No. *', type: 'text', required: true },
      { name: 'dropoffDate', label: 'Drop-off Date *', type: 'date', required: true },
      { name: 'deliveryDate', label: 'Delivery Date *', type: 'date', required: true },
      { name: 'customerName', label: 'Customer Name *', type: 'text', required: true },
      { name: 'customerMobile', label: 'Customer Mobile *', type: 'tel', required: true },
      { name: 'customerAddress', label: 'Customer Address', type: 'textarea' },
    ],
  },
  {
    id: 'garments',
    title: 'Garment Lines',
    icon: 'shirt',
    fields: [
      { name: 'items', label: 'Garments', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Totals & Payment',
    icon: 'calculator',
    fields: [
      { name: 'expressCharge', label: 'Express Delivery Charge', type: 'currency', defaultValue: 0 },
      { name: 'taxPercent', label: 'Tax %', type: 'percentage' },
      { name: 'discount', label: 'Discount', type: 'currency', defaultValue: 0 },
      { name: 'total', label: 'Total *', type: 'currency', required: true },
      { name: 'advancePaid', label: 'Advance Paid', type: 'currency', defaultValue: 0 },
      { name: 'balanceDue', label: 'Balance Due', type: 'currency', defaultValue: 0 },
      { name: 'paymentStatus', label: 'Payment Status *', type: 'select', required: true, options: [
        { value: 'Paid', label: 'Paid' },
        { value: 'Partial', label: 'Partial' },
        { value: 'Pending', label: 'Pending' },
      ] },
    ],
  },
];

export const laundryBillTemplate: Template = {
  id: 'laundry-bill',
  slug: 'laundry-bill',
  name: 'Laundry Bill',
  shortName: 'Laundry',
  description: 'Dry cleaning & laundry service invoice with garment tracking',
  category: 'Services',
  categoryId: 'services',
  tags: ['Garment Tracking', 'Express', 'Tags'],
  icon: 'shirt',
  variants: [
    { id: 'standard', name: 'Standard Invoice', description: 'Laundry service invoice', paperFormat: 'A5', previewComponent: 'LaundryStandard' },
    { id: 'tag', name: 'Tag Receipt', description: 'Counter tag style receipt', paperFormat: 'compact-slip', previewComponent: 'LaundryTag' },
  ],
  defaultVariant: 'standard',
  sections: laundryBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const cashVoucherSections: FormSection[] = [
  {
    id: 'header',
    title: 'Voucher Header',
    icon: 'file-text',
    fields: [
      { name: 'companyName', label: 'Company / Organisation Name *', type: 'text', required: true },
      { name: 'companyAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'voucherNo', label: 'Voucher No. *', type: 'text', required: true },
      { name: 'date', label: 'Date *', type: 'date', required: true },
      { name: 'currency', label: 'Currency *', type: 'select', required: true, options: [
        { value: 'INR', label: 'INR (₹)' },
      ], defaultValue: 'INR' },
      { name: 'paidTo', label: 'Paid To (Payee Name) *', type: 'text', required: true },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'Petty Cash', label: 'Petty Cash' },
        { value: 'Cheque', label: 'Cheque' },
      ] },
      { name: 'debitAccount', label: 'Debit Account / Head of Expense *', type: 'text', required: true },
    ],
  },
  {
    id: 'particulars',
    title: 'Particulars',
    icon: 'list',
    fields: [
      { name: 'items', label: 'Expense Lines', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'signatures',
    title: 'Amount & Signatures',
    icon: 'pen',
    fields: [
      { name: 'totalAmount', label: 'Total Amount *', type: 'currency', required: true },
      { name: 'amountInWords', label: 'Amount in Words (Auto)', type: 'readonly' },
      { name: 'preparedBy', label: 'Prepared By', type: 'text' },
      { name: 'approvedBy', label: 'Checked / Approved By Signature', type: 'image' },
      { name: 'receiverSignature', label: 'Receiver\'s Signature (with Revenue Stamp)', type: 'image' },
    ],
  },
];

export const cashVoucherTemplate: Template = {
  id: 'cash-voucher',
  slug: 'cash-voucher',
  name: 'Cash Voucher',
  shortName: 'Cash Voucher',
  description: 'Internal accounting petty cash & payment voucher',
  category: 'Finance',
  categoryId: 'finance',
  tags: ['Petty Cash', 'Accounting', 'Revenue Stamp'],
  icon: 'coins',
  variants: [
    { id: 'standard', name: 'Standard Voucher', description: 'Petty cash voucher', paperFormat: 'A5', previewComponent: 'CashVoucherStandard' },
    { id: 'detailed', name: 'Detailed Voucher', description: 'With approval workflow', paperFormat: 'A4', previewComponent: 'CashVoucherDetailed' },
  ],
  defaultVariant: 'standard',
  sections: cashVoucherSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const childEducationAllowanceSections: FormSection[] = [
  {
    id: 'employee',
    title: 'Employee & Institution',
    icon: 'user',
    fields: [
      { name: 'employeeName', label: 'Employee / Government Servant Name *', type: 'text', required: true },
      { name: 'designation', label: 'Designation *', type: 'text', required: true },
      { name: 'employeeId', label: 'Employee ID / PF No.', type: 'text' },
      { name: 'department', label: 'Department / Office *', type: 'text', required: true },
      { name: 'academicYear', label: 'Academic Year *', type: 'text', required: true, placeholder: 'e.g., 2026-27' },
      { name: 'schoolName', label: 'School / Institution Name *', type: 'text', required: true },
      { name: 'schoolAddress', label: 'School Address *', type: 'textarea', required: true },
    ],
  },
  {
    id: 'dependents',
    title: 'Dependent Children',
    icon: 'users',
    fields: [
      { name: 'children', label: 'Dependent Children', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'expenditure',
    title: 'Expenditure Line Items',
    icon: 'list',
    fields: [
      { name: 'items', label: 'Expenditure Items', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'declaration',
    title: 'Declaration & Signatures',
    icon: 'file-text',
    fields: [
      { name: 'totalClaimed', label: 'Total Claimed Amount *', type: 'currency', required: true },
      { name: 'declaration', label: 'Declaration Text', type: 'textarea', defaultValue: 'I hereby declare that the above particulars are true and correct. The expenditure has been incurred for the education of my dependent child(ren) as per CEA rules.' },
      { name: 'employeeSignature', label: 'Employee Signature', type: 'image' },
      { name: 'verifyingAuthority', label: 'Verifying Authority Signature', type: 'image' },
    ],
  },
];

export const childEducationAllowanceTemplate: Template = {
  id: 'child-education-allowance-bill',
  slug: 'child-education-allowance-bill',
  name: 'Child Education Allowance Bill',
  shortName: 'CEA Bill',
  description: 'CEA reimbursement claim form & receipt for govt employees',
  category: 'Finance',
  categoryId: 'finance',
  tags: ['CEA', 'Govt', 'Reimbursement', 'Children'],
  icon: 'graduation-cap',
  variants: [
    { id: 'standard', name: 'Standard Claim', description: 'CEA reimbursement form', paperFormat: 'A4', previewComponent: 'CEAStandard' },
  ],
  defaultVariant: 'standard',
  sections: childEducationAllowanceSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

export const generalServiceEducationFinanceTemplates = [
  generalBillTemplate,
  donationReceiptTemplate,
  schoolReceiptTemplate,
  laundryBillTemplate,
  cashVoucherTemplate,
  childEducationAllowanceTemplate,
];