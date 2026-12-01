import { formatCurrency as fmtCurrency, formatNumber as fmtNumber, CURRENCIES, GST_RATES, GST_TYPES, GSTType, PAPER_FORMATS, PaperFormat } from '@/types';

export function formatCurrency(amount: number, currencyCode: string = 'INR'): string {
  return fmtCurrency(amount, currencyCode);
}

export function formatNumber(num: number, currencyCode: string = 'INR'): string {
  return fmtNumber(num, currencyCode);
}

export function calculateGST(
  amount: number,
  gstPercent: number,
  gstType: GSTType = 'cgst-sgst'
): { cgst: number; sgst: number; igst: number; total: number } {
  const taxAmount = amount * (gstPercent / 100);
  
  switch (gstType) {
    case 'cgst-sgst':
      return {
        cgst: taxAmount / 2,
        sgst: taxAmount / 2,
        igst: 0,
        total: taxAmount,
      };
    case 'igst':
      return {
        cgst: 0,
        sgst: 0,
        igst: taxAmount,
        total: taxAmount,
      };
    case 'vat':
      return {
        cgst: 0,
        sgst: 0,
        igst: 0,
        total: taxAmount,
      };
    default:
      return {
        cgst: 0,
        sgst: 0,
        igst: 0,
        total: 0,
      };
  }
}

export function calculateLineItem(
  quantity: number,
  rate: number,
  taxPercent: number = 0,
  gstType: GSTType = 'cgst-sgst',
  discount: number = 0
): {
  baseAmount: number;
  discountAmount: number;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  total: number;
} {
  const baseAmount = quantity * rate;
  const discountAmount = baseAmount * (discount / 100);
  const taxableAmount = baseAmount - discountAmount;
  const gst = calculateGST(taxableAmount, taxPercent, gstType);
  
  return {
    baseAmount,
    discountAmount,
    taxableAmount,
    cgst: gst.cgst,
    sgst: gst.sgst,
    igst: gst.igst,
    totalTax: gst.total,
    total: taxableAmount + gst.total,
  };
}

export function calculateTotals(
  items: Array<{ quantity: number; rate: number; taxPercent: number; gstType?: GSTType; discount?: number }>,
  globalDiscount: number = 0,
  shipping: number = 0,
  gstType: GSTType = 'cgst-sgst'
): {
  subtotal: number;
  totalDiscount: number;
  taxableAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  shipping: number;
  grandTotal: number;
} {
  let subtotal = 0;
  let cgst = 0;
  let sgst = 0;
  let igst = 0;
  
  items.forEach(item => {
    const calc = calculateLineItem(
      item.quantity,
      item.rate,
      item.taxPercent,
      item.gstType || gstType,
      item.discount || 0
    );
    subtotal += calc.baseAmount;
    cgst += calc.cgst;
    sgst += calc.sgst;
    igst += calc.igst;
  });
  
  const totalDiscount = subtotal * (globalDiscount / 100);
  const taxableAmount = subtotal - totalDiscount;
  const totalTax = cgst + sgst + igst;
  const grandTotal = taxableAmount + totalTax + shipping;
  
  return {
    subtotal,
    totalDiscount,
    taxableAmount,
    cgst,
    sgst,
    igst,
    totalTax,
    shipping,
    grandTotal,
  };
}

export function generateInvoiceNumber(prefix: string = 'INV'): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `${prefix}-${year}${month}${day}-${random}`;
}

export function generateReceiptNumber(prefix: string = 'RCP'): string {
  const now = new Date();
  const timestamp = now.getTime().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}-${timestamp}${random}`;
}

export function generateLRNumber(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
  return `LR${year}${month}${random}`;
}

const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
const TEENS = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function convertHundreds(num: number): string {
  let result = '';
  if (num >= 100) {
    result += ONES[Math.floor(num / 100)] + ' Hundred';
    num %= 100;
    if (num > 0) result += ' ';
  }
  if (num >= 20) {
    result += TENS[Math.floor(num / 10)];
    num %= 10;
    if (num > 0) result += ' ' + ONES[num];
  } else if (num >= 10) {
    result += TEENS[num - 10];
  } else if (num > 0) {
    result += ONES[num];
  }
  return result;
}

export function numberToWordsIndian(num: number): string {
  if (num === 0) return 'Zero';
  
  const crore = Math.floor(num / 10000000);
  num %= 10000000;
  const lakh = Math.floor(num / 100000);
  num %= 100000;
  const thousand = Math.floor(num / 1000);
  num %= 1000;
  const hundred = num;
  
  let result = '';
  if (crore > 0) result += convertHundreds(crore) + ' Crore ';
  if (lakh > 0) result += convertHundreds(lakh) + ' Lakh ';
  if (thousand > 0) result += convertHundreds(thousand) + ' Thousand ';
  if (hundred > 0) result += convertHundreds(hundred);
  
  return result.trim();
}

export function numberToWordsInternational(num: number): string {
  if (num === 0) return 'Zero';
  
  const billion = Math.floor(num / 1000000000);
  num %= 1000000000;
  const million = Math.floor(num / 1000000);
  num %= 1000000;
  const thousand = Math.floor(num / 1000);
  num %= 1000;
  const hundred = num;
  
  let result = '';
  if (billion > 0) result += convertHundreds(billion) + ' Billion ';
  if (million > 0) result += convertHundreds(million) + ' Million ';
  if (thousand > 0) result += convertHundreds(thousand) + ' Thousand ';
  if (hundred > 0) result += convertHundreds(hundred);
  
  return result.trim();
}

export function numberToWords(num: number, system: 'indian' | 'international' = 'indian'): string {
  return system === 'indian' ? numberToWordsIndian(num) : numberToWordsInternational(num);
}

export function formatAmountInWords(amount: number, currencyCode: string = 'INR', system: 'indian' | 'international' = 'indian'): string {
  const currency = CURRENCIES.find(c => c.code === currencyCode) || CURRENCIES[0];
  const wholeAmount = Math.floor(amount);
  const paise = Math.round((amount - wholeAmount) * 100);
  
  let result = numberToWords(wholeAmount, system) + ' ' + currency.name;
  if (paise > 0) {
    result += ' and ' + numberToWords(paise, system) + ' Paise';
  }
  result += ' Only';
  return result;
}

export function getPaperFormat(formatId: string): PaperFormat | undefined {
  return PAPER_FORMATS.find(f => f.id === formatId);
}

export function getCurrency(currencyCode: string) {
  return CURRENCIES.find(c => c.code === currencyCode) || CURRENCIES[0];
}

export function getGSTRateOptions() {
  return GST_RATES.map(rate => ({ value: rate.toString(), label: `${rate}%` }));
}

export function getGSTTypeOptions() {
  return GST_TYPES.map(type => ({ 
    value: type, 
    label: type === 'cgst-sgst' ? 'CGST + SGST (Intra-State)' : 
           type === 'igst' ? 'IGST (Inter-State)' : 
           type === 'vat' ? 'VAT' : 'No Tax'
  }));
}

export function getPaymentModeOptions() {
  return [
    'Cash', 'UPI', 'Credit Card', 'Debit Card', 'Net Banking',
    'Cheque', 'Bank Transfer', 'Wallet', 'Fleet Card', 'Other'
  ].map(mode => ({ value: mode, label: mode }));
}

export function validateGSTIN(gstin: string): boolean {
  const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return gstinRegex.test(gstin);
}

export function validatePAN(pan: string): boolean {
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return panRegex.test(pan);
}

export function validateIFSC(ifsc: string): boolean {
  const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
  return ifscRegex.test(ifsc);
}

export function roundToNearest(amount: number, precision: number = 2): number {
  const factor = Math.pow(10, precision);
  return Math.round(amount * factor) / factor;
}

export function calculateRoundOff(amount: number): number {
  const rounded = Math.round(amount);
  return rounded - amount;
}