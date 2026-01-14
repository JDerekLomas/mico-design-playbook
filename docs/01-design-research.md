# Design Research Process

How to research and analyze award-winning websites to inform your design decisions.

## Step 1: Identify Relevant Award Sites

Search for award-winning sites in your domain:

```
# Search queries to use:
- "awwwards site of the day [your category] 2024 2025"
- "best designed [category] websites awards"
- "CSS design awards [category]"
```

### Key Award Platforms

| Platform | URL | Focus |
|----------|-----|-------|
| Awwwards | awwwards.com | Overall excellence |
| CSS Design Awards | cssdesignawards.com | CSS/Visual design |
| WebAwards | webaward.org | Industry categories |
| FWA | thefwa.com | Innovation |

## Step 2: Fetch and Analyze Sites

Use the WebFetch tool to extract design details:

```
WebFetch:
  url: "https://example-award-site.com"
  prompt: "Extract ALL design details: colors (hex values), typography (fonts, sizes, weights), spacing, button styles, card designs, animations"
```

### What to Extract

1. **Color Palette**
   - Primary colors with hex values
   - Accent colors
   - Background colors
   - Text colors (primary, secondary, muted)

2. **Typography**
   - Font families (display, body, mono)
   - Size scale
   - Weight variations
   - Line heights

3. **Spacing System**
   - Base unit (usually 4px or 8px)
   - Section padding
   - Component gaps

4. **Component Patterns**
   - Card styles
   - Button variants
   - Navigation patterns
   - Hero layouts

## Step 3: Document in Markdown

Create structured documentation for each site:

```markdown
# Site Name - Design System

## Color Palette
| Name | Hex | Usage |
|------|-----|-------|
| Primary | #635bff | CTAs, links |

## Typography
| Element | Size | Weight |
|---------|------|--------|
| H1 | 48px | 700 |

## Components
[Code snippets]
```

## Step 4: Identify Transferable Patterns

Look for patterns that match your project's needs:

- **Catalog sites** → Data Viz Project (grid layouts, filtering)
- **Science/research** → HHMI Beautiful Biology (educational, visual)
- **Premium SaaS** → Stripe (gradients, polish)
- **Developer tools** → Vercel, Raycast (dark themes, technical)
- **Warm/human** → Design Therapy (tactile, handwritten)

## Example Research Session

```
1. Search "awwwards data visualization 2024"
2. Find relevant winners (Data Viz Project, AI Milestones)
3. Fetch each site with detailed prompts
4. Document color/typography/components
5. Create STYLES.md and COMPONENTS.md files
6. Identify 3-5 patterns to adapt
```

## Tools Used

- **WebSearch** - Find award-winning sites
- **WebFetch** - Extract design details
- **Write** - Document findings
- **Site Replication Skill** - Full design system extraction
