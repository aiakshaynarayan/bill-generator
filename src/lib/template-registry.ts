import { Template, TemplateCategory } from '@/types';
import { transportationTemplates } from './templates/transportation';
import { housingTemplates } from './templates/housing';
import { salaryTemplates } from './templates/salary';
import { foodDiningTemplates } from './templates/food-dining';
import { healthcareTemplates } from './templates/healthcare';
import { shoppingTemplates } from './templates/shopping';
import { utilitiesTemplates } from './templates/utilities';
import { travelTemplates } from './templates/travel';
import { healthFitnessTemplates } from './templates/health-fitness';
import { generalServiceEducationFinanceTemplates } from './templates/general-services-education-finance';

export const allTemplates: Template[] = [
  ...transportationTemplates,
  ...housingTemplates,
  ...salaryTemplates,
  ...foodDiningTemplates,
  ...healthcareTemplates,
  ...shoppingTemplates,
  ...utilitiesTemplates,
  ...travelTemplates,
  ...healthFitnessTemplates,
  ...generalServiceEducationFinanceTemplates,
];

export const templateCategories: TemplateCategory[] = [
  {
    id: 'transportation',
    name: 'Transportation',
    icon: 'truck',
    description: 'Fuel, cab, parking, maintenance & transport bills',
    templates: transportationTemplates.map(t => t.id),
  },
  {
    id: 'housing',
    name: 'Housing',
    icon: 'home',
    description: 'Rent receipts with HRA compliance',
    templates: housingTemplates.map(t => t.id),
  },
  {
    id: 'salary',
    name: 'Salary',
    icon: 'users',
    description: 'Driver salary & daily helper receipts',
    templates: salaryTemplates.map(t => t.id),
  },
  {
    id: 'food-dining',
    name: 'Food & Dining',
    icon: 'utensils',
    description: 'Restaurant & food delivery invoices',
    templates: foodDiningTemplates.map(t => t.id),
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: 'hospital',
    description: 'Medical & pharmacy bills',
    templates: healthcareTemplates.map(t => t.id),
  },
  {
    id: 'shopping',
    name: 'Shopping',
    icon: 'shopping-cart',
    description: 'Grocery, retail, books, e-commerce, electronics, stationery',
    templates: shoppingTemplates.map(t => t.id),
  },
  {
    id: 'utilities',
    name: 'Utilities',
    icon: 'wifi',
    description: 'Internet, recharge & newspaper bills',
    templates: utilitiesTemplates.map(t => t.id),
  },
  {
    id: 'travel',
    name: 'Travel',
    icon: 'plane',
    description: 'LTA & hotel bills',
    templates: travelTemplates.map(t => t.id),
  },
  {
    id: 'health-fitness',
    name: 'Health & Fitness',
    icon: 'dumbbell',
    description: 'Gym membership receipts',
    templates: healthFitnessTemplates.map(t => t.id),
  },
  {
    id: 'general',
    name: 'General',
    icon: 'file-text',
    description: 'Universal cash memo & commercial invoice',
    templates: [generalServiceEducationFinanceTemplates[0].id],
  },
  {
    id: 'services',
    name: 'Services',
    icon: 'heart',
    description: 'Donation & laundry receipts',
    templates: [generalServiceEducationFinanceTemplates[1].id, generalServiceEducationFinanceTemplates[3].id],
  },
  {
    id: 'education',
    name: 'Education',
    icon: 'graduation-cap',
    description: 'School fee & CEA reimbursement',
    templates: [generalServiceEducationFinanceTemplates[2].id, generalServiceEducationFinanceTemplates[5].id],
  },
  {
    id: 'finance',
    name: 'Finance',
    icon: 'coins',
    description: 'Cash voucher & petty cash',
    templates: [generalServiceEducationFinanceTemplates[4].id],
  },
];

export function getTemplateBySlug(slug: string): Template | undefined {
  return allTemplates.find(t => t.slug === slug);
}

export function getTemplateById(id: string): Template | undefined {
  return allTemplates.find(t => t.id === id);
}

export function getTemplatesByCategory(categoryId: string): Template[] {
  return allTemplates.filter(t => t.categoryId === categoryId);
}

export function getAllTemplateSlugs(): string[] {
  return allTemplates.map(t => t.slug);
}

export const TEMPLATE_STATS = {
  total: allTemplates.length,
  categories: templateCategories.length,
  withBulk: allTemplates.filter(t => t.supportsBulk).length,
  withRecurring: allTemplates.filter(t => t.supportsRecurring).length,
  popular: allTemplates.filter(t => t.isPopular).length,
  new: allTemplates.filter(t => t.isNew).length,
};