# Site Design Replication Skill

Extract complete design systems from any website for analysis and inspiration.

## Overview

The Site Design Replication skill allows you to:
1. Crawl websites and extract their design patterns
2. Document components in LLM-ready markdown format
3. Create new sites inspired by existing designs

## When to Use

- "Clone this website's design"
- "Extract the design system from [URL]"
- "Create a site like [URL] but for [concept]"
- "Document this site's components"
- "What's the color palette of [URL]?"

## Workflow

### Step 1: Fetch and Analyze

Use WebFetch to extract design details:

```
WebFetch:
  url: "https://target-site.com"
  prompt: "Extract ALL design details: colors (hex values), typography (fonts, sizes, weights), spacing, button styles, card designs, animations, hover states"
```

### Step 2: Document Design Tokens

Create a STYLES.md file:

```markdown
# Site Name - Design System

## Color Palette
| Name | Hex | Usage |
|------|-----|-------|
| Primary | #635bff | CTAs, links |
| Background | #0a0a0a | Page background |
| Muted | #6b7280 | Secondary text |

## Typography
| Element | Font | Size | Weight |
|---------|------|------|--------|
| Display | Inter | 48px | 700 |
| Body | Inter | 16px | 400 |

## Spacing Scale
- Base unit: 4px
- Section padding: 80px / 120px
- Component gaps: 16px / 24px / 32px
```

### Step 3: Document Components

Create a COMPONENTS.md file:

```markdown
## Card Component

**Purpose**: Display catalog items in grid layout

**Variants**:
- Default: White background, subtle shadow
- Hover: Scale up, stronger shadow

**Code**:
\`\`\`tsx
function Card({ title, category, image }) {
  return (
    <div className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-all hover:scale-105">
      <img src={image} className="aspect-square object-cover" />
      <div className="p-4">
        <span className="text-xs text-gray-500">{category}</span>
        <h3 className="font-medium">{title}</h3>
      </div>
    </div>
  );
}
\`\`\`
```

## What to Extract

### Visual Elements
- Color palette (primary, secondary, accent, neutrals)
- Typography (font families, size scale, weights)
- Spacing system (base unit, scale)
- Border radius values
- Shadow levels

### Components
- Navigation patterns
- Hero section layouts
- Card/grid designs
- Button variants
- Form elements
- Footer structure

### Interactions
- Hover states
- Transitions/animations
- Loading states
- Micro-interactions

## Output Structure

```
reference-sites/
└── site-name/
    ├── STYLES.md          # Design tokens
    ├── COMPONENTS.md      # Component documentation
    ├── LLM-CONTEXT.md     # High-level summary
    └── screenshots/       # Visual references
```

## Best Practices

1. **Be specific in prompts** - Ask for exact hex values, font sizes in pixels
2. **Document the "why"** - Not just what it looks like, but why it works
3. **Note interactions** - Hover states and animations are key to feeling
4. **Capture hierarchy** - How does visual hierarchy guide the eye?
5. **Identify transferable patterns** - What can be adapted vs. copied?

## Example: Data Viz Project Analysis

```markdown
## Key Patterns

### Grid Layout
- 4-column grid on desktop
- Cards fill available space
- No gutters, borders create separation

### Category System
- Color-coded category chips
- Consistent positioning in cards
- Filter UI at top

### Hover Behavior
- Subtle scale (1.02)
- Shadow depth increases
- Smooth 200ms transition
```

## Ethical Considerations

- **Remix, don't plagiarize** - Understand patterns, create original work
- **Credit inspiration** - Acknowledge design influences
- **Respect trademarks** - Don't copy logos or brand elements
- **Transform for context** - Adapt designs to your unique purpose
