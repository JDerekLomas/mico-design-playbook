# MICO Design Playbook

A comprehensive guide to the design research process, AI-assisted asset generation, and "design with soul" methodology used to redesign the MICO platform.

## What This Is

This repository documents the complete process of taking a website from "generic tech template" to "design with soul" - including:

- **Design research methodology** - How to analyze award-winning sites
- **AI image/video generation** - Using MuleRouter for custom assets
- **Design system extraction** - Crawling and documenting existing designs
- **The "soul" framework** - What makes designs feel human vs. corporate

## Quick Links

| Document | Description |
|----------|-------------|
| [Design Research Process](./docs/01-design-research.md) | How to research award-winning sites |
| [MuleRouter Skills Guide](./docs/02-mulerouter-guide.md) | Generate images and videos with AI |
| [Site Replication Skill](./docs/03-site-replication.md) | Extract design systems from any site |
| [Design With Soul](./docs/04-design-with-soul.md) | The framework for human-centered design |
| [MICO Case Study](./docs/05-mico-case-study.md) | Full walkthrough of the MICO redesign |

## The Journey

### Version 1: No Soul
Dark navy gradients, glassmorphism, gold glow effects. Technically competent but felt like every other tech startup template.

### Version 2: With Soul
Warm paper textures, handwriting fonts, sticky notes with tape, scattered paw prints. Feels like a researcher's field notebook - human, warm, curious.

**Live Site**: https://mico-gold-redesign.vercel.app

## Key Learnings

1. **Soul comes from physical metaphors** - Post-its, tape, notebook lines, markers
2. **Typography carries personality** - Handwriting fonts add humanity
3. **Warm colors invite** - Cream/paper backgrounds feel approachable
4. **Imperfection is human** - Slight rotations, organic decorations
5. **Context matters** - A research platform about animals should feel curious, not corporate

## Project Structure

```
mico-design-playbook/
├── docs/                    # Detailed documentation
│   ├── 01-design-research.md
│   ├── 02-mulerouter-guide.md
│   ├── 03-site-replication.md
│   ├── 04-design-with-soul.md
│   └── 05-mico-case-study.md
├── reference-sites/         # Extracted design systems
│   ├── datavizproject/
│   ├── stripe/
│   ├── vercel/
│   └── designtherapy/
├── generated-assets/        # AI-generated images/videos
└── code-snippets/          # Reusable component patterns
```

## Related Repositories

- [mico-gold-redesign](https://github.com/dereklomas/mico-gold-redesign) - The live implementation
- [designtherapy](https://github.com/dereklomas/designtherapy) - The inspiration project

## Credits

Built with Claude Code using:
- Site Design Replication Skill
- MuleRouter Skills (Wan2.6 models)
- Design Therapy patterns by Julika Lomas
