'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Search, Filter, ChevronRight, Tag, Star, Zap, Package } from 'lucide-react';
import { allTemplates, templateCategories, TEMPLATE_STATS } from '@/lib/template-registry';
import { Template } from '@/types';

interface TemplateCardProps {
  template: Template;
  onClick: () => void;
}

function TemplateCard({ template, onClick }: TemplateCardProps) {
  return (
    <Card 
      onClick={onClick} 
      className="cursor-pointer transition-all hover:shadow-lg hover:border-primary/50 group"
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-lg font-bold text-primary">{template.shortName.slice(0, 3).toUpperCase()}</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-foreground">{template.name}</h3>
                {template.isNew && <Badge variant="destructive" className="text-xs">New</Badge>}
                {template.isPopular && <Badge variant="default" className="text-xs">Popular</Badge>}
              </div>
              <p className="text-sm text-muted-foreground line-clamp-1">{template.description}</p>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs whitespace-nowrap">{template.category}</Badge>
        </div>
        
        <div className="mt-4 flex flex-wrap gap-1">
          {template.tags.map(tag => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Zap className="h-3 w-3" />
              {template.creditCost} Credit
            </span>
            {template.supportsBulk && (
              <span className="flex items-center gap-1">
                <Package className="h-3 w-3" />
                Bulk: {template.maxBulkItems}
              </span>
            )}
            {template.supportsRecurring && (
              <span className="flex items-center gap-1">
                <Package className="h-3 w-3" />
                Recurring: {template.maxRecurringMonths} months
              </span>
            )}
          </div>
          <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}

export function TemplateDirectory() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  
  const filteredTemplates = allTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || template.categoryId === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
  
  const categoryCounts = templateCategories.map(cat => ({
    ...cat,
    count: allTemplates.filter(t => t.categoryId === cat.id).length,
  }));
  
  return (
    <section id="templates" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            All <span className="text-primary">30</span> Professional Templates
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Instant bill, invoice & receipt generator. Live preview, bulk export, PDF download.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center mb-8">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 text-sm bg-background border rounded-lg focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="h-10 px-4 py-2 text-sm bg-background border rounded-lg focus:ring-2 focus:ring-ring"
              >
                <option value="all">All Categories ({TEMPLATE_STATS.total})</option>
                {categoryCounts.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categoryCounts.map(cat => (
              <Badge 
                key={cat.id} 
                variant={selectedCategory === cat.id ? 'default' : 'outline'} 
                className="cursor-pointer hover:bg-accent"
                onClick={() => setSelectedCategory(selectedCategory === cat.id ? 'all' : cat.id)}
              >
                {cat.name} ({cat.count})
              </Badge>
            ))}
          </div>
        </div>
        
        <div className={cn(
          'gap-4',
          viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'flex flex-col'
        )}>
          {filteredTemplates.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No templates match your search.</p>
            </div>
          ) : (
            filteredTemplates.map(template => (
              <TemplateCard 
                key={template.slug} 
                template={template} 
                onClick={() => window.location.href = `/generator/${template.slug}`} 
              />
            ))
          )}
        </div>
        
        {filteredTemplates.length > 0 && (
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Showing {filteredTemplates.length} of {TEMPLATE_STATS.total} templates
          </p>
        )}
      </div>
    </section>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 text-sm">
            <Star className="h-3 w-3 mr-1" />
            10 Free Credits on Signup • No Subscription • Pay per Use
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Professional <span className="text-primary">Bill & Receipt</span> Generator
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Create 30+ types of bills, invoices & receipts instantly. Live preview, bulk generation, 
            PDF/ZIP export, GST compliance — all in your browser. First download free!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <a href="/generator/fuel-bill">Start Creating Free →</a>
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
              <a href="#templates">Browse All Templates</a>
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <StatCard value="30+" label="Templates" icon={Package} />
            <StatCard value="11" label="Categories" icon={Tag} />
            <StatCard value="100%" label="Browser-Based" icon={Zap} />
            <StatCard value="Free" label="First Download" icon={Star} />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ value, label, icon: Icon }: { value: string; label: string; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="p-4 bg-background border rounded-xl">
      <div className="flex justify-center mb-2">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}