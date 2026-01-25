# Northborn

A full-stack blog application built with Strapi v5 (headless CMS) and Next.js 16.

## Project Structure

This is a monorepo containing:

- **`server/`** - Strapi v5 headless CMS backend (TypeScript)
- **`frontend/`** - Next.js 16 frontend with App Router and Tailwind CSS 4 (TypeScript)

## Quick Start

### Prerequisites

- Node.js >= 20.0.0 <= 24.x.x
- npm >= 6.0.0

### Backend Setup (Strapi)

```bash
cd server
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env and set your keys

# Seed example data (first run only)
npm run seed:example

# Start development server
npm run develop
```

The Strapi admin panel will be available at http://localhost:1337/admin

### Frontend Setup (Next.js)

```bash
cd frontend
npm install

# Start development server
npm run dev
```

The Next.js frontend will be available at http://localhost:3000

## Available Commands

### Backend (server/)

```bash
npm run develop      # Development with hot-reload
npm run build        # Build for production
npm run start        # Start production server
npm run seed:example # Seed database with example data
```

### Frontend (frontend/)

```bash
npm run dev    # Development server
npm run build  # Build for production
npm run start  # Start production server
npm run lint   # Run ESLint
```

## Content Types

The Strapi backend includes the following content types:

- **Article** - Blog posts with cover images, authors, categories, and dynamic content blocks
- **Author** - Author profiles with avatars
- **Category** - Article categories
- **Global** - Site-wide settings (favicon, SEO defaults)
- **About** - About page content with dynamic blocks

## Learn More

### Strapi

- [Strapi Documentation](https://docs.strapi.io)
- [Strapi Community Discord](https://discord.strapi.io)

### Next.js

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

## License

See `license.txt` for details.
