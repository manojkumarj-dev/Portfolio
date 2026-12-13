# Manoj Kumar — Engineering Portfolio

Personal portfolio website for **Manoj Kumar**, Software Engineer specializing in backend engineering, AWS cloud architecture, and AI/GenAI systems.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Fonts:** Inter, Geist, JetBrains Mono

## Architecture

```text
src/
  app/
    layout.tsx          # SEO metadata, fonts, theme initialization
    page.tsx            # Main portfolio sections
    globals.css         # Midnight Navy / Slate design tokens & dark/light themes
    icon.svg            # Custom MK monogram favicon
    opengraph-image.tsx # Dynamic Open Graph card
    robots.ts
    sitemap.ts
  components/           # Modular section & UI components
  data/                 # Centralized config (profile, experience, skills, projects, journey)
  lib/                  # Shared utilities
public/
  resume/               # Downloadable PDF resume (Manoj_Kumar_Resume.pdf)
  favicon.ico
```

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Configuration

Update personal links, email, and project repositories in:
- `src/data/profile.ts`
- `src/data/projects.ts`
- `public/resume/Manoj_Kumar_Resume.pdf`
