'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Menu, X, Search, CreditCard, BookOpen, LogIn, UserPlus, ShoppingBag, Bell } from 'lucide-react';
import { useApp } from '@/hooks/useApp';

export function Header() {
  const { templates, creditWallet, currentTemplate, setCurrentTemplate, purchaseCredits } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  
  const filteredTemplates = templates.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleTemplateSelect = (slug: string) => {
    setCurrentTemplate(slug);
    setCommandPaletteOpen(false);
  };
  
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
            
            <Link href="/" className="flex items-center gap-2" aria-label="Bill Generator Home">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">INV</span>
              </div>
              <span className="font-bold text-lg hidden sm:block">BillGenerator</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-4">
              <Link href="/#templates" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Templates
              </Link>
              <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
              <Link href="/guides" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Guides
              </Link>
            </nav>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search templates... (Cmd+K)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setCommandPaletteOpen(true)}
                className="h-9 w-64 pl-10 pr-4 text-sm bg-muted border-0 focus:bg-background focus:ring-2 focus:ring-ring rounded-md placeholder:text-muted-foreground"
              />
              {commandPaletteOpen && searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-background border rounded-lg shadow-lg p-2 max-h-60 overflow-auto z-50">
                  {filteredTemplates.slice(0, 10).map(template => (
                    <button
                      key={template.slug}
                      onClick={() => handleTemplateSelect(template.slug)}
                      className={cn(
                        'w-full flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors text-left',
                        currentTemplate?.slug === template.slug && 'bg-primary/10'
                      )}
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">{template.shortName.slice(0, 3).toUpperCase()}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{template.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{template.category}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">{template.creditCost} Credit</Badge>
                    </button>
                  ))}
                  {filteredTemplates.length === 0 && (
                    <p className="px-2 py-4 text-sm text-muted-foreground text-center">No templates found</p>
                  )}
                </div>
              )}
            </div>
            
            <Button variant="secondary" size="sm" onClick={() => setCommandPaletteOpen(true)}>
              <span className="kbd-font text-xs px-1.5 py-0.5 bg-muted rounded">⌘</span>
              <span className="kbd-font text-xs px-1.5 py-0.5 bg-muted rounded ml-1">K</span>
            </Button>
            
            <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              <span>{creditWallet.balance} Credits</span>
            </Button>
            
            <Button variant="secondary" size="sm" onClick={() => purchaseCredits(10, 100, 'Credit Pack - 10 Credits')}>
              <ShoppingBag className="h-4 w-4 mr-1" />
              Buy Credits
            </Button>
            
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Log In</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/signup">Sign Up Free</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-80 bg-background border-l shadow-xl p-6">
            <div className="flex justify-end mb-6">
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="flex flex-col gap-4">
              <Link href="/" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link href="/#templates" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Templates</Link>
              <Link href="/pricing" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
              <Link href="/guides" className="text-lg font-medium" onClick={() => setMobileMenuOpen(false)}>Guides</Link>
              <div className="border-t pt-4 mt-4">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)}>Log In</Link>
                </Button>
                <Button className="w-full justify-start" asChild>
                  <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>Sign Up Free</Link>
                </Button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

export function AnnouncementBanner({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return (
    <div className="bg-primary/10 border-b border-primary/20 px-4 py-2 flex items-center justify-between">
      <span className="text-sm text-primary-foreground">{message}</span>
      <Button variant="ghost" size="icon" onClick={onDismiss}>
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}