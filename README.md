# PHS Energy × Blaupunkt EV

**Official Nigerian distributor of Blaupunkt EV charging solutions and portable power stations.**

A Next.js 15 website optimized for search engines and AI answer engines (AEO), designed to establish PHS Energy as Nigeria's authoritative voice on electric vehicle charging infrastructure.

---

## 🎯 Project Overview

**Purpose:** E-commerce and educational platform for EV chargers and portable power solutions in Nigeria

**Market Position:** Official Blaupunkt EV distributor — genuine products, local stock, certified installation

**Target Audience:**
- Nigerian EV owners and prospective buyers
- Commercial property developers (hotels, malls, fuel stations)
- Fleet operators and corporate offices
- Real estate developers
- Government and institutional buyers

---

## 🚀 Tech Stack

- **Framework:** Next.js 15.4.9 (App Router)
- **Language:** TypeScript 5.9.3
- **Styling:** Tailwind CSS 4.1.11
- **UI Library:** React 19.2.1
- **Icons:** Lucide React
- **Animations:** Motion (Framer Motion)
- **AI Integration:** Google Gemini (@google/genai)
- **Fonts:** Plus Jakarta Sans, DM Sans, JetBrains Mono
- **Validation:** Hookform Resolvers

---

## 📁 Project Structure

```
phsEV/
├── app/                          # Next.js App Router pages
│   ├── about/                    # Company profile & brand story
│   ├── business/                 # B2B solutions & commercial charging
│   ├── contact/                  # Contact forms & enquiry
│   ├── ev-chargers/             # Product pages
│   │   ├── ac-chargers/         # Home & workplace wallboxes
│   │   ├── dc-fast-chargers/    # Commercial DC stations
│   │   └── portable-chargers/   # Portable charging solutions
│   ├── ev-guide/                # Knowledge Centre (30 pillar articles)
│   ├── faq/                     # Frequently asked questions
│   ├── installation/            # Installation process & city coverage
│   ├── power-stations/          # JuiceBox LiFePO4 backup power
│   ├── layout.tsx               # Root layout with SEO metadata
│   ├── page.tsx                 # Homepage
│   ├── robots.ts                # AI crawler permissions
│   └── sitemap.ts               # Dynamic XML sitemap
│
├── components/                   # React components
│   ├── ChargerAdvisor.tsx       # Product recommendation tool
│   ├── CtaBanner.tsx            # Conversion-optimized CTA sections
│   ├── FAQAccordion.tsx         # Collapsible FAQ UI
│   ├── FAQSearchClient.tsx      # Client-side FAQ search
│   ├── HeroVideoSection.tsx     # Hero with EV charging video
│   ├── IndustryTabs.tsx         # Industry solution switcher
│   ├── JsonLd.tsx               # Structured data wrapper
│   ├── JuiceBoxCalculator.tsx   # Power station runtime calculator
│   ├── PageHeader.tsx           # Reusable page headers
│   ├── PowerDiagram.tsx         # Electrical system diagram
│   ├── QuoteForm.tsx            # Lead generation form
│   ├── SiteFooter.tsx           # Site footer with links
│   └── SiteHeader.tsx           # Navigation & mobile menu
│
├── lib/                         # Utilities & data layer
│   ├── data.ts                  # Product specs, FAQs, articles, industry solutions
│   ├── seo.ts                   # SEO utilities & JSON-LD schema generators
│   └── utils.ts                 # Helper functions (cn, etc.)
│
├── hooks/                       # Custom React hooks
│   └── use-mobile.ts            # Responsive breakpoint detection
│
├── public/                      # Static assets
│   ├── images/                  # Product photography
│   │   ├── ac-wallbox.jpg
│   │   ├── dc-fast-charger.jpg
│   │   ├── ev-commercial-hub.jpg
│   │   ├── ev-hero-lagos.jpg
│   │   ├── juicebox-station.jpg
│   │   └── portable-charger.jpg
│   └── assets/                  # Icons, diagrams, documents
│
└── src/assets/                  # Additional source assets
```

---

## 🛠️ Getting Started

### Prerequisites

- Node.js 20+ (LTS)
- npm or yarn
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/stephenmayowa112/phsEV.git
   cd phsEV
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and add:
   ```env
   # Gemini AI API key (for future AI features)
   GEMINI_API_KEY="your_gemini_api_key"
   
   # Production URL (change before deployment)
   APP_URL="http://localhost:3000"
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   ```
   http://localhost:3000
   ```

### Available Scripts

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run clean    # Clear Next.js cache
```

---

## 📊 SEO & AEO Strategy

### Core Principles

This website is built **AEO-first** (Answer Engine Optimization) to rank in both traditional search engines (Google, Bing) and AI answer engines (ChatGPT, Perplexity, Gemini).

#### Key Features:
- ✅ **Direct answers in first 40-60 words** of every page
- ✅ **H2 headings as questions** people actually ask
- ✅ **AI crawlers allowed:** GPTBot, PerplexityBot, Google-Extended
- ✅ **8 JSON-LD schema types** implemented
- ✅ **Nigerian market localization** (Lagos, Abuja, Port Harcourt, Ibadan)
- ✅ **Keyword-rich URLs** matching search intent
- ✅ **Internal linking** between products, guides, and FAQs

### Structured Data (JSON-LD)

All pages include appropriate structured data:

| Schema Type | Purpose | Used On |
|------------|---------|---------|
| `Organization` | Company identity, parent company, brand | All pages |
| `WebSite` | Site name and URL | All pages |
| `LocalBusiness` | Address, phone, areas served, hours | Homepage, About, Contact |
| `Product` | Individual product specs and availability | Product pages |
| `FAQPage` | Question/answer pairs for rich results | FAQ, Product pages |
| `Article` | Blog posts with author and dates | Knowledge Centre articles |
| `Service` | Installation and support services | Installation page |
| `BreadcrumbList` | Navigation structure | All sub-pages |

---

## 🇳🇬 Nigerian Market Context

### Key Differentiators

This site addresses **real Nigerian EV charging challenges:**

1. **Unstable Grid Power**
   - Content covers generator backup integration
   - Solar + battery + EV charger configurations
   - Dynamic load balancing to prevent tripping

2. **Limited Public Infrastructure**
   - ~48 public charging stations at end of 2025
   - Focus on home charging as primary solution
   - Commercial charging as business opportunity

3. **Chinese EV Imports**
   - CCS2 (European standard) support
   - GB/T (Chinese standard) support via Mixed DC chargers
   - Connector compatibility guides

4. **Policy Updates**
   - 0% EV import duty (2026)
   - VAT exemption (2024)
   - 60% EV adoption target by 2050

5. **Electrical Supply Reality**
   - Single-phase vs three-phase guidance
   - Voltage stability requirements
   - RCBO/SPD protection recommendations

---

## 🎨 Design System

### Colors

```css
/* Primary Brand Colors */
--navy-dark: #0B1220;         /* Headings, text */
--blue-brand: #0A54E1;        /* Blaupunkt blue, CTAs */
--blue-hover: #0844B8;        /* Interactive states */

/* Neutrals */
--gray-50: #F1F4F9;           /* Card backgrounds */
--gray-100: #E3E8F0;          /* Borders */
--gray-500: #6B7585;          /* Secondary text */
--gray-700: #4B5565;          /* Body text */

/* Accents */
--blue-light: #C8D9F8;        /* Hover borders */
```

### Typography

- **Display:** Plus Jakarta Sans (700) — Headlines, product names
- **Body:** DM Sans (400, 500) — Paragraphs, descriptions
- **Mono:** JetBrains Mono (500) — Technical specs, kW ratings

### Spacing & Radius

- **Card Radius:** 24px, 28px (soft, modern)
- **Max Width:** 1120px (desktop content)
- **Padding:** Responsive (px-6 sm:px-8)

---

## 📦 Product Data Structure

Product specifications are defined in `lib/data.ts` with TypeScript interfaces:

### AC Chargers (`ACChargerSpec`)
```typescript
{
  id: 'smartcharge-11-cable',
  model: 'SmartCharge 11 with Cable',
  series: 'SmartCharge',
  power: '11kW',
  phase: 'Three-phase / Single-phase compatible',
  connection: 'Fixed 5m Type 2 cable',
  accessControl: 'Monta app, Wi-Fi, OCPP 1.6',
  bestFor: 'Homes that want app control',
  features: [ /* array of feature strings */ ]
}
```

### DC Chargers (`DCChargerSpec`)
```typescript
{
  id: 'dc-160kw-dual',
  model: '160kW DC Dual',
  powerRange: '60kW to 160kW',
  connectors: 'Dual CCS2',
  voltage: '150V to 1000V',
  enclosure: 'IP55 Heavy-Duty',
  bestFor: 'Highways, malls, fleet depots',
  highlights: [ /* array of highlights */ ]
}
```

### Power Stations (`PowerStationSpec`)
```typescript
{
  id: 'juicebox-1000',
  model: 'JuiceBox 1000',
  capacityWh: 1024,
  capacityLabel: '1,024Wh',
  ratedOutputW: 1800,
  ratedOutputLabel: '1,800W',
  fastCharge: 'under 40 minutes',
  solarInput: 'up to 500W',
  chemistry: 'LiFePO4',
  cycles: '3,500+',
  upsSwitchover: '<10ms',
  bestFor: 'Small offices, home backup'
}
```

---

## 📚 Knowledge Centre Content Strategy

The `/ev-guide` section is designed to rank for educational searches and establish thought leadership.

### Content Pillars (30 Articles Planned)

1. **Understanding Electric Vehicles** (6 articles)
   - What is an electric vehicle?
   - How EVs work
   - Cost of running an EV in Nigeria

2. **EV Charging Technology** (6 articles)
   - AC vs DC charging
   - Type 2, CCS2, GB/T connectors
   - Charging levels explained

3. **Home EV Charging** (5 articles)
   - Installation requirements
   - 7kW vs 11kW vs 22kW chargers
   - Solar EV charging

4. **Commercial EV Charging** (6 articles)
   - Starting an EV charging business
   - Revenue models
   - DC fast charger selection

5. **Blaupunkt Product Education** (4 articles)
   - SmartCharge vs EasyCharge
   - DC station guide
   - JuiceBox comparisons

6. **Portable Power Stations** (3 articles)
   - Choosing a power station
   - vs Generator comparison
   - Runtime calculations

### Article Structure (AEO-Optimized)

```markdown
# [Question as H1]

[Direct 40-60 word answer]

## Detailed Explanation
[Expanded content]

## Nigerian Context
[Local applications]

## Technical Specifications
[Tables, comparisons]

## Related Questions (FAQ)
[5-10 related Q&As]

## Recommended Products
[Link to relevant product page]
```

---

## 🔧 Configuration Files

### `next.config.ts`
- Image optimization settings
- Internationalization (en-NG)
- Production URL configuration

### `tailwind.config.ts`
- Custom color palette
- Font family variables
- Animation utilities

### `tsconfig.json`
- Path aliases (`@/components`, `@/lib`)
- Strict type checking
- Next.js optimizations

---

## 🌐 Deployment

### Environment Variables (Production)

Before deploying, set these environment variables:

```env
# Production URL (required)
APP_URL="https://phsenergy.ng"

# Gemini AI API Key (for future features)
GEMINI_API_KEY="your_production_api_key"

# Optional: Analytics
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"
```

### Build & Deploy

```bash
# Build production bundle
npm run build

# Test production build locally
npm run start

# Deploy to Vercel (recommended)
vercel --prod

# Or deploy to Firebase, Netlify, etc.
```

### Post-Deployment Checklist

- [ ] Verify `APP_URL` is correct in production
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools
- [ ] Create Google Business Profile
- [ ] Set up Google Analytics 4
- [ ] Configure WhatsApp Business integration
- [ ] Test all forms submit correctly
- [ ] Verify contact details (phone, email, address)
- [ ] Check mobile responsiveness on real devices
- [ ] Test page load speed (aim for <2.5s)

---

## 📈 SEO Monitoring

### Key Metrics to Track

1. **Organic Traffic**
   - Total visits from Google, Bing
   - Traffic by page (product pages vs guides)
   - Geographic distribution (Lagos, Abuja, etc.)

2. **Keyword Rankings**
   - "EV charger Nigeria"
   - "Blaupunkt EV chargers Nigeria"
   - "electric car charging Lagos"
   - "portable power station Nigeria"

3. **Conversion Events**
   - Quote form submissions
   - Phone/WhatsApp clicks
   - Product page visits
   - Guide article engagement

4. **AI Answer Engine Visibility**
   - ChatGPT citations (search company name in ChatGPT)
   - Perplexity mentions
   - Google AI Overviews

### Tools to Use

- **Google Search Console** — Index status, search queries
- **Google Analytics 4** — Traffic, conversions, user behavior
- **Microsoft Clarity** — Heatmaps, session recordings
- **SEMrush / Ahrefs** — Keyword tracking, backlinks (optional)

---

## 🤝 Contributing

### Content Contributions

We welcome contributions to the Knowledge Centre:

1. **Fork the repository**
2. **Create a new article** in `lib/data.ts` under `GUIDE_ARTICLES`
3. **Follow AEO structure:**
   - Direct answer in first 60 words
   - Nigerian context included
   - Related FAQs
   - Product recommendations
4. **Submit pull request**

### Code Contributions

1. **Follow TypeScript strict mode**
2. **Use existing component patterns**
3. **Maintain accessibility** (semantic HTML, ARIA labels)
4. **Test mobile responsiveness**
5. **Run `npm run lint` before committing**

---

## 📞 Support & Contact

**PHS Energy**  
Official Blaupunkt EV Distributor in Nigeria

**Email:** enquiries@phsenergy.ng  
**Phone:** +234-800-PHS-ENRG (+234-800-747-3637)  
**WhatsApp:** [Contact via website]

**Service Areas:**
- Lagos (Victoria Island, Lekki, Ikoyi, Ikeja)
- Abuja (FCT, Maitama, Asokoro)
- Port Harcourt
- Ibadan
- Nationwide delivery available

---

## 📄 License

**Proprietary** — All rights reserved.

This website and its content are proprietary to PHS Energy (Pro Hands Supplies). Unauthorized copying, distribution, or modification is prohibited.

Blaupunkt® is a registered trademark. Use of the Blaupunkt brand is authorized under official distributor agreement.

---

## 🙏 Acknowledgments

- **Blaupunkt** — For world-class EV charging technology
- **PHS (Pro Hands Supplies)** — Supply chain and logistics backbone
- **Next.js Team** — For the exceptional React framework
- **Tailwind Labs** — For the utility-first CSS framework
- **Vercel** — For seamless deployment and hosting

---

## 🗺️ Roadmap

### Phase 1: Launch (Month 1) ✅
- [x] Core website structure
- [x] Product pages (AC, DC, Portable, Power Stations)
- [x] SEO optimization & structured data
- [x] Mobile-responsive design
- [ ] Real Nigerian photography
- [ ] Contact form integration

### Phase 2: Content Expansion (Months 2-4)
- [ ] Publish 12 Knowledge Centre articles
- [ ] Create city-specific pages (Lagos, Abuja, PH, Ibadan)
- [ ] Add industry solution pages (Hotels, Malls, Fleet)
- [ ] Build charger compatibility tool
- [ ] JuiceBox runtime calculator

### Phase 3: Conversion Optimization (Months 5-6)
- [ ] A/B test headline variations
- [ ] Optimize quote form flow
- [ ] Add WhatsApp chatbot
- [ ] Implement conversion tracking
- [ ] Create downloadable product brochures

### Phase 4: Authority Building (Months 6-12)
- [ ] Complete all 30 pillar articles
- [ ] Build backlink partnerships
- [ ] Guest post on Nigerian EV blogs
- [ ] LinkedIn thought leadership campaign
- [ ] Video content (installation walkthroughs)

### Phase 5: Advanced Features (Year 2)
- [ ] AI-powered charger recommendation engine
- [ ] Customer portal (order tracking, invoices)
- [ ] Interactive installation cost calculator
- [ ] Multi-language support (Yoruba, Igbo, Hausa)
- [ ] Mobile app (iOS/Android)

---

## 📊 Performance Benchmarks

### Target Metrics

- **Lighthouse Score:** 90+ (all categories)
- **First Contentful Paint:** <1.5s
- **Time to Interactive:** <2.5s
- **Cumulative Layout Shift:** <0.1
- **Mobile Performance:** 85+

### Current Status

Run `npm run build` and check the Next.js output for bundle size analysis.

---

## 🐛 Known Issues

None currently. Report issues at: [GitHub Issues](https://github.com/stephenmayowa112/phsEV/issues)

---

## 📅 Changelog

### Version 1.0.0 (November 2026)
- Initial release
- Core website structure with 12 pages
- Product specifications for 4 categories
- SEO optimization with 8 schema types
- Nigerian market localization
- Mobile-responsive design
- AEO-first content approach

---

**Built with ❤️ in Nigeria for the future of electric mobility.**

---

*Last Updated: November 30, 2026*
