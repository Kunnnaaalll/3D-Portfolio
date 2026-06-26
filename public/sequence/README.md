# Portfolio Assets

This directory contains all media assets for the portfolio projects, organized by type for optimal performance and maintainability.

## Directory Structure

```
sequence/
├── screenshots/     # Project preview images (PNG format)
├── videos/         # Project preview videos (MP4 format)
└── frames/         # Animation frame sequences (WebP format)
```

## Assets Organization

### Screenshots (`/screenshots`)
High-quality preview images for each project, used as fallback previews and thumbnail displays.

- `game-of-thrones.png` - Game of Thrones themed portfolio project
- `harry-potter.png` - Harry Potter immersive web experience
- `money-heist.png` - Money Heist cinematic portfolio
- `stranger-things.png` - Stranger Things web experience
- `pharmaguard.png` - PharmaGuard healthcare management system

### Videos (`/videos`)
Project preview videos with cinematic quality, providing dynamic showcases of project features.

- `alignx-overview.mp4` - AlignX project overview video
- `alignx.mp4` - AlignX detailed feature video

### Frames (`/frames`)
WebP-optimized animation frame sequences for smooth, performant animations in the portfolio UI. The KUNAL sequence contains 102 frames (KUNAL_000 to KUNAL_101) used for various animations.

## Performance Optimization

- **WebP frames**: Optimized for fast loading and smooth animations
- **Responsive images**: Screenshots are responsive and scale appropriately
- **Video compression**: Videos are optimized for web delivery

## Usage

All assets are referenced from the Projects component using relative paths:

```jsx
preview: "/sequence/screenshots/project-name.png"
preview: "/sequence/videos/video-name.mp4"
frames: ["/sequence/frames/KUNAL_000.webp", ...]
```

---

**Last Updated**: 2026-06-24
