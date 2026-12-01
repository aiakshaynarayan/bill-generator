'use client';

import React from 'react';
import { Header, AnnouncementBanner } from '@/components/layout/Header';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Check, X, CreditCard, Zap, Shield, Users, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Perfect for occasional use',
    credits: 10,
    price: 100,
    originalPrice: 150,
    features: [
      '10 Credits (₹10 per bill)',
      'All 30+ templates',
      'Live preview & PDF download',
      'Bulk generation (up to 10)',
      '12-month recurring receipts',
      'Local storage drafts',
      'Email support',
    ],
    notIncluded: ['Priority support', 'Custom branding', 'API access'],
    popular: false,
    cta: 'Buy 10 Credits',
  },
  {
    name: 'Professional',
    description: 'Best for regular business use',
    credits: 50,
    price: 450,
    originalPrice: 750,
    features: [
      '50 Credits (₹9 per bill)',
      'All 30+ templates',
      'Live preview & PDF download',
      'Bulk generation (up to 10)',
      '12-month recurring receipts',
      'Cloud backup & sync',
      'Priority email support',
      'Custom logo & signature',
      'Saved profiles & templates',
    ],
    notIncluded: ['API access', 'Team collaboration'],
    popular: true,
    cta: 'Buy 50 Credits (Save 40%)',
  },
  {
    name: 'Enterprise',
    description: 'For teams & high volume',
    credits: 200,
    price: 1500,
    originalPrice: 3000,
    features: [
      '200 Credits (₹7.5 per bill)',
      'All 30+ templates',
      'Live preview & PDF download',
      'Unlimited bulk generation',
      '12-month recurring receipts',
      'Cloud backup & sync',
      'Priority 24/7 support',
      'Custom branding & white-label',
      'Team collaboration (5 seats)',
      'API access (coming soon)',
      'Custom template requests',
      'Dedicated account manager',
    ],
    notIncluded: [],
    popular: false,
    cta: 'Contact Sales',
    enterprise: true,
  },
];

const creditPacks = [
  { credits: 5, price: 60, perCredit: 12 },
  { credits: 20, price: 180, perCredit: 9, popular: true },
  { credits: 100, price: 800, perCredit: 8 },
  { credits: 500, price: 3500, perCredit: 7 },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBanner 
        message="💰 Pay-as-you-go: Credits never expire. No subscriptions. First download free!" 
        onDismiss={() => {}}
      />
      <Header />
      <main className="flex-1">
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <Badge variant="secondary" className="mb-6 inline-flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Simple, Transparent Pricing
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Pay Only for What You Use
            </h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              No monthly subscriptions. Credits never expire. First download is free. 
              Buy credit packs as you need them — the more you buy, the less you pay per bill.
            </p>
          </div>
        </section>
        
        <section className="py-10">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingPlans.map((plan) => (
                <Card key={plan.name} className={cn(
                  'relative flex flex-col',
                  plan.popular && 'border-primary ring-2 ring-primary'
                )}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant="default" className="px-3 py-1">Most Popular</Badge>
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="mb-6">
                      <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                      <p className="text-muted-foreground text-sm">{plan.description}</p>
                    </div>
                    
                    <div className="mb-6">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-4xl font-bold">₹{plan.price}</span>
                        {plan.originalPrice && (
                          <span className="text-lg text-muted-foreground line-through">₹{plan.originalPrice}</span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {plan.credits} Credits • ₹{Math.round(plan.price / plan.credits)}/bill
                      </p>
                    </div>
                    
                    <ul className="space-y-3 mb-6 flex-1">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm">
                          <Check className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                      {plan.notIncluded.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <X className="h-5 w-5 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className="w-full" 
                      variant={plan.popular ? 'default' : 'outline'}
                      size="lg"
                      onClick={() => alert(`${plan.cta} clicked`)}
                    >
                      {plan.cta}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section className="py-10">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl font-bold text-center mb-8">Or Buy Credit Packs</h2>
            <p className="text-center text-muted-foreground mb-8">Credits never expire. Use them anytime across all templates.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {creditPacks.map((pack) => (
                <Card key={pack.credits} className={cn('text-center', pack.popular && 'border-primary ring-2 ring-primary')}>
                  {pack.popular && (
                    <Badge variant="default" className="mb-3 inline-block">Best Value</Badge>
                  )}
                  <div className="py-4">
                    <div className="text-4xl font-bold mb-1">{pack.credits}</div>
                    <div className="text-muted-foreground mb-4">Credits</div>
                    <div className="text-2xl font-bold mb-1">₹{pack.price}</div>
                    <div className="text-sm text-muted-foreground mb-4">₹{pack.perCredit}/credit</div>
                    <Button variant={pack.popular ? 'default' : 'outline'} className="w-full">
                      Buy {pack.credits} Credits
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl font-bold text-center mb-12">What You Get</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard icon={Zap} title="Instant Generation" description="Create bills in seconds with live preview. No waiting, no server delays." />
              <FeatureCard icon={Shield} title="GST Compliant" description="Auto CGST/SGST/IGST calculations with Indian numbering system (Lakhs/Crores)." />
              <FeatureCard icon={Users} title="Multi-Format Export" description="Download as PDF (A4, A5, Thermal 80mm) or ZIP for bulk receipts." />
            </div>
          </div>
        </section>
        
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4 text-left max-w-2xl mx-auto">
              <FAQItem question="Do credits expire?" answer="No, credits never expire. Once purchased, they remain in your wallet until used." />
              <FAQItem question="Is there a free trial?" answer="Yes! Your first bill download is completely free. No signup required for the first download." />
              <FAQItem question="Can I get a refund?" answer="Credits are non-refundable once purchased, but you can try the first download for free before buying." />
              <FAQItem question="What payment methods do you accept?" answer="We accept UPI, Credit/Debit Cards, Net Banking, and Wallets via Razorpay/Stripe." />
              <FAQItem question="Is my data secure?" answer="Yes, all data is stored locally in your browser by default. Optional cloud sync uses encrypted storage." />
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t py-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2024 BillGenerator. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: React.ComponentType<{ className?: string }>; title: string; description: string }) {
  return (
    <Card className="text-center p-6">
      <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </Card>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group border rounded-lg p-4 bg-background">
      <summary className="font-medium cursor-pointer flex items-center justify-between list-none">
        {question}
        <span className="text-muted-foreground">+</span>
      </summary>
      <p className="mt-4 text-sm text-muted-foreground">{answer}</p>
    </details>
  );
}