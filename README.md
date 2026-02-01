# Junction Landing Page 🚀

> A premium, futuristic landing page for Junction - the global tech ecosystem and hackathon organizer.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Latest-ff69b4?style=for-the-badge)

## ⚡ Quick Start

```bash
# Install dependencies (if not done)
npm install

# Run development server
npm run dev
```

Visit **http://localhost:3000** to see your site.

## 🎨 What's Included

- ✅ **Fully Responsive** landing page with mobile-first design
- ✅ **Sticky Header** with blur effect and smooth navigation
- ✅ **Animated Hero Section** with gradient mesh background
- ✅ **Mission Section** showcasing Junction's vision
- ✅ **Features Section** highlighting key offerings
- ✅ **Professional Footer** with social links
- ✅ **Reusable Components** (Button, Card, SectionContainer)
- ✅ **Framer Motion Animations** throughout
- ✅ **Dark Mode Design** with neon accents
- ✅ **SEO Optimized** with proper metadata

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Space Grotesk

## 📂 Project Structure

```
app/
├── components/
│   ├── ui/              # Reusable UI components
│   ├── layout/          # Header & Footer
│   └── sections/        # Hero, Mission, Features
├── globals.css          # Global styles
├── layout.tsx           # Root layout
└── page.tsx            # Home page
```

## 🎯 Key Features

### Visual Design
- Deep dark theme (zinc-950 background)
- Electric blue (#3b82f6) and neon purple (#a855f7) accents
- Smooth animations and micro-interactions
- Grid mesh and gradient effects

### Components
- **Button:** 4 variants (primary, secondary, outline, ghost)
- **Card:** Hover effects with optional glow
- **SectionContainer:** Consistent spacing system

### Animations
- Scroll-triggered fade-ins
- Floating background orbs
- Hover scale effects
- Smooth transitions

## 📱 Responsive Design

Built mobile-first and fully responsive across all devices:
- Mobile: < 640px
- Tablet: 768px
- Desktop: 1024px+

## 🚀 Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm start         # Run production server
npm run lint      # Run ESLint
```

## 📚 Documentation

- **[PROJECT_GUIDE.md](PROJECT_GUIDE.md)** - Complete technical documentation
- **[QUICK_START.md](QUICK_START.md)** - Quick reference guide
- **[SUMMARY.md](SUMMARY.md)** - Project overview and checklist

## 🎨 Customization

### Change Colors
Edit `app/globals.css`:
```css
:root {
  --primary: #3b82f6;     /* Your color */
  --secondary: #a855f7;   /* Your color */
}
```

### Add Sections
1. Create component in `app/components/sections/`
2. Import in `app/page.tsx`
3. Add navigation link in `Header.tsx`

### Modify Content
Edit the section components:
- `Hero.tsx` - Main headline and CTAs
- `Mission.tsx` - Mission statement
- `Features.tsx` - Feature cards

## 🎯 Next Steps

Consider adding:
- Events calendar with real data
- Partner/sponsor showcase
- Testimonials section
- Newsletter signup
- Contact form
- Blog integration
- Authentication system

## 🌐 Deployment

Deploy to Vercel with one click:

```bash
npm i -g vercel
vercel
```

Or deploy to any platform that supports Next.js.

## 📄 License

Built for Junction - hackjunction.com

## 🤝 Contributing

This is a custom landing page for Junction. For contributions or inquiries, contact the Junction team.

---

**Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion**

Push the boundaries of technology 🚀
