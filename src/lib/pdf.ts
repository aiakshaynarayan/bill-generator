import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { PaperFormat } from '@/types';

export interface PDFOptions {
  format: PaperFormat;
  filename: string;
  margin?: number;
  scale?: number;
  quality?: number;
}

export async function generatePDFFromElement(
  element: HTMLElement,
  options: PDFOptions
): Promise<void> {
  const { format, filename, margin = 10, scale = 2, quality = 0.98 } = options;
  
  const canvas = await html2canvas(element, {
    scale,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
    width: element.scrollWidth,
    height: element.scrollHeight,
  });
  
  const imgData = canvas.toDataURL('image/jpeg', quality);
  
  const pdf = new jsPDF({
    orientation: format.height > format.width ? 'portrait' : 'landscape',
    unit: 'mm',
    format: [format.width, format.height],
  });
  
  const pdfWidth = format.width - (margin * 2);
  const pdfHeight = format.height - (margin * 2);
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;
  const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
  
  const finalWidth = imgWidth * ratio;
  const finalHeight = imgHeight * ratio;
  const x = (format.width - finalWidth) / 2;
  const y = (format.height - finalHeight) / 2;
  
  pdf.addImage(imgData, 'JPEG', x, y, finalWidth, finalHeight);
  pdf.save(filename);
}

export async function generateMultiPagePDF(
  elements: HTMLElement[],
  options: PDFOptions
): Promise<void> {
  const { format, filename, margin = 10, scale = 2, quality = 0.98 } = options;
  
  const pdf = new jsPDF({
    orientation: format.height > format.width ? 'portrait' : 'landscape',
    unit: 'mm',
    format: [format.width, format.height],
  });
  
  for (let i = 0; i < elements.length; i++) {
    const element = elements[i];
    const canvas = await html2canvas(element, {
      scale,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: element.scrollWidth,
      height: element.scrollHeight,
    });
    
    const imgData = canvas.toDataURL('image/jpeg', quality);
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const pdfWidth = format.width - (margin * 2);
    const pdfHeight = format.height - (margin * 2);
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
    
    const finalWidth = imgWidth * ratio;
    const finalHeight = imgHeight * ratio;
    const x = (format.width - finalWidth) / 2;
    const y = (format.height - finalHeight) / 2;
    
    if (i > 0) {
      pdf.addPage([format.width, format.height], orientation);
    }
    
    pdf.addImage(imgData, 'JPEG', x, y, finalWidth, finalHeight);
  }
  
  pdf.save(filename);
}

export async function generateZIPFromElements(
  elements: HTMLElement[],
  baseFilename: string,
  format: PaperFormat,
  options: { scale?: number; quality?: number } = {}
): Promise<void> {
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();
  
  const { scale = 2, quality = 0.98 } = options;
  
  for (let i = 0; i < elements.length; i++) {
    const element = elements[i];
    const canvas = await html2canvas(element, {
      scale,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });
    
    const imgData = canvas.toDataURL('image/jpeg', quality);
    const base64Data = imgData.split(',')[1];
    zip.file(`${baseFilename}_${i + 1}.jpg`, base64Data, { base64: true });
  }
  
  const content = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(content);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${baseFilename}.zip`;
  a.click();
  URL.revokeObjectURL(url);
}

export function getPaperDimensions(format: PaperFormat): { width: number; height: number } {
  return { width: format.width, height: format.height };
}

export function mmToPx(mm: number, dpi: number = 96): number {
  return mm * dpi / 25.4;
}

export function pxToMm(px: number, dpi: number = 96): number {
  return px * 25.4 / dpi;
}

export const A4_WIDTH_MM = 210;
export const A4_HEIGHT_MM = 297;
export const A5_WIDTH_MM = 148;
export const A5_HEIGHT_MM = 210;
export const THERMAL_80MM_WIDTH_MM = 80;
export const THERMAL_80MM_HEIGHT_MM = 297;
export const COMPACT_SLIP_WIDTH_MM = 100;
export const COMPACT_SLIP_HEIGHT_MM = 180;