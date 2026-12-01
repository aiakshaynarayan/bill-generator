import { Header, AnnouncementBanner } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ChevronRight, FileText, Search, Filter, BookOpen, Home, Truck, Utensils, Hospital, ShoppingCart, Wifi, Plane, Dumbbell, GraduationCap, Coins, Shirt } from 'lucide-react';

const guides = [
  {
    slug: 'how-to-generate-rent-receipts',
    title: 'How to Generate Rent Receipts for HRA Claims',
    category: 'Housing',
    readTime: '5 min',
    description: 'Step-by-step guide to creating HRA-compliant rent receipts with PAN, revenue stamp, and 12-month bulk generation.',
    tags: ['HRA', 'Tax Saving', 'Bulk Generation'],
  },
  {
    slug: 'gst-invoice-rules-india',
    title: 'GST Invoice Rules in India: Complete Guide 2024',
    category: 'Compliance',
    readTime: '8 min',
    description: 'Understand CGST, SGST, IGST, place of supply rules, HSN codes, and mandatory invoice fields.',
    tags: ['GST', 'Compliance', 'Tax'],
  },
  {
    slug: 'fuel-bill-bulk-generation',
    title: 'Bulk Fuel Bill Generation for Fleet Management',
    category: 'Transportation',
    readTime: '4 min',
    description: 'Generate up to 10 fuel receipts at once for IndianOil, HP, BPCL, Shell, and Nayara Energy.',
    tags: ['Fleet', 'Bulk', 'Fuel'],
  },
  {
    slug: 'salary-receipts-drivers-helpers',
    title: 'Creating Salary Receipts for Drivers & Daily Helpers',
    category: 'Salary',
    readTime: '5 min',
    description: 'Monthly driver salary and daily helper (maid, cook, watchman) receipts with signatures.',
    tags: ['Payroll', 'Signatures', 'Bulk'],
  },
  {
    slug: 'restaurant-bill-gst-compliance',
    title: 'Restaurant Bill GST Compliance: CGST + SGST Split',
    category: 'Food & Dining',
    readTime: '6 min',
    description: 'Thermal POS receipts and fine-dining invoices with correct 5% GST split (2.5% + 2.5%).',
    tags: ['Restaurant', 'GST', 'POS'],
  },
  {
    slug: 'medical-bill-insurance-claims',
    title: 'Medical Bills for Insurance Claims & Reimbursements',
    category: 'Healthcare',
    readTime: '5 min',
    description: 'Hospital, clinic, and pharmacy bills with diagnosis, room charges, and insurance fields.',
    tags: ['Insurance', 'Medical', 'Reimbursement'],
  },
  {
    slug: 'ecommerce-invoice-marketplace',
    title: 'E-Commerce Invoices for Amazon, Flipkart & Meesho Sellers',
    category: 'Shopping',
    readTime: '7 min',
    description: 'Marketplace tax invoices with HSN codes, IGST/CGST+SGST, shipping charges, and TCS.',
    tags: ['E-Commerce', 'Marketplace', 'TCS'],
  },
  {
    slug: 'utility-bills-internet-recharge',
    title: 'Generating Internet & Recharge Bills with SAC Codes',
    category: 'Utilities',
    readTime: '4 min',
    description: 'Broadband (SAC 998422), mobile prepaid/postpaid, and DTH receipts with GST.',
    tags: ['Utilities', 'Internet', 'Telecom'],
  },
  {
    slug: 'lta-bills-travel-allowance',
    title: 'LTA Bills for Leave Travel Allowance Claims',
    category: 'Travel',
    readTime: '5 min',
    description: 'Travel allowance receipts for air, rail, bus with multi-passenger support and PNR.',
    tags: ['LTA', 'Travel', 'Reimbursement'],
  },
  {
    slug: 'hotel-folio-gst-slabs',
    title: 'Hotel Folio & GST Slabs: 5% vs 18% Room Tariff',
    category: 'Travel',
    readTime: '5 min',
    description: 'Auto GST calculation: 5% up to ₹7,500/night, 18% above. Check-in/out timestamps.',
    tags: ['Hotel', 'GST', 'Hospitality'],
  },
  {
    slug: 'gym-membership-receipts',
    title: 'Gym Membership & Personal Training Receipts',
    category: 'Health & Fitness',
    readTime: '4 min',
    description: 'Monthly, quarterly, annual plans with PT charges, expiry tracking, and signatures.',
    tags: ['Fitness', 'Membership', 'PT'],
  },
  {
    slug: 'donation-receipt-80g-compliance',
    title: 'Donation Receipts for NGOs: 80G & 12A Compliance',
    category: 'Services',
    readTime: '6 min',
    description: 'Trust/NGO receipts with 80G/12A registration, PAN, purpose (Corpus/Education/Medical).',
    tags: ['NGO', '80G', 'Trust'],
  },
  {
    slug: 'school-fee-receipts-academic',
    title: 'School Fee Receipts with Academic Session Tracking',
    category: 'Education',
    readTime: '4 min',
    description: 'Tuition, admission, lab, transport, exam fees with concessions, late fees, and terms.',
    tags: ['Education', 'School', 'Academic'],
  },
  {
    slug: 'laundry-dry-cleaning-invoices',
    title: 'Laundry & Dry Cleaning Service Invoices',
    category: 'Services',
    readTime: '4 min',
    description: 'Garment-wise tracking, service types (wash/iron/dry clean), express charges, tags.',
    tags: ['Laundry', 'Services', 'Garment'],
  },
  {
    slug: 'cash-voucher-petty-cash-accounting',
    title: 'Cash Vouchers for Petty Cash & Expense Accounting',
    category: 'Finance',
    readTime: '5 min',
    description: 'Internal payment vouchers with debit heads, approval workflow, revenue stamp box.',
    tags: ['Accounting', 'Petty Cash', 'Voucher'],
  },
  {
    slug: 'child-education-allowance-cea',
    title: 'Child Education Allowance (CEA) Reimbursement Claims',
    category: 'Finance',
    readTime: '5 min',
    description: 'Govt employee CEA forms with tuition, textbooks, uniforms, hostel subsidy line items.',
    tags: ['CEA', 'Govt', 'Reimbursement'],
  },
];

const categories = [
  'All',
  'Housing',
  'Compliance',
  'Transportation',
  'Salary',
  'Food & Dining',
  'Healthcare',
  'Shopping',
  'Utilities',
  'Travel',
  'Health & Fitness',
  'Services',
  'Education',
  'Finance',
];

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'Housing': Home,
  'Compliance': FileText,
  'Transportation': Truck,
  'Salary': Coins,
  'Food & Dining': Utensils,
  'Healthcare': Hospital,
  'Shopping': ShoppingCart,
  'Utilities': Wifi,
  'Travel': Plane,
  'Health & Fitness': Dumbbell,
  'Services': Shirt,
  'Education': GraduationCap,
  'Finance': Coins,
};

export default function GuidesPage() {
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [searchQuery, setSearchQuery] = React.useState('');
  
  const filteredGuides = guides.filter(guide => {
    const matchesCategory = selectedCategory === 'All' || guide.category === selectedCategory;
    const matchesSearch = guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         guide.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         guide.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });
  
  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBanner 
        message="📚 New guides added: CEA Reimbursement, Laundry Invoices, Cash Vouchers!" 
        onDismiss={() => {}}
      />
      <Header />
      <main className="flex-1">
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <Badge variant="secondary" className="mb-6 inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Guides & Tutorials
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Learn to Generate Professional Bills
            </h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Step-by-step tutorials for all 30+ templates. GST compliance, bulk generation, 
              recurring receipts, and industry-specific best practices.
            </p>
          </div>
        </section>
        
        <section className="py-10">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
              {categories.map(cat => (
                <Badge 
                  key={cat} 
                  variant={selectedCategory === cat ? 'default' : 'outline'} 
                  className="cursor-pointer hover:bg-accent"
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Badge>
              ))}
            </div>
            
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full max-w-md pl-12 pr-4 py-3 text-sm bg-background border rounded-lg focus:ring-2 focus:ring-ring"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGuides.map(guide => (
                <GuideCard key={guide.slug} guide={guide} />
              ))}
            </div>
            
            {filteredGuides.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No guides match your search.</p>
              </div>
            )}
          </div>
        </section>
        
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-2xl font-bold mb-6">Popular Topics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <TopicCard icon={Home} title="Rent & HRA" count={3} />
              <TopicCard icon={Truck} title="Transport & Fuel" count={5} />
              <TopicCard icon={Utensils} title="Restaurant & Food" count={2} />
              <TopicCard icon={Hospital} title="Medical & Pharmacy" count={2} />
              <TopicCard icon={ShoppingCart} title="Shopping & E-Commerce" count={6} />
              <TopicCard icon={Wifi} title="Utilities & Recharge" count={3} />
              <TopicCard icon={Plane} title="Travel & Hotel" count={2} />
              <TopicCard icon={GraduationCap} title="Education & CEA" count={2} />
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

function GuideCard({ guide }: { guide: typeof guides[0] }) {
  const Icon = categoryIcons[guide.category] || FileText;
  
  return (
    <Card className="h-full flex flex-col transition-all hover:shadow-lg">
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-primary" />
            <Badge variant="secondary" className="text-xs">{guide.category}</Badge>
          </div>
          <span className="text-xs text-muted-foreground whitespace-nowrap">{guide.readTime}</span>
        </div>
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{guide.title}</h3>
        <p className="text-sm text-muted-foreground mb-4 flex-1">{guide.description}</p>
        <div className="flex flex-wrap gap-1">
          {guide.tags.map(tag => (
            <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
          ))}
        </div>
      </div>
      <div className="p-6 pt-0">
        <button className="w-full flex items-center justify-center gap-2 text-sm font-medium text-primary hover:text-primary/80">
          Read Guide
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </Card>
  );
}

function TopicCard({ icon: Icon, title, count }: { icon: React.ComponentType<{ className?: string }>; title: string; count: number }) {
  return (
    <Card className="text-center p-6 hover:bg-accent/50 transition-colors cursor-pointer">
      <div className="mx-auto mb-3 p-3 bg-primary/10 rounded-full w-fit">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{count} guides</p>
    </Card>
  );
}