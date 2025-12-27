# TournaTrack Web

Marketing website for TournaTrack - A free tournament bracket management mobile app.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `app/` - Next.js app directory with pages and layouts
  - `app/page.tsx` - Homepage with app features and information
  - `app/privacy/page.tsx` - Privacy Policy page
  - `app/layout.tsx` - Root layout with metadata
  - `app/globals.css` - Global styles with Tailwind CSS
- `public/assets/` - Static assets (images, banners)
- `assets/` - Source assets folder (copy to public/assets/)

## Assets Setup

The website uses images from the `assets/` folder. These should be copied to `public/assets/` for Next.js to serve them:

```bash
# Copy assets to public folder
cp -r assets/* public/assets/
```

Available assets:
- Landscape Banner Ad (1200x720)
- Link Card Preview Image (1200x628)
- Portrait Banner Ad (720x1280)
- Square Post (1080x1080)
- Story Post (1080x1920)

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React 19** - UI library

## Features

The website includes:
- **Homepage** with casual, community-centered messaging
- **Privacy Policy** page with comprehensive privacy information
- Responsive design for mobile and desktop
- App Store download links
- Social media post examples
- Tournament format descriptions

## Design Philosophy

The website matches the style from [tournatracker.com](https://tournatracker.com/):
- Casual and community-centered tone
- Emphasis on "Free, no ads, no login"
- Focus on darts, billiards, foosball, and casual gaming
- Quick setup messaging (60 seconds)
- Simple, friendly design

## Customization

Before deploying, update:
1. App Store link in `app/page.tsx` (replace placeholder URL)
2. Contact email in `app/privacy/page.tsx` (if available)
3. Domain name in metadata and links
4. Add any additional pages or features as needed

## Deployment

Deploy to Vercel, Netlify, or any platform that supports Next.js:

```bash
npm run build
```

The site is optimized for production and ready to deploy.

