# VisionNex Landing Pages

A collection of landing pages for VisionNex - AI-powered attendance management system.

## Pages Included

- **HomePage** - Main landing page with hero section and features overview
- **AboutPage** - About us page with company information
- **FeaturesPage** - Detailed features showcase
- **ContactPage** - Contact information and form

## Components Included

### Layout Components
- `LandingHeader` - Navigation header with theme toggle
- `LandingFooter` - Footer with company links and contact info

### UI Components
- `TypingEffect` - Animated typing effect for text
- `AnalyticsHero` - Hero section with analytics dashboard preview

### Context
- `ThemeContext` - Theme management (light/dark mode)

### Assets
- `dashboard-analytics-hero.svg` - Analytics dashboard illustration

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Usage

These landing pages are designed to work together as a complete landing site. Each page includes:

- Responsive design
- Dark/light theme support
- Smooth animations with Framer Motion
- Modern UI with Tailwind CSS
- React Router navigation

## Dependencies

- React 18
- React Router DOM
- Framer Motion
- Lucide React (icons)
- Tailwind CSS
- TypeScript

## File Structure

```
src/
├── pages/
│   ├── AboutPage.tsx
│   ├── ContactPage.tsx
│   ├── FeaturesPage.tsx
│   └── HomePage.tsx
├── components/
│   ├── landing/
│   │   ├── LandingHeader.tsx
│   │   └── LandingFooter.tsx
│   ├── ui/
│   │   └── TypingEffect.tsx
│   └── dashboard/
│       └── AnalyticsHero.tsx
├── contexts/
│   └── ThemeContext.tsx
└── assets/
    └── dashboard-analytics-hero.svg
```

## Customization

You can easily customize these pages by:

1. Modifying the content in each page component
2. Updating the navigation links in `LandingHeader.tsx`
3. Changing the theme colors in your Tailwind configuration
4. Adding new sections or components as needed

## License

This project is part of the VisionNex attendance management system.