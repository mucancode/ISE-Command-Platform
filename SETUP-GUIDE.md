# ISE WEBSITE - COMPLETE SETUP GUIDE

## 📖 **COMPREHENSIVE DOCUMENTATION**

This guide provides everything you need to get the ISE website running.

---

## 🎯 **PROJECT OVERVIEW**

### What You Have
A **complete Next.js 14 website** with:
- ✅ Home page with enlarged logo (600x225)
- ✅ YouTube video embedded
- ✅ Underlined blue text on hero
- ✅ Swiss/clinical animation system
- ✅ All components (Header, Footer, Audio Player, Newsletter, Social Links)
- ✅ Complete styling with Tailwind CSS
- ✅ Roboto font family (300-900 weights)
- ✅ TypeScript configuration
- ✅ Production-ready infrastructure

### What's Next
- Create additional pages (modules, media, about, contact, sectors)
- Add media assets (logo, images, audio files)
- Deploy to production

---

## 🚀 **INSTALLATION STEPS**

### Step 1: Prerequisites
Ensure you have:
- **Node.js**: v18.0.0 or higher ([Download](https://nodejs.org/))
- **npm**: v9.0.0 or higher (comes with Node.js)
- **Text Editor**: VS Code recommended

### Step 2: Install Dependencies
```bash
cd ISE-WEBSITE-COMPLETE
npm install
```

This installs:
- Next.js 14.0.4
- React 18
- TypeScript 5
- Tailwind CSS 3.4
- All required dependencies

### Step 3: Start Development Server
```bash
npm run dev
```

Server starts at: **http://localhost:3000**

### Step 4: Verify Installation
Open browser and check:
- ✅ Home page loads
- ✅ Logo displays (gradient placeholder)
- ✅ YouTube video embeds
- ✅ Navigation works
- ✅ Animations trigger on scroll

---

## 📂 **PROJECT STRUCTURE EXPLAINED**

```
ISE-WEBSITE-COMPLETE/
│
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx                # Root layout (Header, Footer, Fonts)
│   ├── page.tsx                  # Home page
│   ├── globals.css               # Global styles + animations
│   │
│   ├── modules/                  # Platform modules page
│   │   └── page.tsx              # (to be created)
│   │
│   ├── media/                    # Blog/media section
│   │   ├── page.tsx              # Media listing
│   │   └── articles/             # Individual articles
│   │       └── [slug]/page.tsx   # Dynamic article pages
│   │
│   ├── about/                    # About ISE
│   │   └── page.tsx
│   │
│   ├── contact/                  # Contact form
│   │   └── page.tsx
│   │
│   └── [sector]/                 # Sector pages
│       └── page.tsx              # Dynamic sector pages
│
├── components/                   # Reusable React components
│   ├── layout/
│   │   ├── Header.tsx            # Navigation header
│   │   └── Footer.tsx            # Site footer
│   │
│   ├── media/
│   │   ├── AudioPlayer.tsx       # Audio player with controls
│   │   ├── NewsletterSignup.tsx  # Email subscription form
│   │   └── SocialLinks.tsx       # Social media icons
│   │
│   └── ui/
│       └── ScrollRevealInit.tsx  # Animation initialization
│
├── public/                       # Static assets
│   ├── images/
│   │   ├── ise-logo.png          # ISE logo (600x225)
│   │   ├── articles/             # Article images
│   │   └── modules/              # Module images
│   │
│   └── audio/
│       └── articles/             # Audio MP3 files
│
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.ts            # Tailwind CSS config
├── postcss.config.js             # PostCSS config
├── next.config.js                # Next.js config
└── README.md                     # Documentation
```

---

## 🎨 **DESIGN SYSTEM REFERENCE**

### Color Palette
```css
/* Primary Colors */
--navy: #0B1F3B;              /* Primary brand color */
--blue-accent: #2E5BA6;       /* Underlines, highlights */
--racing-green: #0B3D2E;      /* Secondary accents */

/* Text Colors */
--text-primary: #0B0F14;      /* Headings, emphasis */
--text-secondary: #475569;    /* Body text, descriptions */

/* UI Colors */
--border: #E2E8F0;            /* Borders, dividers */
--gray-50: #f9fafb;           /* Background tint */
```

### Typography Scale
```css
/* Font Family */
font-family: 'Roboto', system-ui, sans-serif;

/* Font Weights */
light: 300
regular: 400
medium: 500
bold: 700
black: 900

/* Text Sizes */
text-xs: 0.75rem     /* 12px */
text-sm: 0.875rem    /* 14px */
text-base: 1rem      /* 16px */
text-lg: 1.125rem    /* 18px */
text-xl: 1.25rem     /* 20px */
text-2xl: 1.5rem     /* 24px */
text-3xl: 1.875rem   /* 30px */
text-4xl: 2.25rem    /* 36px */
text-5xl: 3rem       /* 48px */
text-6xl: 3.75rem    /* 60px */
text-7xl: 4.5rem     /* 72px */
```

### Spacing System
```css
/* Padding/Margin Scale (Tailwind) */
p-4: 1rem     /* 16px */
p-6: 1.5rem   /* 24px */
p-8: 2rem     /* 32px */
p-12: 3rem    /* 48px */
p-16: 4rem    /* 64px */
p-20: 5rem    /* 80px */

/* Section Spacing */
py-16: 4rem vertical     /* Smaller sections */
py-20: 5rem vertical     /* Standard sections */
py-32: 8rem vertical     /* Major sections */
```

### Animation System
```css
/* Easing Function */
cubic-bezier(0.22, 1, 0.36, 1)  /* All animations use this */

/* Reveal Types */
[data-reveal="text"]     /* 18px translateY, 750-900ms */
[data-reveal="image"]    /* 14px translateY, 950-1200ms */
[data-reveal="card"]     /* 14px translateY, 900ms */

/* Stagger Delays */
data-stagger="0"  → 0ms
data-stagger="1"  → 120ms
data-stagger="2"  → 240ms
data-stagger="3"  → 360ms

/* Custom Delays */
data-delay="120"  → 120ms
data-delay="200"  → 200ms
data-delay="300"  → 300ms
```

---

## 🛠️ **COMPONENT USAGE GUIDE**

### Using Audio Player
```tsx
import AudioPlayer from '@/components/media/AudioPlayer';

<AudioPlayer
  audioSrc="/audio/articles/article-slug.mp3"
  title="Article Title"
/>
```

### Using Newsletter Signup
```tsx
import NewsletterSignup from '@/components/media/NewsletterSignup';

<NewsletterSignup />
```

### Using Social Links
```tsx
import SocialLinks from '@/components/media/SocialLinks';

<SocialLinks />
```

### Adding Animations
```tsx
{/* Simple text reveal */}
<div data-reveal="text">
  <h2>Heading</h2>
</div>

{/* Image with delay */}
<div data-reveal="image" data-delay="200">
  <img src="..." alt="..." />
</div>

{/* Cards with stagger */}
{items.map((item, index) => (
  <div key={item.id} data-reveal="card" data-stagger={index}>
    {/* Card content */}
  </div>
))}
```

---

## 📝 **CREATING NEW PAGES**

### Basic Page Template
```tsx
// app/new-page/page.tsx
export default function NewPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-20" data-reveal="section">
        <div className="section-container max-w-4xl">
          <p className="overline mb-6 text-navy">OVERLINE TEXT</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Page Title
          </h1>
          <p className="text-xl text-text-secondary">
            Page description goes here.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20" data-reveal="section">
        <div className="section-container">
          {/* Your content */}
        </div>
      </section>
    </>
  );
}
```

### Sector Page Template (From Screenshot)
```tsx
export default function SectorPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-12 bg-gray-50/30">
        <div className="section-container max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-600">
            SECTOR NAME
          </p>
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            Sector Title
          </h1>
          <p className="text-xl text-gray-600">
            Sector description
          </p>
        </div>
      </section>

      {/* Video */}
      <section className="pb-12">
        <div className="section-container max-w-4xl">
          <div className="aspect-video bg-black rounded-xl relative">
            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-16 h-16 rounded-full bg-white/20 backdrop-blur border-2 border-white/50">
                {/* Play icon */}
              </button>
            </div>
          </div>

          {/* Pill Tabs */}
          <div className="flex gap-3 mt-8">
            <button className="px-6 py-2.5 bg-navy text-white rounded-full font-semibold text-sm">
              ISE MODULE NAME
            </button>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-16">
        <div className="section-container max-w-6xl">
          {/* Module cards with numbered features */}
        </div>
      </section>
    </>
  );
}
```

---

## 🎬 **DEPLOYMENT GUIDE**

### Option 1: Vercel (Recommended)
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Follow prompts
```

### Option 2: Netlify
```bash
# 1. Build project
npm run build

# 2. Deploy out/ folder to Netlify
# Use Netlify CLI or web interface
```

### Option 3: Custom Server
```bash
# 1. Build
npm run build

# 2. Start production server
npm start

# 3. Runs on http://localhost:3000
```

---

## 🐛 **COMMON ISSUES & SOLUTIONS**

### Issue: Port 3000 Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Issue: Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules .next
npm install
```

### Issue: TypeScript Errors
```bash
# Ignore errors temporarily
npm run build -- --ignore-errors
```

### Issue: Tailwind Classes Not Working
```bash
# Restart dev server
# Ctrl+C then npm run dev
```

### Issue: Images Not Loading
- Check file exists in `public/` directory
- Use correct path: `/images/file.png` (not `./images/`)
- Verify file extension matches

---

## 📚 **USEFUL COMMANDS**

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run ESLint

# Package Management
npm install              # Install dependencies
npm update               # Update packages
npm outdated             # Check outdated packages

# Troubleshooting
rm -rf node_modules      # Remove node_modules
rm -rf .next             # Remove build cache
npm cache clean --force  # Clear npm cache
```

---

## 🎓 **LEARNING RESOURCES**

### Next.js 14
- [Official Docs](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)
- [TypeScript Guide](https://nextjs.org/docs/app/building-your-application/configuring/typescript)

### Tailwind CSS
- [Documentation](https://tailwindcss.com/docs)
- [Utility Classes](https://tailwindcss.com/docs/utility-first)
- [Customization](https://tailwindcss.com/docs/configuration)

### React
- [React Docs](https://react.dev/)
- [Hooks Reference](https://react.dev/reference/react)
- [TypeScript with React](https://react.dev/learn/typescript)

---

## ✅ **PRE-LAUNCH CHECKLIST**

### Code
- [ ] All pages created
- [ ] All links working
- [ ] Forms functional
- [ ] Images optimized
- [ ] Animations working
- [ ] Mobile responsive
- [ ] Cross-browser tested

### Content
- [ ] All text proofread
- [ ] Images have alt text
- [ ] Meta descriptions added
- [ ] SEO titles set
- [ ] Contact info correct

### Performance
- [ ] Build succeeds
- [ ] No console errors
- [ ] Fast load times
- [ ] Images compressed
- [ ] Fonts optimized

### Legal
- [ ] Privacy policy
- [ ] Terms of service
- [ ] Cookie notice
- [ ] GDPR compliance

---

## 🎉 **YOU'RE ALL SET!**

Your ISE website infrastructure is complete and ready to build on. Follow this guide to create your pages, add content, and deploy to production.

**Questions?** Check the documentation files or review the code comments.

**Ready to start?** Run `npm run dev` and start building!

---

**Last Updated**: January 2026
**Version**: 1.0.0
**Framework**: Next.js 14.0.4
