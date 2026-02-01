# Junction Landing Page - Quick Start Guide

## ⚡ Instant Commands

```bash
# Development
npm run dev          # Start dev server at http://localhost:3000

# Production
npm run build       # Build for production
npm start           # Run production server

# Code Quality
npm run lint        # Run ESLint
```

## 📂 Key Files to Modify

### 1. Homepage Content
- `app/page.tsx` - Main page structure
- `app/components/sections/Hero.tsx` - Hero section
- `app/components/sections/Mission.tsx` - Mission section
- `app/components/sections/Features.tsx` - Features section

### 2. Global Layout
- `app/layout.tsx` - Header, footer, metadata
- `app/components/layout/Header.tsx` - Navigation
- `app/components/layout/Footer.tsx` - Footer links

### 3. Styling
- `app/globals.css` - Colors, custom utilities
- Tailwind classes in components

## 🎨 Quick Customization

### Change Brand Colors
Edit `app/globals.css`:
```css
:root {
  --primary: #3b82f6;     /* Electric Blue */
  --secondary: #a855f7;   /* Neon Purple */
  --accent: #06b6d4;      /* Cyan */
}
```

### Update Navigation Links
Edit `app/components/layout/Header.tsx`:
```tsx
const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#events', label: 'Events' },
  // Add more...
];
```

### Modify Hero Text
Edit `app/components/sections/Hero.tsx`:
```tsx
<h1>
  <span>Push the</span>
  <span className="text-gradient">Boundaries</span>
  <span>of Technology</span>
</h1>
```

## 🧩 Component Usage Examples

### Button
```tsx
import Button from './components/ui/Button';

<Button variant="primary" size="lg" icon>
  Click Me
</Button>
```

### Card
```tsx
import Card from './components/ui/Card';

<Card glow hover>
  <h3>Title</h3>
  <p>Content</p>
</Card>
```

### Section Container
```tsx
import SectionContainer from './components/ui/SectionContainer';

<SectionContainer id="my-section">
  {/* Your content */}
</SectionContainer>
```

## 📱 Responsive Classes Quick Reference

```tsx
// Text sizes
className="text-base md:text-xl lg:text-2xl"

// Spacing
className="px-4 sm:px-6 lg:px-8"
className="py-16 md:py-24"

// Grid layouts
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"

// Flexbox
className="flex flex-col md:flex-row gap-4"
```

## 🎭 Animation Patterns

### Fade in on scroll
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

### Hover effect
```tsx
<motion.div
  whileHover={{ scale: 1.05, y: -5 }}
  whileTap={{ scale: 0.98 }}
>
  Content
</motion.div>
```

## 🚀 Adding a New Page Section

1. Create file: `app/components/sections/NewSection.tsx`
```tsx
'use client';
import SectionContainer from '../ui/SectionContainer';

export default function NewSection() {
  return (
    <SectionContainer id="new">
      <h2>New Section</h2>
    </SectionContainer>
  );
}
```

2. Import in `app/page.tsx`:
```tsx
import NewSection from './components/sections/NewSection';

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
      <NewSection />  {/* Add here */}
    </>
  );
}
```

3. Add to navigation in `Header.tsx`

## 🎯 Common Tasks

### Change Logo
Replace icon in `Header.tsx`:
```tsx
import { YourIcon } from 'lucide-react';
<YourIcon className="w-8 h-8 text-blue-500" />
```

### Update Social Links
Edit `Footer.tsx`:
```tsx
const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/...', label: 'Twitter' },
  // Add more...
];
```

### Modify Metadata (SEO)
Edit `app/layout.tsx`:
```tsx
export const metadata: Metadata = {
  title: "Your Title",
  description: "Your Description",
};
```

## 🔗 Important Links

- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Framer Motion:** https://www.framer.com/motion
- **Lucide Icons:** https://lucide.dev

## 💡 Pro Tips

1. Use `'use client'` for components with animations or state
2. Keep sections modular in `components/sections/`
3. Reuse UI components for consistency
4. Test mobile-first, then scale up
5. Run `npm run build` before deploying

---

**Need detailed docs?** See `PROJECT_GUIDE.md`
