# MICO Case Study

A complete walkthrough of redesigning the MICO research platform from "generic tech" to "design with soul."

## The Challenge

**Original Site**: https://mico-gold.vercel.app/
**Goal**: Improve design quality to match award-winning sites

## Phase 1: Research

### Finding Inspiration

Used WebSearch to find award-winning sites in relevant categories:
- Data visualization catalogs
- Scientific research platforms
- Educational tools

**Key References Found:**
| Site | Why It's Relevant |
|------|-------------------|
| Data Viz Project | Catalog/grid layout, filtering |
| HHMI Beautiful Biology | Scientific, educational tone |
| Stripe | Premium visual polish |
| Vercel | Developer tool aesthetic |

### Extracting Design Systems

For each reference site, used WebFetch to extract:
- Color palettes with hex values
- Typography scales
- Component patterns
- Interaction details

Created documentation in `/reference-sites/[site-name]/STYLES.md`

## Phase 2: Asset Generation

Used MuleRouter to generate custom hero images:

```bash
uv run python models/alibaba/wan2.6-t2i/generation.py \
  --prompt "Abstract scientific data visualization, deep navy blue background with golden amber light particles, flowing data streams, premium minimalist aesthetic, 8k quality" \
  --negative-prompt "text, watermark, logo, blurry, low quality" \
  --size "1920*1080" \
  --n 2
```

Generated assets:
- Hero background images (navy + gold particles)
- Section background patterns
- Geometric pattern textures

## Phase 3: First Implementation

### Design Decisions
- Dark navy color scheme (#0a0f1e)
- Gold accent color (#d4a853)
- Glassmorphism cards
- AI-generated hero image background
- Smooth gradient overlays

### Technical Stack
- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion
- TypeScript

### Result
Deployed to https://mico-gold-redesign.vercel.app

**Problem**: The design was technically competent but felt generic - like every other tech startup site. No personality, no soul.

## Phase 4: Learning from Design Therapy

After feedback that the site had "no soul," analyzed the Design Therapy project to understand what makes designs feel human.

### Key Discoveries

**Physical Metaphors:**
- Sticky notes instead of cards
- Tape decorations
- Notebook lines
- Hand-drawn elements

**Typography:**
- Caveat for handwriting feel
- Mix of display and body fonts
- Casual, approachable tone

**Color Palette:**
```css
--cloud: #FEFBF6;    /* Warm white */
--terra: #8B6F4E;    /* Earthy brown */
--sage: #7A9E7E;     /* Natural green */
--ink: #2D2A26;      /* Soft black */
```

**Decorative Elements:**
- Paw prints
- Stars and sparkles
- Organic shapes
- Slight rotations

## Phase 5: Redesign with Soul

### New Design Direction

**Metaphor**: A naturalist's field journal - perfect for a research platform about animal behavior.

### Color Palette Transformation

| Before | After |
|--------|-------|
| #0a0f1e (Dark navy) | #FFFCF7 (Paper cream) |
| #d4a853 (Gold) | #D4940A (Honey) |
| #1e3a5f (Navy) | #5F8659 (Forest) |
| #ffffff (White) | #5F5340 (Ink) |

### Typography Changes

```typescript
// Before
const inter = Inter({ subsets: ["latin"] });

// After
const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  variable: "--font-display"
});
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-handwriting"
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body"
});
```

### Component Transformations

**Cards → Sticky Notes:**
```css
.sticky-note {
  @apply relative p-5 shadow-lg;
  font-family: var(--font-handwriting);
}

.sticky-note-yellow {
  @apply sticky-note;
  background: #FFF9C4;
  color: #5D4E00;
}

/* Add tape decoration */
.tape {
  @apply absolute w-16 h-5;
  background: rgba(245, 245, 220, 0.8);
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}
```

**Feature Grid → Notebook Cards:**
```css
.notebook-card {
  background-image: linear-gradient(#E8D9C0 1px, transparent 1px);
  background-size: 100% 24px;
  background-position: 0 16px;
}
```

**Hero Section → Field Journal:**
- Large handwriting headline
- Paper texture background
- Scattered paw print decorations
- Sticky note call-to-action
- Tape corner decorations

### Decorative Elements Added

```tsx
// Paw prints scattered around
<div className="absolute top-20 left-10 text-4xl opacity-15 rotate-12">
  🐾
</div>

// Tape corners
<div className="tape -top-2 left-8 rotate-3" />

// Marker highlights
<span className="marker-highlight">phenomena</span>
```

## Results

### Before vs After

| Aspect | Before | After |
|--------|--------|-------|
| Feel | Generic tech | Research journal |
| Colors | Cold (navy/gold) | Warm (paper/forest) |
| Typography | Single sans-serif | Mixed with handwriting |
| Components | Glassmorphism | Physical metaphors |
| Personality | Corporate | Curious, human |

### Live Sites
- **Version 1 (No Soul)**: Still deployed for comparison
- **Version 2 (With Soul)**: https://mico-gold-redesign.vercel.app

## Lessons Learned

1. **Technical quality ≠ Design quality** - Glassmorphism and gradients are technically impressive but don't create emotional connection.

2. **Context matters** - A research platform about animals should feel curious and natural, not corporate.

3. **Physical metaphors create warmth** - Sticky notes, tape, notebook lines feel human.

4. **Typography carries personality** - Handwriting fonts add instant humanity.

5. **Imperfection is human** - Slight rotations, organic decorations, playful elements.

6. **Research real examples** - The Design Therapy project showed what "soul" actually looks like.

## Files Structure

```
mico-gold-redesign/
├── src/
│   ├── app/
│   │   ├── globals.css      # Sticky note, notebook styles
│   │   ├── layout.tsx       # Font configuration
│   │   └── page.tsx         # Main page
│   └── components/
│       ├── sections/
│       │   ├── Hero.tsx     # Field journal hero
│       │   ├── Features.tsx # Notebook cards
│       │   └── CTA.tsx      # Sticky note CTA
│       └── layout/
│           ├── Header.tsx   # Navigation
│           └── Footer.tsx   # Footer
├── tailwind.config.ts       # Warm color palette
└── public/                  # Assets
```

## Replication Steps

To create a similar "soul-ful" design:

1. **Choose a physical metaphor** that matches your content
2. **Select warm colors** - cream, earth tones, natural greens
3. **Add a handwriting font** - Caveat, Indie Flower, Patrick Hand
4. **Create tactile components** - sticky notes, torn paper, tape
5. **Add organic decorations** - slight rotations, scattered elements
6. **Write friendly copy** - casual, curious, inviting tone
