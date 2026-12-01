import { Template, FormSection, TemplateVariant } from '@/types';

const driverSalarySections: FormSection[] = [
  {
    id: 'period',
    title: 'Period & Currency',
    icon: 'calendar',
    fields: [
      { name: 'currency', label: 'Currency *', type: 'select', required: true, options: [
        { value: 'INR', label: 'INR (₹)' },
      ], defaultValue: 'INR' },
      { name: 'mode', label: 'Generation Mode *', type: 'radio', required: true, options: [
        { value: 'single', label: 'Single Month' },
        { value: 'recurring', label: 'Date Range (Up to 12 Months)' },
      ], defaultValue: 'single' },
      { name: 'salaryMonth', label: 'Salary Month *', type: 'text', placeholder: 'e.g., January 2024', dependsOn: [{ field: 'mode', value: 'single' }] },
      { name: 'fromDate', label: 'From Date *', type: 'date', dependsOn: [{ field: 'mode', value: 'recurring' }] },
      { name: 'toDate', label: 'To Date *', type: 'date', dependsOn: [{ field: 'mode', value: 'recurring' }] },
      { name: 'paymentDate', label: 'Payment Date *', type: 'date', required: true },
    ],
  },
  {
    id: 'employer',
    title: 'Employer & Driver Details',
    icon: 'users',
    fields: [
      { name: 'employerName', label: 'Employer / Employee Name *', type: 'text', required: true },
      { name: 'vehicleNumber', label: 'Vehicle Number *', type: 'text', required: true },
      { name: 'driverName', label: 'Driver Name *', type: 'text', required: true },
      { name: 'driverLicense', label: 'Driver License / ID', type: 'text', placeholder: 'Optional' },
    ],
  },
  {
    id: 'compensation',
    title: 'Compensation Details',
    icon: 'currency-rupee',
    fields: [
      { name: 'basicSalary', label: 'Basic Salary *', type: 'currency', required: true },
      { name: 'overtimeAllowance', label: 'Overtime / Allowance', type: 'currency', defaultValue: 0 },
      { name: 'bonus', label: 'Bonus', type: 'currency', defaultValue: 0 },
      { name: 'deductions', label: 'Deductions', type: 'currency', defaultValue: 0 },
      { name: 'netSalary', label: 'Net Salary Paid *', type: 'currency', required: true },
      { name: 'amountInWords', label: 'Amount in Words (Auto)', type: 'readonly' },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Bank Transfer', label: 'Bank Transfer' },
      ] },
      { name: 'driverSignature', label: 'Driver Signature', type: 'image' },
      { name: 'employerSignature', label: 'Employer Signature', type: 'image' },
    ],
  },
];

export const driverSalaryTemplate: Template = {
  id: 'driver-salary',
  slug: 'driver-salary',
  name: 'Driver Salary Receipt',
  shortName: 'Driver Salary',
  description: 'Single month or up to 12 months bulk with auto amount-in-words',
  category: 'Salary',
  categoryId: 'salary',
  tags: ['12 Months', 'Auto Words', 'Signatures'],
  icon: 'truck',
  variants: [
    { id: 'standard', name: 'Standard Receipt', description: 'Monthly driver salary receipt', paperFormat: 'A4', previewComponent: 'DriverSalaryStandard' },
    { id: 'detailed', name: 'Detailed Breakdown', description: 'With overtime & allowance details', paperFormat: 'A4', previewComponent: 'DriverSalaryDetailed' },
  ],
  defaultVariant: 'standard',
  sections: driverSalarySections,
  supportsBulk: false,
  supportsRecurring: true,
  maxRecurringMonths: 12,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const dailyHelperSections: FormSection[] = [
  {
    id: 'details',
    title: 'Helper & Employment Details',
    icon: 'user',
    fields: [
      { name: 'helperRole', label: 'Helper Role *', type: 'select', required: true, options: [
        { value: 'Maid', label: 'Maid' },
        { value: 'Cook', label: 'Cook' },
        { value: 'Cleaner', label: 'Cleaner' },
        { value: 'Watchman', label: 'Watchman' },
        { value: 'Gardener', label: 'Gardener' },
        { value: 'Nanny', label: 'Nanny' },
        { value: 'Other', label: 'Other' },
      ] },
      { name: 'helperName', label: 'Helper Name *', type: 'text', required: true },
      { name: 'employerName', label: 'Employer Name *', type: 'text', required: true },
      { name: 'employerAddress', label: 'Employer Address *', type: 'textarea', required: true },
      { name: 'salaryPeriod', label: 'Salary Period / Month *', type: 'text', required: true, placeholder: 'e.g., January 2024' },
      { name: 'paymentDate', label: 'Payment Date *', type: 'date', required: true },
      { name: 'workingDays', label: 'Working Days', type: 'number', defaultValue: 26 },
    ],
  },
  {
    id: 'compensation',
    title: 'Compensation',
    icon: 'currency-rupee',
    fields: [
      { name: 'monthlySalary', label: 'Monthly Salary Amount *', type: 'currency', required: true },
      { name: 'bonusAdvance', label: 'Bonus / Advance Adjustment', type: 'currency', defaultValue: 0 },
      { name: 'netPaid', label: 'Net Paid *', type: 'currency', required: true },
      { name: 'paymentMethod', label: 'Payment Method *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Bank Transfer', label: 'Bank Transfer' },
      ] },
      { name: 'helperSignature', label: 'Helper Signature / Thumbprint', type: 'image' },
      { name: 'employerSignature', label: 'Employer Signature', type: 'image' },
    ],
  },
];

export const dailyHelperTemplate: Template = {
  id: 'daily-helper',
  slug: 'daily-helper',
  name: 'Daily Helper Receipt',
  shortName: 'Daily Helper',
  description: 'Maid, cook, cleaner, nanny, watchman salary receipts',
  category: 'Salary',
  categoryId: 'salary',
  tags: ['Multiple Roles', 'Thumbprint', 'Simple'],
  icon: 'user',
  variants: [
    { id: 'standard', name: 'Standard Receipt', description: 'Simple helper salary receipt', paperFormat: 'A5', previewComponent: 'HelperStandard' },
    { id: 'detailed', name: 'With Attendance', description: 'Includes working days tracking', paperFormat: 'A5', previewComponent: 'HelperDetailed' },
  ],
  defaultVariant: 'standard',
  sections: dailyHelperSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

export const salaryTemplates = [driverSalaryTemplate, dailyHelperTemplate];