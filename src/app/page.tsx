import { Header, AnnouncementBanner } from '@/components/layout/Header';
import { TemplateDirectory, HeroSection } from '@/components/layout/TemplateDirectory';
import { AppProvider } from '@/hooks/useApp';

export default function HomePage() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col">
        <AnnouncementBanner 
          message="🎉 New: 12-Month Recurring Rent Receipts & Bulk Fuel Bills now available! Try the upgraded generator." 
          onDismiss={() => {}}
        />
        <Header />
        <main className="flex-1">
          <HeroSection />
          <TemplateDirectory />
        </main>
        <footer className="border-t py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-semibold mb-4">Product</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#templates" className="hover:text-foreground">Templates</a></li>
                  <li><a href="/pricing" className="hover:text-foreground">Pricing</a></li>
                  <li><a href="/guides" className="hover:text-foreground">Guides</a></li>
                  <li><a href="/api" className="hover:text-foreground">API</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Categories</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground">Transportation</a></li>
                  <li><a href="#" className="hover:text-foreground">Housing</a></li>
                  <li><a href="#" className="hover:text-foreground">Salary</a></li>
                  <li><a href="#" className="hover:text-foreground">Food & Dining</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Resources</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground">Blog</a></li>
                  <li><a href="#" className="hover:text-foreground">Help Center</a></li>
                  <li><a href="#" className="hover:text-foreground">Contact</a></li>
                  <li><a href="#" className="hover:text-foreground">Privacy</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground">About</a></li>
                  <li><a href="#" className="hover:text-foreground">Careers</a></li>
                  <li><a href="#" className="hover:text-foreground">Press</a></li>
                  <li><a href="#" className="hover:text-foreground">Legal</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">INV</span>
                </div>
                <span className="font-bold">BillGenerator</span>
              </div>
              <p className="text-sm text-muted-foreground">© 2024 BillGenerator. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Twitter</a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground">LinkedIn</a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground">GitHub</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </AppProvider>
  );
}