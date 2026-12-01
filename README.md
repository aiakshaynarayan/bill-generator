# Bill Generator - Professional Invoice & Receipt Maker

A complete, production-ready Next.js 15 web application for generating 30+ types of professional bills, invoices, and receipts with live preview, bulk generation, PDF/ZIP export, and a pay-as-you-go credit system.

## Features

### 🎯 Core Features
- **30 Specialized Templates** across 11 categories
- **Live Split-Screen Preview** - Edit left, see preview right
- **Multiple Paper Formats** - A4, A5, Thermal 80mm, Compact Slip
- **Bulk Generation** - Up to 10 bills at once (Fuel, etc.)
- **12-Month Recurring** - Rent, Driver Salary, Daily Helper
- **PDF/ZIP Export** - High-quality downloads
- **Credit System** - Pay-as-you-go, first download free

### 📋 Template Categories

| Category | Templates |
|----------|-----------|
| **Transportation** | Fuel Bill (4 styles + bulk), Cab Bill, Parking Receipt, Car/Bike Maintenance, Transport/Lorry Receipt |
| **Housing** | Rent Receipt (HRA compliant, 12-month bulk) |
| **Salary** | Driver Salary (12-month), Daily Helper (Maid, Cook, Watchman, etc.) |
| **Food & Dining** | Restaurant Bill (4 styles), Meal/Food Delivery Invoice |
| **Healthcare** | Medical Bill, Pharmacy Bill |
| **Shopping** | Grocery, D-Mart Style, Book Receipt, E-Commerce, Electronics, Stationery |
| **Utilities** | Internet/ISP Bill, Recharge (Mobile/DTH), Newspaper |
| **Travel** | LTA Bill, Hotel Bill (2 styles) |
| **Health & Fitness** | Gym Membership |
| **General/Services/Education/Finance** | General Bill, Donation Receipt (80G), School Fee, Laundry, Cash Voucher, CEA Bill |

### 💰 Credit System
- **First download FREE** (no signup required)
- **10 free credits** on signup
- **Pay-as-you-go** - credits never expire
- **No subscriptions** - buy packs as needed
- **Volume discounts** - more credits = lower per-bill cost

### 🛠 Technical Stack
- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **UI**: Shadcn/UI components, Lucide Icons, Framer Motion
- **Forms**: React Hook Form + Zod validation
- **PDF**: html2canvas + jsPDF (client-side)
- **ZIP**: JSZip for bulk exports
- **Storage**: localStorage (auto-save drafts, credit wallet, profiles, assets)
- **State**: Zustand + React Context

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
cd bill-generator
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Project Structure

```
bill-generator/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Home with template directory
│   │   ├── generator/[slug]/  # Dynamic generator studio
│   │   ├── pricing/           # Credit packs & plans
│   │   ├── guides/            # Tutorials & documentation
│   │   ├── login/             # Authentication
│   │   ├── signup/            # Registration with 10 free credits
│   │   └── dashboard/         # User dashboard
│   ├── components/
│   │   ├── ui/                # Reusable UI primitives
│   │   ├── forms/             # Dynamic form rendering
│   │   ├── preview/           # Live preview canvas
│   │   ├── generator/         # Generator studio
│   │   └── layout/            # Header, template directory
│   ├── hooks/
│   │   └── useApp.tsx         # Global state context
│   ├── lib/
│   │   ├── calculations.ts    # GST, totals, number-to-words
│   │   ├── pdf.ts             # PDF generation utilities
│   │   ├── storage.ts         # localStorage persistence
│   │   ├── template-registry.ts # All 30 templates metadata
│   │   ├── templates/         # Individual template definitions
│   │   └── utils.ts           # Helper functions
│   └── types/
│       └── index.ts           # TypeScript definitions
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Key Components

### Template Registry (`src/lib/template-registry.ts`)
Centralized registry with all 30 templates, categories, and metadata.

### Generator Studio (`src/components/generator/GeneratorStudio.tsx`)
Split-screen workspace with:
- Collapsible accordion form (left)
- Live interactive preview (right)
- Paper format selector, zoom controls, watermark toggle
- Bulk & recurring generation panels
- Auto-save drafts to localStorage

### Dynamic Forms (`src/components/forms/FormRenderer.tsx`)
Renders forms from template field schemas with:
- React Hook Form + Zod validation
- Conditional fields (dependsOn)
- Auto-computed fields
- Line items table with add/remove/move

### Calculations (`src/lib/calculations.ts`)
- GST engine (CGST+SGST, IGST, VAT)
- Indian/International number-to-words
- Currency formatting (INR, USD, EUR, GBP, AED, etc.)
- Invoice/receipt number generation

### Storage (`src/lib/storage.ts`)
- Auto-save drafts per template
- Credit wallet with transactions
- Saved profiles (company/client)
- Asset manager (logos, signatures, stamps)

## Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Customization

### Adding New Templates
1. Create template definition in `src/lib/templates/`
2. Add to `template-registry.ts`
3. Create preview component in `src/components/preview/`

### Modifying Credit Costs
Edit `creditCost` in template definitions.

### Adding Currencies
Update `CURRENCIES` array in `src/types/index.ts`.

## License

MIT License - feel free to use for personal or commercial projects.

## Support

- **Documentation**: `/guides` page
- **Issues**: GitHub Issues
- **Email**: support@billgenerator.example.com