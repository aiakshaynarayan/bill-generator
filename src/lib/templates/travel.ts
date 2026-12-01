import { Template, FormSection, TemplateVariant } from '@/types';

const ltaBillSections: FormSection[] = [
  {
    id: 'agency',
    title: 'Agency & Employee',
    icon: 'plane',
    fields: [
      { name: 'agencyName', label: 'Travel Agency / Carrier Name *', type: 'text', required: true },
      { name: 'agencyAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'agencyGstin', label: 'GSTIN', type: 'text' },
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'invoiceNo', label: 'Invoice / Ticket No. *', type: 'text', required: true },
      { name: 'issueDate', label: 'Issue Date *', type: 'date', required: true },
      { name: 'employeeName', label: 'Employee Name *', type: 'text', required: true },
      { name: 'employeeId', label: 'Employee ID', type: 'text' },
    ],
  },
  {
    id: 'passengers',
    title: 'Passenger Details',
    icon: 'users',
    fields: [
      { name: 'passengers', label: 'Passengers', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'journey',
    title: 'Journey Details',
    icon: 'map-pin',
    fields: [
      { name: 'travelMode', label: 'Travel Mode *', type: 'select', required: true, options: [
        { value: 'Air', label: 'Air' },
        { value: 'Rail', label: 'Rail' },
        { value: 'Bus', label: 'Bus' },
        { value: 'Cab', label: 'Cab' },
      ] },
      { name: 'originCity', label: 'Origin City *', type: 'text', required: true },
      { name: 'destinationCity', label: 'Destination City *', type: 'text', required: true },
      { name: 'departureDate', label: 'Departure Date *', type: 'date', required: true },
      { name: 'returnDate', label: 'Return Date *', type: 'date', required: true },
      { name: 'classCategory', label: 'Class / Category', type: 'text', placeholder: 'e.g., Economy, 3AC, Sleeper' },
      { name: 'pnr', label: 'PNR / Booking Ref', type: 'text' },
    ],
  },
  {
    id: 'charges',
    title: 'Charges',
    icon: 'calculator',
    fields: [
      { name: 'baseFare', label: 'Base Fare *', type: 'currency', required: true },
      { name: 'taxesFees', label: 'Taxes / Fees (GST/YQ)', type: 'currency', defaultValue: 0 },
      { name: 'serviceCharge', label: 'Agency Service Charge', type: 'currency', defaultValue: 0 },
      { name: 'totalClaim', label: 'Total Claim Amount *', type: 'currency', required: true },
      { name: 'amountInWords', label: 'Amount in Words (Auto)', type: 'readonly' },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'Company Paid', label: 'Company Paid' },
        { value: 'Employee Paid', label: 'Employee Paid (Reimbursement)' },
      ] },
      { name: 'stampSignature', label: 'Stamp / Signature', type: 'image' },
    ],
  },
];

export const ltaBillTemplate: Template = {
  id: 'lta-bill',
  slug: 'lta-bill',
  name: 'LTA Bill',
  shortName: 'LTA Bill',
  description: 'Leave Travel Allowance claim receipt with multi-passenger support',
  category: 'Travel',
  categoryId: 'travel',
  tags: ['LTA', 'Multi-Passenger', 'Reimbursement'],
  icon: 'plane',
  variants: [
    { id: 'standard', name: 'Standard Claim', description: 'LTA claim receipt', paperFormat: 'A4', previewComponent: 'LTAStandard' },
    { id: 'detailed', name: 'Detailed Breakdown', description: 'With passenger-wise breakdown', paperFormat: 'A4', previewComponent: 'LTADetailed' },
  ],
  defaultVariant: 'standard',
  sections: ltaBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const hotelBillSections: FormSection[] = [
  {
    id: 'hotel',
    title: 'Hotel & Stay Details',
    icon: 'building',
    fields: [
      { name: 'hotelName', label: 'Hotel Name *', type: 'text', required: true },
      { name: 'hotelAddress', label: 'Hotel Address *', type: 'textarea', required: true },
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'gstin', label: 'GSTIN', type: 'text' },
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'billNo', label: 'Bill No. *', type: 'text', required: true },
      { name: 'reservationNo', label: 'Reservation No.', type: 'text' },
      { name: 'checkIn', label: 'Check-In Date & Time *', type: 'datetime-local', required: true },
      { name: 'checkOut', label: 'Check-Out Date & Time *', type: 'datetime-local', required: true },
      { name: 'roomNo', label: 'Room No. *', type: 'text', required: true },
      { name: 'roomType', label: 'Room Type *', type: 'select', required: true, options: [
        { value: 'Deluxe', label: 'Deluxe' },
        { value: 'Suite', label: 'Suite' },
        { value: 'Executive', label: 'Executive' },
        { value: 'Standard', label: 'Standard' },
        { value: 'Premium', label: 'Premium' },
      ] },
    ],
  },
  {
    id: 'guest',
    title: 'Guest Details',
    icon: 'user',
    fields: [
      { name: 'guestName', label: 'Guest Name *', type: 'text', required: true },
      { name: 'guestAddress', label: 'Guest Address *', type: 'textarea', required: true },
      { name: 'age', label: 'Age', type: 'number' },
      { name: 'gender', label: 'Gender', type: 'select', options: [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'Other', label: 'Other' },
      ] },
      { name: 'nationality', label: 'Nationality *', type: 'text', required: true, defaultValue: 'Indian' },
      { name: 'companyName', label: 'Company Name', type: 'text' },
      { name: 'companyGstin', label: 'Company GSTIN', type: 'text' },
    ],
  },
  {
    id: 'services',
    title: 'Room & Service Lines',
    icon: 'list',
    fields: [
      { name: 'items', label: 'Services', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Tax & Payment',
    icon: 'calculator',
    fields: [
      { name: 'taxHint', label: 'Tax Hint: 5% up to ₹7,500/night, 18% above', type: 'readonly' },
      { name: 'cgstTotal', label: 'CGST Total (Auto)', type: 'readonly' },
      { name: 'sgstTotal', label: 'SGST Total (Auto)', type: 'readonly' },
      { name: 'advancePaid', label: 'Advance Paid', type: 'currency', defaultValue: 0 },
      { name: 'balanceDue', label: 'Balance / Payment Received *', type: 'currency', required: true },
      { name: 'paymentType', label: 'Payment Type *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'Card', label: 'Card' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Corporate', label: 'Corporate Account' },
      ] },
      { name: 'receptionistSignature', label: 'Receptionist Signature', type: 'image' },
      { name: 'customerSignature', label: 'Customer Signature', type: 'image' },
    ],
  },
];

export const hotelBillTemplate: Template = {
  id: 'hotel-bill',
  slug: 'hotel-bill',
  name: 'Hotel Bill',
  shortName: 'Hotel Bill',
  description: 'Hotel folio & accommodation tax invoice with auto GST slabs',
  category: 'Travel',
  categoryId: 'travel',
  tags: ['GST Slabs', 'Folio', 'Signatures'],
  icon: 'building',
  variants: [
    { id: 'folio', name: 'Hotel Folio', description: 'Standard hotel folio', paperFormat: 'A4', previewComponent: 'HotelFolio' },
    { id: 'tax-invoice', name: 'Tax Invoice', description: 'GST tax invoice format', paperFormat: 'A4', previewComponent: 'HotelTaxInvoice' },
  ],
  defaultVariant: 'folio',
  sections: hotelBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

export const travelTemplates = [ltaBillTemplate, hotelBillTemplate];