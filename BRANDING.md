# PHS Energy Brand Guidelines

## Logo System

### Primary Logo
**File:** `/public/logo.svg`

The primary logo consists of three elements:
1. **Lightning Bolt Icon** - Represents energy and electric power
2. **PHS Text** - Company name in bold navy (#0B1220)
3. **ENERGY Text** - Descriptive text in Blaupunkt blue (#0A54E1)
4. **Tagline** - "Official Blaupunkt EV Distributor • Nigeria"

**Usage:**
- Use on light backgrounds (white, light gray)
- Minimum width: 150px
- Clear space: Maintain 20px clearance on all sides

### Logo Variants

#### Logo Light (`/public/logo-light.svg`)
- Use on **dark backgrounds** (navy, dark blue, black)
- PHS text in white
- ENERGY text in Blaupunkt blue
- Tagline in light gray (#E3E8F0)

#### Logo Dark (`/public/logo-dark.svg`)
- Use on **light backgrounds** (white, light gray)
- PHS text in navy (#0B1220)
- ENERGY text in Blaupunkt blue (#0A54E1)
- Tagline in gray (#6B7585)

### Icon/Favicon
**File:** `/public/icon.svg`

Square format logo for:
- Browser favicons (16×16, 32×32, 48×48)
- App icons (iOS, Android)
- Social media profile images
- Shortcut icons

**Design:**
- Blaupunkt blue circle background (#0A54E1)
- White lightning bolt symbol
- Subtle gradient overlay for depth

---

## Color Palette

### Primary Colors

| Color | Hex | Usage |
|-------|-----|-------|
| **Navy Dark** | `#0B1220` | Headings, body text, dark backgrounds |
| **Blaupunkt Blue** | `#0A54E1` | CTAs, links, accents, ENERGY text |
| **Blue Hover** | `#0844B8` | Interactive hover states |

### Neutral Colors

| Color | Hex | Usage |
|-------|-----|-------|
| **White** | `#FFFFFF` | Backgrounds, light text |
| **Gray 50** | `#F1F4F9` | Card backgrounds, sections |
| **Gray 100** | `#E3E8F0` | Borders, dividers |
| **Gray 500** | `#6B7585` | Secondary text, captions |
| **Gray 700** | `#4B5565` | Body text |

### Accent Colors

| Color | Hex | Usage |
|-------|-----|-------|
| **Blue Light** | `#C8D9F8` | Hover borders, highlights |
| **Green Success** | `#10B981` | Success messages (optional) |
| **Red Error** | `#EF4444` | Error states (optional) |

---

## Typography

### Font Families

```css
/* Display Font - Headlines */
font-family: 'Plus Jakarta Sans', sans-serif;
font-weight: 700; /* Bold */
letter-spacing: -0.03em;

/* Body Font - Paragraphs */
font-family: 'DM Sans', sans-serif;
font-weight: 400; /* Regular */
line-height: 1.65;

/* Monospace Font - Specs & Numbers */
font-family: 'JetBrains Mono', monospace;
font-weight: 500; /* Medium */
```

### Type Scale

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| **H1 Display** | 46-60px | 700 | Homepage hero, page titles |
| **H1 Standard** | 36-42px | 700 | Page headers |
| **H2** | 30-36px | 700 | Section headings |
| **H3** | 21-24px | 700 | Subsection headings |
| **Body Large** | 16-18px | 400 | Intro paragraphs |
| **Body** | 14-15px | 400 | Standard text |
| **Caption** | 12-13px | 400-500 | Labels, metadata |
| **Small** | 11-12px | 400 | Fine print |

---

## Spacing & Layout

### Border Radius
- **Small:** 8px (buttons, inputs)
- **Medium:** 16px (small cards)
- **Large:** 24px (content cards)
- **Extra Large:** 28px (hero cards, featured sections)

### Container Widths
- **Max Width:** 1120px (main content)
- **Wide:** 1280px (full-width sections)
- **Narrow:** 768px (forms, articles)

### Spacing Scale
```
4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px, 80px
```

---

## Usage Examples

### In React/Next.js Components

```tsx
import Image from 'next/image';

// Primary logo (light backgrounds)
<Image 
  src="/logo.svg" 
  alt="PHS Energy" 
  width={200} 
  height={60}
  priority
/>

// Logo for dark backgrounds
<Image 
  src="/logo-light.svg" 
  alt="PHS Energy" 
  width={200} 
  height={60}
/>

// Square icon
<Image 
  src="/icon.svg" 
  alt="PHS Energy Icon" 
  width={48} 
  height={48}
/>
```

### In HTML

```html
<!-- Primary logo -->
<img src="/logo.svg" alt="PHS Energy" width="200" height="60">

<!-- Logo for dark backgrounds -->
<img src="/logo-light.svg" alt="PHS Energy" width="200" height="60">

<!-- Favicon -->
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-icon.png">
```

### In CSS/Tailwind

```css
/* Primary brand color */
.text-brand { color: #0A54E1; }
.bg-brand { background-color: #0A54E1; }

/* Navy text */
.text-navy { color: #0B1220; }

/* Button styling */
.btn-primary {
  background-color: #0A54E1;
  color: white;
  border-radius: 8px;
  padding: 12px 24px;
  font-weight: 600;
}

.btn-primary:hover {
  background-color: #0844B8;
}
```

---

## Logo Don'ts

❌ **Do NOT:**
- Change the colors (except using provided variants)
- Rotate or distort the logo
- Add drop shadows or effects
- Place on busy backgrounds without sufficient contrast
- Stretch or compress disproportionately
- Separate the icon from the text
- Use low-resolution versions
- Place on colors that reduce legibility

✅ **Do:**
- Maintain minimum size requirements
- Preserve clear space around the logo
- Use high-resolution SVG files when possible
- Choose appropriate variant for background color
- Ensure sufficient contrast for accessibility

---

## Favicon Implementation

### Next.js App Router (Automatic)

Place these files in the `/app` directory:
- `icon.svg` or `icon.png` - Main favicon
- `apple-icon.png` - Apple touch icon (180×180px recommended)

Next.js will automatically generate:
- `favicon.ico` (16×16, 32×32, 48×48)
- Apple touch icons
- Android Chrome icons

### Manual HTML (if needed)

```html
<head>
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="apple-touch-icon" href="/apple-icon.png">
  <link rel="manifest" href="/site.webmanifest">
</head>
```

---

## Social Media Assets

### OpenGraph Image
**Recommended Size:** 1200×630px  
**File:** `/public/og-image.png`

Should include:
- PHS Energy logo
- Tagline: "Official Blaupunkt EV Distributor in Nigeria"
- EV charger visual or electric vehicle
- Blaupunkt blue background or accent

### Twitter Card
**Size:** 1200×630px (same as OG image)  
**Type:** `summary_large_image`

---

## Blaupunkt Brand Compliance

### Official Partnership Lockup

When referencing the Blaupunkt partnership:

**Text Format:**
```
PHS ENERGY | Official Blaupunkt EV Distribution Partner in Nigeria
```

**Visual Hierarchy:**
1. PHS Energy logo (primary)
2. "Official Blaupunkt EV Distributor" (tagline)
3. Blaupunkt logo (when approved, as endorsement)

### Usage Guidelines
- Always use "Official Blaupunkt EV distributor"
- Never modify the Blaupunkt logo
- Obtain approval before launch for co-branding
- Reference Blaupunkt brand guidelines for logo usage
- Maintain hierarchy: PHS Energy as primary, Blaupunkt as partner brand

---

## File Structure

```
phsEV/
├── public/
│   ├── logo.svg              # Primary logo (light backgrounds)
│   ├── logo-light.svg        # Logo for dark backgrounds
│   ├── logo-dark.svg         # Alias for primary logo
│   ├── icon.svg              # Square icon/favicon
│   ├── favicon.ico           # Generated by Next.js
│   ├── apple-icon.png        # Apple touch icon
│   └── og-image.png          # Social media share image (to create)
└── app/
    ├── icon.svg              # Favicon source (auto-generated)
    └── apple-icon.png        # Apple icon source
```

---

## Brand Voice & Tone

### Key Attributes
- **Professional** - Credible, authoritative
- **Approachable** - Warm, supportive
- **Local** - Nigerian context-aware
- **Technical** - Accurate, precise
- **Trustworthy** - Official distributor, genuine products

### Writing Style
- Use active voice
- Keep sentences concise
- Include specific details (kW, cities, model names)
- Address Nigerian market realities (power supply, generators)
- Emphasize "official distributor" status
- Balance technical accuracy with accessibility

---

## Contact

For brand assets, usage questions, or partnership inquiries:

**PHS Energy**  
Email: decompresshub@gmail.com  
Website: https://phsenergy.ng

---

*Last Updated: November 30, 2026*
