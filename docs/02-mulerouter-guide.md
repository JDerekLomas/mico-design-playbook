# MuleRouter Skills Guide

Generate custom images and videos using AI models through the MuleRouter API.

## Overview

MuleRouter provides access to state-of-the-art image and video generation models, primarily from Alibaba's Wan series.

## Available Models

### Text-to-Image
```
alibaba/wan2.6-t2i/generation
- Generate images from text prompts
- Max resolution: 1440x1440
- Output: 1-4 images per request
```

### Text-to-Video
```
alibaba/wan2.6-t2v/generation
- Generate videos from text prompts
- Resolutions: 832x480 to 1920x1080
- Duration: 5, 10, or 15 seconds
- Optional audio generation
```

### Image-to-Video
```
alibaba/wan2.6-i2v/generation
- Animate existing images
- Add motion to static visuals
```

## Setup

### 1. Check Configuration
```bash
cd /path/to/mulerouter-skills
echo "MULEROUTER_SITE: $MULEROUTER_SITE"
echo "MULEROUTER_API_KEY: ${MULEROUTER_API_KEY:+[SET]}"
```

### 2. List Available Models
```bash
uv run python scripts/list_models.py
```

### 3. Check Model Parameters
```bash
uv run python models/alibaba/wan2.6-t2i/generation.py --list-params
```

## Usage Examples

### Generate Hero Image
```bash
uv run python models/alibaba/wan2.6-t2i/generation.py \
  --prompt "Abstract scientific data visualization, deep navy blue background with golden amber light particles, flowing data streams, premium minimalist aesthetic, 8k quality" \
  --negative-prompt "text, watermark, logo, blurry, low quality" \
  --size "1920*1080" \
  --n 2
```

### Generate Background Video
```bash
uv run python models/alibaba/wan2.6-t2v/generation.py \
  --prompt "Slow smooth camera push through abstract space with floating golden particles, ethereal ambient mood, cinematic motion" \
  --negative-prompt "text, watermark, fast motion, shaky camera" \
  --size "1920*1080" \
  --duration 5
```

### Generate Pattern/Texture
```bash
uv run python models/alibaba/wan2.6-t2i/generation.py \
  --prompt "Geometric abstract pattern with interconnected golden nodes on dark navy, network visualization, constellation map" \
  --size "1280*1280" \
  --n 2
```

## Prompt Engineering Tips

### For Hero Images
- Specify the mood: "premium", "scientific", "ethereal"
- Include color guidance: "deep navy background with golden accents"
- Add quality markers: "8k quality", "cinematic lighting"
- Use negative prompts to avoid: "text, watermark, blurry"

### For Backgrounds
- Keep it abstract to not compete with content
- Specify opacity-friendly styles: "subtle", "ambient"
- Consider loop-ability for videos

### For Patterns
- Describe geometric structure: "interconnected nodes", "flowing lines"
- Specify tile-ability if needed: "seamless pattern"

## Output Handling

Results are returned as URLs:
```
https://mule-router-assets.muleusercontent.com/router_public/production/ephemeral/[task-id]/result_00.png
```

### Download Assets
```bash
curl -sL "[URL]" -o hero-image.png
```

### Note on Ephemeral Storage
Generated assets are stored temporarily. Download them promptly and save to your project.

## Timeouts

- Image generation: ~30 seconds (use 5 minute timeout)
- Video generation: ~2-3 minutes (use 15 minute timeout)

## Integration with Design Process

1. **Research phase**: Generate mood boards and style explorations
2. **Hero section**: Create unique background images/videos
3. **Section backgrounds**: Generate atmospheric overlays
4. **Patterns**: Create tileable textures for subtle backgrounds
5. **Icons/illustrations**: Generate custom visual elements

## Best Practices

1. Generate multiple variations (--n 2 or --n 4)
2. Use specific, detailed prompts
3. Always include negative prompts
4. Download and version control assets immediately
5. Optimize images for web (convert to WebP, compress)
