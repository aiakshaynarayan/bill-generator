import { Template, FormSection, TemplateVariant } from '@/types';

const restaurantBillSections: FormSection[] = [
  {
    id: 'restaurant',
    title: 'Restaurant & Order Details',
    icon: 'utensils',
    fields: [
      { name: 'restaurantName', label: 'Restaurant Name *', type: 'text', required: true },
      { name: 'restaurantAddress', label: 'Address *', type: 'textarea', required: true },
      { name: 'phone', label: 'Phone', type: 'tel' },
      { name: 'fssaiNo', label: 'FSSAI No.', type: 'text' },
      { name: 'gstin', label: 'GSTIN', type: 'text' },
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'tableNo', label: 'Table No.', type: 'text' },
      { name: 'billNo', label: 'Bill / Order No. *', type: 'text', required: true },
      { name: 'billDate', label: 'Bill Date *', type: 'date', required: true },
      { name: 'billTime', label: 'Bill Time *', type: 'time', required: true },
      { name: 'customerName', label: 'Customer Name', type: 'text' },
      { name: 'cashierName', label: 'Cashier / Steward Name', type: 'text' },
    ],
  },
  {
    id: 'items',
    title: 'Itemized Menu',
    icon: 'list',
    fields: [
      { name: 'items', label: 'Menu Items', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'totals',
    title: 'Totals & Payment',
    icon: 'calculator',
    fields: [
      { name: 'subtotal', label: 'Subtotal (Auto)', type: 'readonly' },
      { name: 'cgstPercent', label: 'CGST %', type: 'percentage', defaultValue: 2.5 },
      { name: 'sgstPercent', label: 'SGST %', type: 'percentage', defaultValue: 2.5 },
      { name: 'serviceCharge', label: 'Service Charge / Packing', type: 'currency', defaultValue: 0 },
      { name: 'discount', label: 'Discount', type: 'currency', defaultValue: 0 },
      { name: 'roundOff', label: 'Round Off', type: 'currency', defaultValue: 0 },
      { name: 'grandTotal', label: 'Grand Total *', type: 'currency', required: true },
      { name: 'paymentMethod', label: 'Payment Method *', type: 'select', required: true, options: [
        { value: 'Cash', label: 'Cash' },
        { value: 'UPI', label: 'UPI' },
        { value: 'Card', label: 'Credit/Debit Card' },
        { value: 'Wallet', label: 'Wallet' },
      ] },
    ],
  },
];

export const restaurantBillTemplate: Template = {
  id: 'restaurant-bill',
  slug: 'restaurant-bill',
  name: 'Restaurant Bill',
  shortName: 'Restaurant',
  description: 'Thermal POS & fine-dining tax invoice with 4 template styles',
  category: 'Food & Dining',
  categoryId: 'food-dining',
  tags: ['Thermal POS', 'Fine Dining', 'GST Split', '4 Styles'],
  icon: 'utensils',
  variants: [
    { id: 'thermal', name: 'Thermal POS (80mm)', description: 'Standard 80mm thermal receipt', paperFormat: 'thermal-80mm', previewComponent: 'RestaurantThermal' },
    { id: 'fine-dining', name: 'Fine Dining Invoice', description: 'Elegant A4 tax invoice', paperFormat: 'A4', previewComponent: 'RestaurantFineDining' },
    { id: 'compact', name: 'Compact Slip', description: 'Minimal receipt for quick service', paperFormat: 'compact-slip', previewComponent: 'RestaurantCompact' },
    { id: 'detailed', name: 'Detailed GST Invoice', description: 'Full GST breakdown', paperFormat: 'A4', previewComponent: 'RestaurantDetailed' },
  ],
  defaultVariant: 'thermal',
  sections: restaurantBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  isPopular: true,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

const mealBillSections: FormSection[] = [
  {
    id: 'platform',
    title: 'Platform & Restaurant',
    icon: 'globe',
    fields: [
      { name: 'platform', label: 'Delivery Platform *', type: 'select', required: true, options: [
        { value: 'Swiggy', label: 'Swiggy' },
        { value: 'Zomato', label: 'Zomato' },
        { value: 'EatClub', label: 'EatClub' },
        { value: 'Direct', label: 'Direct Restaurant' },
        { value: 'Custom', label: 'Custom' },
      ] },
      { name: 'orderId', label: 'Order ID *', type: 'text', required: true },
      { name: 'invoiceNo', label: 'Invoice No. *', type: 'text', required: true },
      { name: 'orderDateTime', label: 'Order Date & Time *', type: 'datetime-local', required: true },
      { name: 'restaurantName', label: 'Restaurant Name *', type: 'text', required: true },
      { name: 'restaurantAddress', label: 'Restaurant Address *', type: 'textarea', required: true },
      { name: 'restaurantGstin', label: 'Restaurant GSTIN', type: 'text' },
      { name: 'restaurantFssai', label: 'Restaurant FSSAI', type: 'text' },
    ],
  },
  {
    id: 'customer',
    title: 'Customer & Delivery',
    icon: 'user',
    fields: [
      { name: 'customerName', label: 'Customer Name *', type: 'text', required: true },
      { name: 'deliveryAddress', label: 'Delivery Address *', type: 'textarea', required: true },
    ],
  },
  {
    id: 'items',
    title: 'Line Items',
    icon: 'list',
    fields: [
      { name: 'items', label: 'Food Items', type: 'hidden', defaultValue: [] },
    ],
  },
  {
    id: 'charges',
    title: 'Charges & Totals',
    icon: 'calculator',
    fields: [
      { name: 'packagingCharges', label: 'Packaging Charges', type: 'currency', defaultValue: 0 },
      { name: 'deliveryFee', label: 'Delivery Fee', type: 'currency', defaultValue: 0 },
      { name: 'platformFee', label: 'Platform Fee', type: 'currency', defaultValue: 0 },
      { name: 'discount', label: 'Discount / Coupon', type: 'currency', defaultValue: 0 },
      { name: 'grandTotal', label: 'Grand Total *', type: 'currency', required: true },
      { name: 'paymentMode', label: 'Payment Mode *', type: 'select', required: true, options: [
        { value: 'UPI', label: 'UPI' },
        { value: 'Card', label: 'Card' },
        { value: 'Wallet', label: 'Wallet' },
        { value: 'COD', label: 'Cash on Delivery' },
      ] },
    ],
  },
];

export const mealBillTemplate: Template = {
  id: 'meal-bill',
  slug: 'meal-bill',
  name: 'Meal Bill / Food Delivery Invoice',
  shortName: 'Meal Bill',
  description: 'Aggregator/platform tax invoice (Swiggy, Zomato style)',
  category: 'Food & Dining',
  categoryId: 'food-dining',
  tags: ['Platform', 'Delivery', 'GST'],
  icon: 'truck',
  variants: [
    { id: 'platform', name: 'Platform Style', description: 'Swiggy/Zomato style invoice', paperFormat: 'A4', previewComponent: 'MealPlatform' },
    { id: 'restaurant', name: 'Restaurant Direct', description: 'Direct restaurant delivery invoice', paperFormat: 'A4', previewComponent: 'MealRestaurant' },
  ],
  defaultVariant: 'platform',
  sections: mealBillSections,
  supportsBulk: false,
  supportsRecurring: false,
  creditCost: 1,
  seo: { title: '', description: '', keywords: [], faqs: [] },
};

export const foodDiningTemplates = [restaurantBillTemplate, mealBillTemplate];