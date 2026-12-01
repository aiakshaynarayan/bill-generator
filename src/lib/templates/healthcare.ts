import { Template, FormSection, TemplateVariant } from '@/types';

const medicalBillSections: FormSection[] = [
  {
    id: 'hospital',
    title: 'Hospital & Invoice Details',
    icon: 'hospital',
    fields: [
      { name: 'hospitalName', label: 'Hospital / Clinic Name *', type: 'text', required: true },
      { name: 'hospitalAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'hospitalContact', label: 'Contact *', type: 'tel', required: true },
      { name: 'registrationNo', label: 'Registration No.', type: 'text' },
      { name: 'gstin', label: 'GSTIN', type: 'text' },
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'invoiceNo', label: 'Invoice No. *', type: 'text', required: true },
      { name: 'billDate', label: 'Bill Date *', type: 'date', required: true },
      { name: 'billTime', label: 'Bill Time', type: 'time' },
      { name: 'admitDate', label: 'Admit Date *', type: 'date', required: true },
      { name: 'dischargeDate', label: 'Discharge Date *', type: 'date', required: true },
      { name: 'roomCategory', label: 'Room Category *', type: 'select', required: true, options: [
        { value: 'General', label: 'General' },
        { value: 'Semi-Private', label: 'Semi-Private' },
        { value: 'Single', label: 'Single/Private' },
        { value: 'ICU', label: 'ICU' },
        { value: 'OPD', label: 'OPD' },
      ] },
    ],
  },
  {
    id: 'patient',
    title: 'Patient & Doctor Details',
    icon: 'user',
    fields: [
      { name: 'patientName', label: 'Patient Name *', type: 'text', required: true },
      { name: 'patientAge', label: 'Age *', type: 'number', required: true },
      { name: 'patientGender', label: 'Gender', type: 'select', options: [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'Other', label: 'Other' },
      ] },
      { name: 'guardianName', label: 'Guardian Name', type: 'text' },
      { name: 'mobileNo', label: 'Mobile No. *', type: 'tel', required: true },
      { name: 'diagnosis', label: 'Patient Issue / Diagnosis', type: 'textarea' },
      { name: 'doctorName', label: 'Consultant Doctor Name *', type: 'text', required: true },
      { name: 'doctorDesignation', label: 'Doctor Designation', type: 'text' },
      { name: 'insuranceAvailable', label: 'Insurance Available', type: 'select', options: [
        { value: 'Yes', label: 'Yes' },
        { value: 'No', label: 'No' },
      ] },
      { name: 'insurancePolicy', label: 'Policy / TPA Name', type: 'text', dependsOn: [{ field: 'insuranceAvailable', value: 'Yes' }] },
    ],
  },
  {
    id: 'charges',
    title: 'Charges & Line Items',
    icon: 'file-text',
    fields: [
      { name: 'items', label: 'Medical Charges', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Totals & Payment',
    icon: 'calculator',
    fields: [
      { name: 'taxPercent', label: 'Tax %', type: 'percentage' },
      { name: 'discount', label: 'Discount', type: 'currency', defaultValue: 0 },
      { name: 'netAmount', label: 'Net / Total Amount *', type: 'currency', required: true },
      { name: 'paymentMethod', label: 'Payment Method *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Card', label: 'Card' },
        { value: 'Insurance', label: 'Insurance/Cashless' },
      ] },
      { name: 'remarks', label: 'Discharge / Follow-up Remarks', type: 'textarea' },
      { name: 'authorizedSignature', label: 'Authorized Signature', type: 'image' },
    ],
  },
];

export const medicalBillTemplate: Template = {
  id: 'medical-bill',
  slug: 'medical-bill',
  name: 'Medical Bill',
  shortName: 'Medical Bill',
  description: 'Hospital, clinic & diagnostic receipts with insurance support',
  category: 'Healthcare',
  categoryId: 'healthcare',
  tags: ['Insurance', 'Room Types', 'Detailed'],
  icon: 'hospital',
  variants: [
    { id: 'hospital', name: 'Hospital Inpatient', description: 'Full inpatient bill with room charges', paperFormat: 'A4', previewComponent: 'MedicalHospital' },
    { id: 'clinic', name: 'Clinic/OPD Receipt', description: 'Simple consultation receipt', paperFormat: 'A5', previewComponent: 'MedicalClinic' },
    { id: 'diagnostic', name: 'Diagnostic Lab', description: 'Lab test report invoice', paperFormat: 'A4', previewComponent: 'MedicalDiagnostic' },
  ],
  defaultVariant: 'hospital',
  sections: medicalBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const pharmacyBillSections: FormSection[] = [
  {
    id: 'pharmacy',
    title: 'Pharmacy Details',
    icon: 'pill',
    fields: [
      { name: 'pharmacyName', label: 'Pharmacy / Chemist Name *', type: 'text', required: true },
      { name: 'branchAddress', label: 'Branch / Address *', type: 'textarea', required: true },
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'drugLicenseNo', label: 'Drug License No. (DL No.) *', type: 'text', required: true },
      { name: 'gstin', label: 'GSTIN *', type: 'text', required: true },
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'billNo', label: 'Bill / Invoice No. *', type: 'text', required: true },
      { name: 'billDateTime', label: 'Bill Date & Time *', type: 'datetime-local', required: true },
    ],
  },
  {
    id: 'patient',
    title: 'Patient & Doctor',
    icon: 'user',
    fields: [
      { name: 'patientName', label: 'Patient Name *', type: 'text', required: true },
      { name: 'patientMobile', label: 'Patient Mobile', type: 'tel' },
      { name: 'prescribedBy', label: 'Prescribed By (Dr. Name) *', type: 'text', required: true },
    ],
  },
  {
    id: 'medicines',
    title: 'Medicine Lines',
    icon: 'pill',
    fields: [
      { name: 'items', label: 'Medicines', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Tax Summary & Totals',
    icon: 'calculator',
    fields: [
      { name: 'cgstTotal', label: 'CGST Total (Auto)', type: 'readonly' },
      { name: 'sgstTotal', label: 'SGST Total (Auto)', type: 'readonly' },
      { name: 'roundOff', label: 'Round Off', type: 'currency', defaultValue: 0 },
      { name: 'grandTotal', label: 'Grand Total *', type: 'currency', required: true },
      { name: 'pharmacistSignature', label: 'Pharmacist Signature', type: 'image' },
    ],
  },
];

export const pharmacyBillTemplate: Template = {
  id: 'pharmacy-bill',
  slug: 'pharmacy-bill',
  name: 'Pharmacy Bill',
  shortName: 'Pharmacy',
  description: 'Retail chemist GST invoice with batch/expiry tracking',
  category: 'Healthcare',
  categoryId: 'healthcare',
  tags: ['Batch/Expiry', 'HSN', 'GST Slabs'],
  icon: 'pill',
  variants: [
    { id: 'standard', name: 'Standard GST Invoice', description: 'Full pharmacy invoice with tax split', paperFormat: 'A4', previewComponent: 'PharmacyStandard' },
    { id: 'thermal', name: 'Thermal Receipt', description: '80mm thermal receipt', paperFormat: 'thermal-80mm', previewComponent: 'PharmacyThermal' },
  ],
  defaultVariant: 'standard',
  sections: pharmacyBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

export const healthcareTemplates = [medicalBillTemplate, pharmacyBillTemplate];