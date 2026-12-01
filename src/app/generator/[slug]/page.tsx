import { Header, AnnouncementBanner } from '@/components/layout/Header';
import { GeneratorStudio } from '@/components/generator/GeneratorStudio';
import { getTemplateBySlug, allTemplates } from '@/lib/template-registry';
import { AppProvider } from '@/hooks/useApp';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface GeneratorPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: GeneratorPageProps): Promise<Metadata> {
  const template = getTemplateBySlug(params.slug);
  if (!template) {
    return { title: 'Template Not Found' };
  }
  
  return {
    title: `${template.name} Generator - BillGenerator`,
    description: template.seo?.description || `Generate professional ${template.name.toLowerCase()} instantly. Live preview, PDF download, GST compliant.`,
    keywords: template.seo?.keywords || [template.name.toLowerCase(), 'generator', 'invoice', 'receipt'],
  };
}

export default function GeneratorPage({ params }: GeneratorPageProps) {
  const template = getTemplateBySlug(params.slug);
  
  if (!template) {
    notFound();
  }
  
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col">
        <AnnouncementBanner 
          message="🎉 New: 12-Month Recurring Rent Receipts & Bulk Fuel Bills now available!" 
          onDismiss={() => {}}
        />
        <Header />
        <main className="flex-1">
          <GeneratorStudio />
        </main>
      </div>
    </AppProvider>
  );
}

export function generateStaticParams() {
  return allTemplates.map(template => ({
    slug: template.slug,
  }));
}
