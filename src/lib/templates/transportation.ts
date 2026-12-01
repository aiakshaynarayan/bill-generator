import { Template, FormSection, FieldConfig, TemplateVariant } from '@/types';

const fuelBillSections: FormSection[] = [
  {
    id: 'station',
    title: 'Station Details',
    icon: 'building',
    fields: [
      { name: 'stationName', label: 'Petrol Pump / Station Name *', type: 'text', required: true, placeholder: 'e.g., HP Petrol Pump - Sector 18' },
      { name: 'oilCompany', label: 'Oil Company *', type: 'select', required: true, options: [
        { value: 'IndianOil', label: 'IndianOil' },
        { value: 'HP', label: 'Hindustan Petroleum (HP)' },
        { value: 'BPCL', label: 'Bharat Petroleum (BPCL)' },
        { value: 'Shell', label: 'Shell' },
        { value: 'Nayara', label: 'Nayara Energy' },
        { value: 'Custom', label: 'Custom / Other' },
      ] },
      { name: 'stationAddress', label: 'Station Address *', type: 'textarea', required: true, placeholder: 'Full address with city, state, PIN' },
      { name: 'gstNo', label: 'GST No. / VAT TIN', type: 'text', placeholder: 'e.g., 27AAACH1234Z1Z5' },
      { name: 'telNo', label: 'Tel No.', type: 'tel', placeholder: 'e.g., 022-12345678' },
      { name: 'fccId', label: 'FCC ID / MOP / Receipt No.', type: 'text', placeholder: 'FCC/MOP/Receipt number' },
      { name: 'nozzleNo', label: 'Nozzle No.', type: 'text', placeholder: 'e.g., 01' },
      { name: 'productType', label: 'Product Type *', type: 'select', required: true, options: [
        { value: 'Petrol', label: 'Petrol' },
        { value: 'Diesel', label: 'Diesel' },
        { value: 'CNG', label: 'CNG' },
        { value: 'Power/XP95', label: 'Power / XP95' },
      ] },
    ],
  },
  {
    id: 'transaction',
    title: 'Transaction & Vehicle',
    icon: 'truck',
    fields: [
      { name: 'billDate', label: 'Bill Date *', type: 'date', required: true },
      { name: 'billTime', label: 'Bill Time', type: 'time' },
      { name: 'ratePerUnit', label: 'Rate per Liter/Kg *', type: 'currency', required: true, placeholder: 'e.g., 96.50' },
      { name: 'totalAmount', label: 'Total Amount *', type: 'currency', required: true, placeholder: 'e.g., 1000' },
      { name: 'volume', label: 'Volume / Qty (Liters/Kg)', type: 'number', placeholder: 'Auto-calculates if Total Amount entered', step: '0.01' },
      { name: 'vehicleNumber', label: 'Vehicle Number *', type: 'text', required: true, placeholder: 'e.g., MH12AB1234' },
      { name: 'vehicleType', label: 'Vehicle Type', type: 'select', options: [
        { value: '2-Wheeler', label: '2-Wheeler' },
        { value: '4-Wheeler', label: '4-Wheeler' },
        { value: 'Commercial', label: 'Commercial' },
      ] },
      { name: 'customerName', label: 'Customer Name', type: 'text', placeholder: 'Optional' },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Credit Card', label: 'Credit Card' },
        { value: 'Debit Card', label: 'Debit Card' },
        { value: 'Fleet Card', label: 'Fleet Card' },
      ] },
    ],
  },
];

const fuelBillVariants: TemplateVariant[] = [
  { id: 'classic', name: 'Template 1 - Classic', description: 'Standard oil company format', paperFormat: 'thermal-80mm', previewComponent: 'FuelBillClassic' },
  { id: 'modern', name: 'Template 2 - Modern', description: 'Clean modern layout', paperFormat: 'A4', previewComponent: 'FuelBillModern' },
  { id: 'thermal', name: 'Template 3 - Thermal POS', description: '80mm thermal printer style', paperFormat: 'thermal-80mm', previewComponent: 'FuelBillThermal' },
  { id: 'bulk', name: 'Template 4 - Bulk Multi-Bill', description: 'Up to 10 bills in one export', paperFormat: 'A4', previewComponent: 'FuelBillBulk' },
];

export const fuelBillTemplate: Template = {
  id: 'fuel-bill',
  slug: 'fuel-bill',
  name: 'Fuel Bill',
  shortName: 'Fuel Bill',
  description: 'Petrol pump receipts with single & bulk modes, 4+ oil company styles',
  category: 'Transportation',
  categoryId: 'transportation',
  tags: ['Single', 'Bulk (10)', 'Thermal', 'GST'],
  icon: 'fuel',
  variants: fuelBillVariants,
  defaultVariant: 'classic',
  sections: fuelBillSections,
  supportsBulk: true,
  supportsRecurring: false,
  maxBulkItems: 10,
  creditCost: 1,
  isPopular: true,
  seo: {
    title: 'Fuel Bill Generator - Petrol Pump Receipt Maker',
    description: 'Generate professional fuel bills for IndianOil, HP, BPCL, Shell, Nayara. Supports bulk generation up to 10 receipts.',
    keywords: ['fuel bill', 'petrol pump receipt', 'diesel bill', 'petrol receipt', 'bulk fuel bills'],
    faqs: [
      { question: 'Can I generate multiple fuel bills at once?', answer: 'Yes, bulk mode supports up to 10 fuel bills in a single ZIP or combined PDF.' },
      { question: 'Which oil companies are supported?', answer: 'IndianOil, HP, BPCL, Shell, Nayara Energy, plus custom company option.' },
    ],
  },
};

const cabBillSections: FormSection[] = [
  {
    id: 'provider',
    title: 'Provider & Trip Details',
    icon: 'car',
    fields: [
      { name: 'operatorName', label: 'Cab Operator / Agency Name *', type: 'text', required: true, placeholder: 'e.g., Uber, Ola, BluSmart, ABC Cabs' },
      { name: 'driverName', label: 'Driver Name *', type: 'text', required: true },
      { name: 'driverMobile', label: 'Driver Mobile', type: 'tel', placeholder: 'e.g., 9876543210' },
      { name: 'vehicleModel', label: 'Vehicle Model & Number *', type: 'text', required: true, placeholder: 'e.g., Swift Dzire - MH12AB1234' },
      { name: 'rideId', label: 'Ride / CRN ID *', type: 'text', required: true, placeholder: 'Booking reference number' },
      { name: 'tripDate', label: 'Trip Date *', type: 'date', required: true },
      { name: 'pickupTime', label: 'Pickup Time', type: 'time' },
      { name: 'dropTime', label: 'Drop Time', type: 'time' },
    ],
  },
  {
    id: 'route',
    title: 'Route & Fare',
    icon: 'map-pin',
    fields: [
      { name: 'pickupLocation', label: 'Pickup Location *', type: 'text', required: true },
      { name: 'dropLocation', label: 'Drop Location *', type: 'text', required: true },
      { name: 'distance', label: 'Distance (km)', type: 'number', step: '0.1' },
      { name: 'duration', label: 'Duration (minutes)', type: 'number' },
      { name: 'baseFare', label: 'Base Fare *', type: 'currency', required: true },
      { name: 'distanceCharge', label: 'Distance / Time Charge', type: 'currency' },
      { name: 'tollCharges', label: 'Toll / Parking Charges', type: 'currency' },
      { name: 'waitingCharges', label: 'Waiting Charges', type: 'currency' },
      { name: 'gstPercent', label: 'GST / Tax %', type: 'percentage', defaultValue: 5 },
      { name: 'discount', label: 'Discount', type: 'currency' },
      { name: 'totalFare', label: 'Total Fare *', type: 'currency', required: true },
      { name: 'paymentMethod', label: 'Payment Method *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Card', label: 'Credit/Debit Card' },
        { value: 'Wallet', label: 'Wallet' },
      ] },
    ],
  },
];

export const cabBillTemplate: Template = {
  id: 'cab-bill',
  slug: 'cab-bill',
  name: 'Cab Bill',
  shortName: 'Cab Bill',
  description: 'App-style ride receipts & corporate cab invoices',
  category: 'Transportation',
  categoryId: 'transportation',
  tags: ['App Style', 'Corporate', 'GST'],
  icon: 'car',
  variants: [
    { id: 'app', name: 'App Style Receipt', description: 'Uber/Ola style ride receipt', paperFormat: 'thermal-80mm', previewComponent: 'CabBillApp' },
    { id: 'corporate', name: 'Corporate Invoice', description: 'Detailed corporate cab invoice', paperFormat: 'A4', previewComponent: 'CabBillCorporate' },
  ],
  defaultVariant: 'app',
  sections: cabBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: {
    title: 'Cab Bill Generator - Ride Receipt & Invoice Maker',
    description: 'Generate cab bills for Uber, Ola, BluSmart or corporate operators. App-style thermal receipts and detailed invoices.',
    keywords: ['cab bill', 'ride receipt', 'uber receipt', 'ola bill', 'taxi invoice'],
    faqs: [],
  },
};

const parkingReceiptSections: FormSection[] = [
  {
    id: 'facility',
    title: 'Facility & Vehicle Details',
    icon: 'parking-circle',
    fields: [
      { name: 'lotName', label: 'Parking Lot / Mall Name *', type: 'text', required: true },
      { name: 'location', label: 'Location / Address *', type: 'textarea', required: true },
      { name: 'receiptNo', label: 'Receipt No. *', type: 'text', required: true },
      { name: 'vehicleNumber', label: 'Vehicle Number *', type: 'text', required: true },
      { name: 'vehicleType', label: 'Vehicle Type *', type: 'select', required: true, options: [
        { value: 'Car', label: 'Car' },
        { value: 'Bike', label: 'Bike' },
        { value: 'SUV', label: 'SUV' },
        { value: 'Truck', label: 'Truck' },
      ] },
      { name: 'slotNo', label: 'Slot / Zone No.', type: 'text' },
      { name: 'entryDateTime', label: 'Entry Date & Time *', type: 'datetime-local', required: true },
      { name: 'exitDateTime', label: 'Exit Date & Time *', type: 'datetime-local', required: true },
      { name: 'duration', label: 'Duration (auto-calculated)', type: 'readonly' },
      { name: 'rate', label: 'Hourly / Flat Rate *', type: 'currency', required: true },
      { name: 'taxPercent', label: 'Tax %', type: 'percentage', defaultValue: 18 },
      { name: 'totalFare', label: 'Total Fare *', type: 'currency', required: true },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Card', label: 'Card' },
        { value: 'FASTag', label: 'FASTag' },
      ] },
    ],
  },
];

export const parkingReceiptTemplate: Template = {
  id: 'parking-receipt',
  slug: 'parking-receipt',
  name: 'Parking Receipt',
  shortName: 'Parking',
  description: 'Thermal parking lot & garage slips with auto-duration calculation',
  category: 'Transportation',
  categoryId: 'transportation',
  tags: ['Thermal', 'Auto Duration'],
  icon: 'parking-circle',
  variants: [
    { id: 'thermal', name: 'Thermal Slip', description: '80mm thermal parking slip', paperFormat: 'thermal-80mm', previewComponent: 'ParkingThermal' },
    { id: 'standard', name: 'Standard Receipt', description: 'A4 parking receipt', paperFormat: 'A4', previewComponent: 'ParkingStandard' },
  ],
  defaultVariant: 'thermal',
  sections: parkingReceiptSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const maintenanceBillSections: FormSection[] = [
  {
    id: 'workshop',
    title: 'Workshop & Vehicle Details',
    icon: 'wrench',
    fields: [
      { name: 'garageName', label: 'Garage / Service Center Name *', type: 'text', required: true },
      { name: 'garageAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'garageGstin', label: 'GSTIN / Registration', type: 'text' },
      { name: 'invoiceNo', label: 'Invoice No. *', type: 'text', required: true },
      { name: 'serviceDate', label: 'Service Date *', type: 'date', required: true },
      { name: 'customerName', label: 'Customer Name *', type: 'text', required: true },
      { name: 'customerMobile', label: 'Customer Mobile', type: 'tel' },
      { name: 'vehicleMakeModel', label: 'Vehicle Make & Model *', type: 'text', required: true },
      { name: 'registrationNo', label: 'Registration No. *', type: 'text', required: true },
      { name: 'odometerReading', label: 'Odometer Reading (km)', type: 'number' },
      { name: 'nextServiceDue', label: 'Next Service Due (km)', type: 'number' },
    ],
  },
  {
    id: 'items',
    title: 'Line Items (Parts & Labour)',
    icon: 'list',
    fields: [
      { name: 'items', label: 'Service Items', type: 'hidden', defaultValue: [] },
    ],
  },
];

export const maintenanceBillTemplate: Template = {
  id: 'car-bike-maintenance-bill',
  slug: 'car-bike-maintenance-bill',
  name: 'Car/Bike Maintenance Bill',
  shortName: 'Maintenance',
  description: 'Workshop service estimates & tax invoices with parts & labour',
  category: 'Transportation',
  categoryId: 'transportation',
  tags: ['Parts', 'Labour', 'GST'],
  icon: 'wrench',
  variants: [
    { id: 'standard', name: 'Standard Invoice', description: 'Detailed service invoice', paperFormat: 'A4', previewComponent: 'MaintenanceStandard' },
    { id: 'estimate', name: 'Estimate/Quote', description: 'Pre-service estimate', paperFormat: 'A4', previewComponent: 'MaintenanceEstimate' },
  ],
  defaultVariant: 'standard',
  sections: maintenanceBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const transportBillSections: FormSection[] = [
  {
    id: 'company',
    title: 'Transport Company & Branches',
    icon: 'truck',
    fields: [
      { name: 'companyName', label: 'Transport Company Name *', type: 'text', required: true },
      { name: 'companyGstin', label: 'GSTIN *', type: 'text', required: true },
      { name: 'serviceTaxPan', label: 'Service Tax / PAN', type: 'text' },
      { name: 'lrNo', label: 'GC / LR No. *', type: 'text', required: true },
      { name: 'lrDate', label: 'Date *', type: 'date', required: true },
      { name: 'fromBranch', label: 'From Branch *', type: 'text', required: true },
      { name: 'toBranch', label: 'To Branch *', type: 'text', required: true },
      { name: 'vehicleNo', label: 'Vehicle / Truck No. *', type: 'text', required: true },
    ],
  },
  {
    id: 'parties',
    title: 'Consignor & Consignee',
    icon: 'users',
    fields: [
      { name: 'consignorName', label: 'Consignor Name *', type: 'text', required: true },
      { name: 'consignorAddress', label: 'Consignor Address *', type: 'textarea', required: true },
      { name: 'consignorGstin', label: 'Consignor GSTIN', type: 'text' },
      { name: 'consigneeName', label: 'Consignee Name *', type: 'text', required: true },
      { name: 'consigneeAddress', label: 'Consignee Address *', type: 'textarea', required: true },
      { name: 'consigneeGstin', label: 'Consignee GSTIN', type: 'text' },
      { name: 'ewayBillNo', label: 'E-Way Bill No.', type: 'text' },
      { name: 'invoiceRefNo', label: 'Invoice Ref No.', type: 'text' },
    ],
  },
  {
    id: 'cargo',
    title: 'Cargo & Freight Details',
    icon: 'package',
    fields: [
      { name: 'packages', label: 'No. of Packages *', type: 'number', required: true },
      { name: 'goodsDescription', label: 'Description of Goods *', type: 'textarea', required: true },
      { name: 'actualWeight', label: 'Actual Weight (kg) *', type: 'number', required: true },
      { name: 'chargedWeight', label: 'Charged Weight (kg) *', type: 'number', required: true },
      { name: 'freightRate', label: 'Freight Rate *', type: 'currency', required: true },
      { name: 'freightAmount', label: 'Freight Amount *', type: 'currency', required: true },
      { name: 'hamaliCharges', label: 'Hamali / Loading Charges', type: 'currency' },
      { name: 'docketCharges', label: 'Statistical / Docket Charges', type: 'currency' },
      { name: 'gstPercent', label: 'GST %', type: 'percentage' },
      { name: 'paymentBasis', label: 'Payment Basis *', type: 'select', required: true, options: [
        { value: 'Paid', label: 'Paid' },
        { value: 'To Pay', label: 'To Pay' },
        { value: 'TBB', label: 'To Be Billed (TBB)' },
      ] },
    ],
  },
];

export const transportBillTemplate: Template = {
  id: 'transport-bill',
  slug: 'transport-bill',
  name: 'Transport Bill / Lorry Receipt',
  shortName: 'Transport',
  description: 'Goods consignment note (LR/GC) with consignor/consignee details',
  category: 'Transportation',
  categoryId: 'transportation',
  tags: ['LR/GC', 'E-Way Bill', 'GST'],
  icon: 'truck',
  variants: [
    { id: 'standard', name: 'Standard LR', description: 'Classic lorry receipt format', paperFormat: 'A4', previewComponent: 'TransportStandard' },
    { id: 'detailed', name: 'Detailed GC', description: 'Full goods consignment note', paperFormat: 'A4', previewComponent: 'TransportDetailed' },
  ],
  defaultVariant: 'standard',
  sections: transportBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

export const transportationTemplates = [
  fuelBillTemplate,
  cabBillTemplate,
  parkingReceiptTemplate,
  maintenanceBillTemplate,
  transportBillTemplate,
];