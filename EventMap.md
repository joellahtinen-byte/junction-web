# Event Map Setup Guide

## 🗺️ Step 1: Convert Your PDF to Image

Your PDF map needs to be converted to PNG or JPG for web use.

### Option A: Online Converter (Easiest)
1. Go to https://cloudconvert.com/pdf-to-png
2. Upload your `map-bg.pdf`
3. Convert to PNG (high quality)
4. Download the converted image
5. Rename it to `map-bg.png`
6. Place it in `/public/map-bg.png`

### Option B: Using Adobe Acrobat/Preview
1. Open `map-bg.pdf` in Preview (Mac) or Adobe Acrobat
2. Export as PNG with high resolution (300 DPI recommended)
3. Save as `map-bg.png` in `/public/`

---

## 📍 Step 2: Adjusting Pin Coordinates

Each event has `coordinates: { top: number, left: number }` with percentage values (0-100).

### Understanding the Coordinate System:
```
top: 0% = Top of map
top: 100% = Bottom of map

left: 0% = Left edge
left: 100% = Right edge
```

### Example Event Data:
```typescript
{
  id: 1,
  name: 'Junction 2025',
  date: 'Nov 15-17, 2025',
  location: 'Helsinki, Finland',
  coordinates: {
    top: 25,   // 25% from top
    left: 58   // 58% from left
  },
}
```

### How to Position Pins:

1. **Open your site** in browser with DevTools (F12)
2. **Find the pin** you want to adjust in `components/EventMap.tsx`
3. **Change the numbers**:
   ```typescript
   coordinates: { top: 30, left: 60 }  // Try different values
   ```
4. **Refresh and check** - repeat until perfect

### Quick Reference Coordinates:

**Europe:**
- `{ top: 25-35, left: 45-60 }`

**Asia:**
- `{ top: 30-40, left: 70-90 }`

**North America:**
- `{ top: 25-35, left: 10-30 }`

**South America:**
- `{ top: 50-70, left: 20-35 }`

**Africa:**
- `{ top: 45-65, left: 45-60 }`

**Australia:**
- `{ top: 60-75, left: 80-90 }`

---

## 🎨 Step 3: Customizing Event Data

Edit the `upcomingEvents` array in `components/EventMap.tsx`:

```typescript
const upcomingEvents = [
  {
    id: 1,
    name: 'Your Event Name',        // Change this
    date: 'Nov 15-17, 2025',        // Change this
    location: 'City, Country',       // Change this
    coordinates: { top: 25, left: 58 }, // Adjust these
  },
  // Add more events...
];
```

### Adding a New Event:
```typescript
{
  id: 6,  // Increment ID
  name: 'Junction Australia',
  date: 'Jan 10-12, 2026',
  location: 'Sydney, Australia',
  coordinates: { top: 70, left: 85 }, // Position on map
},
```

---

## 🎯 Step 4: Fine-Tuning Pin Position

### Method 1: Trial and Error
1. Start with rough coordinates
2. Adjust `top` in increments of 5
3. Adjust `left` in increments of 5
4. Refine with increments of 1

### Method 2: Using Browser DevTools
1. Open DevTools (F12)
2. Inspect the pin element
3. Edit the `style` attribute directly:
   ```html
   style="top: 30%; left: 55%;"
   ```
4. Once perfect, copy the values to your code

### Method 3: Overlay Grid (Advanced)
Add a temporary grid overlay to help position:
```typescript
// Add this div after the Image component temporarily
<div className="absolute inset-0 grid grid-cols-10 grid-rows-10 opacity-20">
  {Array.from({ length: 100 }).map((_, i) => (
    <div key={i} className="border border-red-500" />
  ))}
</div>
```

---

## 🎨 Customizing Styles

### Change Pin Colors:
```typescript
// In the pin button:
className="bg-gradient-to-r from-secondary to-accent"

// Change to:
className="bg-gradient-to-r from-blue-500 to-purple-500"
```

### Change Pin Size:
```typescript
// Current: h-6 w-6
className="h-6 w-6"

// Larger: h-8 w-8
className="h-8 w-8"
```

### Change Tooltip Style:
```typescript
// In the tooltip card:
className="bg-zinc-900/90 backdrop-blur-lg"

// More transparent:
className="bg-zinc-900/70 backdrop-blur-xl"
```

---

## 📱 Mobile View

The component automatically shows a **list view** on mobile devices instead of the map.

To test:
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select a mobile device
4. You should see cards instead of the map

---

## 🚀 Adding to Your Page

In `app/page.tsx`:

```typescript
import EventMap from './components/sections/EventMap';

export default function Home() {
  return (
    <>
      <VideoHero />
      <Mission />
      <EventMap />  {/* Add here */}
    </>
  );
}
```

---

## 🎯 Pro Tips

1. **High-res map:** Use at least 1920px wide for crisp display
2. **Dark theme:** Your map should work on dark background
3. **Contrast:** Ensure pins are visible on your map
4. **Testing:** Test all hover states before going live
5. **Mobile:** Always check mobile list view is readable

---

## 🐛 Troubleshooting

**Pin not showing:**
- Check coordinates are 0-100
- Ensure map image loaded
- Check z-index conflicts

**Image not loading:**
- Verify file path: `/public/map-bg.png`
- Check file permissions
- Try hard refresh (Ctrl+Shift+R)

**Tooltip cut off:**
- Add padding to container
- Adjust `minWidth` on tooltip
- Check viewport bounds

---

## 🎨 Example Coordinate Set

```typescript
const worldEvents = [
  { coordinates: { top: 28, left: 48 } }, // London
  { coordinates: { top: 25, left: 58 } }, // Helsinki
  { coordinates: { top: 35, left: 85 } }, // Tokyo
  { coordinates: { top: 32, left: 15 } }, // San Francisco
  { coordinates: { top: 55, left: 48 } }, // Lagos
  { coordinates: { top: 70, left: 85 } }, // Sydney
];
```

---

**Your event map is ready!** 🗺️✨

Just convert your PDF, adjust the coordinates, and you're live!
