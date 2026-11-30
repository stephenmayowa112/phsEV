# Assets To Generate

This document outlines the visual assets that need to be created for the PHS Energy website.

## ✅ Completed

- [x] Logo SVG files (light, dark, primary)
- [x] Icon SVG for favicons
- [x] Branding guidelines document
- [x] Color palette defined
- [x] Typography system

## 🎨 High Priority - Need Professional Design

### 1. Social Media Share Image (OG Image)
**File:** `/public/og-image.png`  
**Size:** 1200×630px  
**Format:** PNG

**Content to include:**
- PHS Energy logo (top left or centered)
- Headline: "Official Blaupunkt EV Distributor in Nigeria"
- EV charger visual or electric vehicle charging
- Blaupunkt blue (#0A54E1) background or accent
- Nigerian flag colors or Lagos skyline (subtle)

**Tools to use:**
- Figma, Canva, or Photoshop
- Export at 2x resolution for sharp display
- Optimize file size (<500KB recommended)

### 2. Favicon PNG (for older browsers)
**File:** `/app/icon.png` or `/public/favicon.png`  
**Size:** 512×512px (Next.js will generate smaller sizes)  
**Format:** PNG with transparency

**Design:**
- Blue circle background (#0A54E1)
- White lightning bolt icon
- Same design as icon.svg but rasterized
- High resolution for Apple touch icon generation

### 3. Apple Touch Icon
**File:** `/app/apple-icon.png`  
**Size:** 180×180px  
**Format:** PNG

**Design:**
- Use same design as main icon
- No transparency (Apple adds its own rounding)
- Blue background with white lightning bolt

---

## 📸 Product Photography Needed

According to the content strategy document, these photos should be authentic Nigerian locations (not stock images):

### Priority 1: Homepage Hero
1. **EV Charging in Lagos/Abuja**
   - Blaupunkt wallbox on garage wall
   - EV plugged in, evening light
   - Modern Nigerian home
   - Professional quality, wide shot

### Priority 2: Product Shots
2. **DC Fast Charger in Action**
   - At Nigerian mall or fuel station
   - Car charging visible
   - Professional setting
   - Daytime, natural light

3. **JuiceBox During Power Outage**
   - Family using laptop/TV powered by JuiceBox
   - Nigerian home interior
   - Warm, relatable atmosphere
   - Shows real use case

4. **JuiceBox Outdoor Event**
   - Portable power at Lagos picnic or event
   - Nigerians enjoying outdoor activity
   - JuiceBox prominently featured
   - Lifestyle shot

### Priority 3: Technical Details
5. **Type 2 Connector Close-up**
   - Connector going into EV port
   - Blaupunkt blue dot visible
   - Sharp focus, product photography
   - White or neutral background

6. **PHS Installer at Work**
   - Branded uniform
   - Installing wallbox
   - Professional appearance
   - Safety gear visible

### Priority 4: Diagrams
7. **Electrical System Diagram**
   - Grid → Solar → Generator → Wallbox → Car
   - Simple, clean illustration
   - Labeled components
   - Nigerian context (NEPA, generator)

---

## 🎨 Generating Assets

### Option 1: Using Figma (Recommended)

1. **Create new Figma file** with frames:
   - 1200×630px for OG image
   - 512×512px for icon
   - 180×180px for Apple icon

2. **Import brand colors:**
   - Navy: #0B1220
   - Blue: #0A54E1
   - Gray: #6B7585

3. **Use fonts:**
   - Plus Jakarta Sans (Bold)
   - DM Sans (Regular)

4. **Export settings:**
   - PNG at 2× resolution
   - Optimize on export
   - Transparent background for icons

### Option 2: Using Canva

1. **Create custom dimensions:**
   - Use "Custom size" option
   - Input exact pixel dimensions

2. **Brand kit setup:**
   - Add PHS Energy colors
   - Upload logo files
   - Set brand fonts

3. **Templates:**
   - Use "Social Media" → "Facebook Post" for OG image
   - Use "Logo" templates for icon variations

### Option 3: Using AI Image Generation

For the OG image, you could use:
- **DALL-E, Midjourney, or Stable Diffusion**

**Prompt example:**
```
Professional marketing image for Nigerian EV charging company,
modern electric vehicle being charged at Lagos home,
sleek EV wallbox on garage wall, evening golden hour lighting,
clean composition, blue and white color scheme,
professional photography style, high resolution
```

Then add PHS Energy branding in Figma/Canva.

---

## 🖼️ Temporary Placeholders

Until professional assets are created, you can use:

### For OG Image:
Create a simple branded image with:
- Solid blue gradient background
- PHS Energy logo (white version)
- Large white text: "Official Blaupunkt EV Distributor"
- Smaller text: "Lagos • Abuja • Port Harcourt • Ibadan"

### For Icons:
The current SVG icon.svg is functional and will work as-is. For PNG version:
1. Open icon.svg in browser
2. Take screenshot at high resolution
3. Crop to square
4. Save as PNG

---

## 📋 Asset Checklist

### Immediate (Before Launch)
- [ ] Generate og-image.png (1200×630px)
- [ ] Create icon.png (512×512px) from SVG
- [ ] Create apple-icon.png (180×180px)
- [ ] Test favicons in all browsers
- [ ] Test OG image on Facebook, LinkedIn, Twitter

### Short Term (Month 1)
- [ ] Commission professional product photography (6 shots)
- [ ] Create electrical system diagram
- [ ] Generate multiple OG image variants (per product category)
- [ ] Create social media profile images (square crops)

### Medium Term (Month 2-3)
- [ ] Video assets (installation walkthrough)
- [ ] Animated logo for video content
- [ ] Infographic templates
- [ ] Email signature graphics
- [ ] Business card designs

---

## 🎯 Quality Standards

All assets must meet:

### Technical Requirements
- **Resolution:** Minimum 2× for retina displays
- **File Size:** <500KB for web images, <100KB for icons
- **Format:** PNG for photos, SVG for graphics/logos
- **Color Profile:** sRGB for web
- **Compression:** Use TinyPNG or Squoosh for optimization

### Brand Compliance
- **Colors:** Use exact brand hex codes
- **Fonts:** Plus Jakarta Sans, DM Sans only
- **Logo:** Use provided SVG files, don't recreate
- **Tagline:** "Official Blaupunkt EV Distributor • Nigeria"
- **Authenticity:** Real Nigerian settings, not stock photos

### Accessibility
- **Contrast:** Minimum 4.5:1 for text
- **Alt Text:** Descriptive for all images
- **Icons:** 48×48px minimum touch target
- **Text in Images:** Keep minimal, provide text alternative

---

## 🔧 Quick Commands

### Optimize images
```bash
# Using ImageMagick (if installed)
convert input.png -resize 512x512 -quality 90 icon.png

# Using online tools
# https://tinypng.com
# https://squoosh.app
```

### Generate multiple favicon sizes
```bash
# Next.js will auto-generate these from /app/icon.png
# But if needed manually:
convert icon.png -resize 16x16 favicon-16x16.png
convert icon.png -resize 32x32 favicon-32x32.png
convert icon.png -resize 48x48 favicon-48x48.png
```

### Test OG image
```
# Facebook Debugger
https://developers.facebook.com/tools/debug/

# Twitter Card Validator
https://cards-dev.twitter.com/validator

# LinkedIn Post Inspector
https://www.linkedin.com/post-inspector/
```

---

## 📞 Need Help?

If you need assistance creating these assets:

1. **Hire a designer on:**
   - Fiverr (budget-friendly)
   - Upwork (professional quality)
   - 99designs (design contest)
   - Local Nigerian design agencies

2. **DIY Resources:**
   - Canva templates
   - Figma community files
   - Unsplash (for placeholder photos)
   - Icons8, Flaticon (for icon inspiration)

3. **Photography:**
   - Local Lagos/Abuja photographers
   - Contact EV owners for location access
   - Coordinate with Blaupunkt for product samples

---

*Last Updated: November 30, 2026*
