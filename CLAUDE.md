# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **monorepo** containing a Strapi v5 headless CMS backend and a Next.js 16 frontend, organized as a blog/content management system. The project uses TypeScript throughout and SQLite as the default database.

### Repository Structure

- **`server/`**: Strapi v5 backend (headless CMS)
  - **`server/src/api/`**: Strapi API definitions (article, author, category, global, about)
  - **`server/src/components/`**: Shared Strapi components (media, quote, rich-text, slider, seo)
  - **`server/config/`**: Strapi configuration files (database, server, middlewares, etc.)
  - **`server/data/`**: Seed data for initial content population
  - **`server/database/migrations/`**: Database migration files
  - **`server/scripts/`**: Utility scripts including seed script
  - **`server/types/generated/`**: Auto-generated TypeScript types from Strapi
- **`frontend/`**: Next.js 16 frontend with App Router and Tailwind CSS 4

## Common Commands

### Backend (Strapi)

Run these commands from the **`server/`** directory:

```bash
cd server

# Development with hot-reload
npm run develop

# Production build
npm run build

# Start production server (requires build first)
npm run start

# Seed example data (first run only - checks if data already exists)
npm run seed:example

# Strapi CLI commands
npm run strapi -- <command>

# Upgrade Strapi (dry run)
npm run upgrade:dry

# Upgrade Strapi (actual)
npm run upgrade
```

### Frontend (Next.js)

Run these commands from the **`frontend/`** directory:

```bash
cd frontend

# Development server (port 3000)
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint
npm run lint
```

## Architecture

### Strapi Backend

- **Database**: Configured to support SQLite (default), PostgreSQL, or MySQL via environment variables
- **Content Types**: Article (with dynamic zones), Author, Category, Global (site settings), About
- **Relations**: Articles have many-to-one relations with Authors and Categories
- **Dynamic Zones**: Articles use a "blocks" dynamic zone supporting media, quotes, rich-text, and sliders
- **Draft & Publish**: Enabled for articles, allowing content to be saved as drafts before publishing
- **Permissions**: Public permissions are set via the seed script for read access to content types
- **File Uploads**: Uses Strapi's upload plugin with automatic file handling in seed data

### Content Model Relationships

```
Article
├── author (many-to-one → Author)
├── category (many-to-one → Category)
├── cover (media)
└── blocks (dynamic zone)
    ├── shared.media
    ├── shared.quote
    ├── shared.rich-text
    └── shared.slider

Author
└── articles (one-to-many ← Article)

Category
└── articles (one-to-many ← Article)

Global (singleton)
├── defaultSeo (with shareImage)
└── favicon
```

### Seeding Data

The `server/scripts/seed.js` file handles seeding initial data:
- Checks if it's the first run via plugin store to prevent duplicate imports
- Uploads media files from `server/data/uploads/`
- Creates Categories → Authors → Articles → Global → About (in that order)
- Sets public permissions for all content types
- Handles dynamic zones by processing blocks and uploading associated files

### Frontend Architecture

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 4 with PostCSS
- **TypeScript**: Strict typing enabled
- **Structure**: Standard Next.js app directory structure (`app/layout.tsx`, `app/page.tsx`)

## Configuration

### Environment Variables

Required environment variables in `server/.env` (see `server/.env.example`):
- `HOST`, `PORT`: Server configuration (default: 0.0.0.0:1337)
- `APP_KEYS`: Application keys for session encryption (comma-separated)
- `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`: Security tokens
- `ENCRYPTION_KEY`: For data encryption
- `DATABASE_CLIENT`: Database type (sqlite, postgres, mysql)
- Database-specific variables (see `server/config/database.ts` for full list)

### Database Configuration

The database config (`server/config/database.ts`) supports three database types:
- **SQLite**: Default, stores data in `server/.tmp/data.db`
- **PostgreSQL**: Requires host, port, database name, credentials
- **MySQL**: Requires host, port, database name, credentials

All database types support SSL configuration and connection pooling.

## TypeScript

- **Server tsconfig**: `server/tsconfig.json` - Compiles Strapi backend (excludes `src/admin/`, test files, plugins)
- **Frontend tsconfig**: `frontend/tsconfig.json` - Separate Next.js TypeScript configuration
- **Generated types**: Strapi automatically generates types in `server/types/generated/`

## Development Workflow

1. Ensure environment variables are set (copy `server/.env.example` to `server/.env` and modify)
2. Install dependencies:
   - `cd server && npm install`
   - `cd frontend && npm install`
3. Run seed script on first setup: `cd server && npm run seed:example`
4. Start Strapi backend: `cd server && npm run develop`
5. Start frontend (separate terminal): `cd frontend && npm run dev`
6. Access Strapi admin: http://localhost:1337/admin
7. Access frontend: http://localhost:3000

## Important Notes

- The root `tsconfig.json` has been removed - each workspace (server/frontend) has its own TypeScript configuration
- All Strapi-related files are in `server/`, all Next.js files are in `frontend/`
- When working on backend code, always work from the `server/` directory
- When working on frontend code, always work from the `frontend/` directory
