import { Template, FormSection, TemplateVariant } from '@/types';

const gymBillSections: FormSection[] = [
  {
    id: 'gym',
    title: 'Fitness Center & Member',
    icon: 'dumbbell',
    fields: [
      { name: 'gymName', label: 'Gym / Studio Name *', type: 'text', required: true },
      { name: 'gymAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'gstin', label: 'GSTIN', type: 'text' },
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'receiptNo', label: 'Receipt No. *', type: 'text', required: true },
      { name: 'paymentDate', label: 'Payment Date *', type: 'date', required: true },
      { name: 'memberName', label: 'Member Name *', type: 'text', required: true },
      { name: 'memberId', label: 'Member ID', type: 'text' },
      { name: 'memberPhone', label: 'Phone', type: 'tel' },
      { name: 'emergencyContact', label: 'Emergency Contact', type: 'tel' },
    ],
  },
  {
    id: 'membership',
    title: 'Membership Details',
    icon: 'calendar',
    fields: [
      { name: 'planName', label: 'Plan / Package Name *', type: 'select', required: true, options: [
        { value: 'Monthly', label: 'Monthly' },
        { value: 'Quarterly', label: 'Quarterly' },
        { value: 'Annual', label: 'Annual' },
        { value: 'Personal Training', label: 'Personal Training' },
        { value: 'Custom', label: 'Custom' },
      ] },
      { name: 'startDate', label: 'Start Date *', type: 'date', required: true },
      { name: 'expiryDate', label: 'Expiry Date *', type: 'date', required: true },
      { name: 'admissionFee', label: 'Admission / Registration Fee', type: 'currency', defaultValue: 0 },
      { name: 'membershipFee', label: 'Membership Fee *', type: 'currency', required: true },
      { name: 'ptCharges', label: 'Personal Training Charges', type: 'currency', defaultValue: 0 },
      { name: 'discount', label: 'Discount', type: 'currency', defaultValue: 0 },
      { name: 'taxPercent', label: 'Tax %', type: 'percentage' },
      { name: 'totalPaid', label: 'Total Paid *', type: 'currency', required: true },
      { name: 'balanceDue', label: 'Balance Due', type: 'currency', defaultValue: 0 },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Card', label: 'Card' },
        { value: 'Bank Transfer', label: 'Bank Transfer' },
      ] },
      { name: 'authorizedSignature', label: 'Authorized Signature', type: 'image' },
    ],
  },
];

export const gymBillTemplate: Template = {
  id: 'gym-bill',
  slug: 'gym-bill',
  name: 'Gym Bill',
  shortName: 'Gym Bill',
  description: 'Gym membership & personal training receipt with plan tracking',
  category: 'Health & Fitness',
  categoryId: 'health-fitness',
  tags: ['Membership', 'PT', 'Expiry Tracking'],
  icon: 'dumbbell',
  variants: [
    { id: 'standard', name: 'Standard Receipt', description: 'Gym membership receipt', paperFormat: 'A5', previewComponent: 'GymStandard' },
    { id: 'detailed', name: 'Detailed Invoice', description: 'With PT & admission breakdown', paperFormat: 'A4', previewComponent: 'GymDetailed' },
  ],
  defaultVariant: 'standard',
  sections: gymBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

export const healthFitnessTemplates = [gymBillTemplate];