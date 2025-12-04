# Vahnara Landing Page

## Overview

Vahnara is a real-world social gaming application that combines activity tracking (similar to Strava) with AR exploration and raids (similar to Pokémon GO). The project consists of a modern, responsive single-page landing website built with React, TypeScript, and a full-stack Express backend. The application promotes real-world connections through jogging, events, AR raids, and includes a physical device called VCI-Viki that players use alongside the app.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type safety and modern component patterns
- Vite as the build tool and development server, providing fast HMR and optimized production builds
- React Router (wouter) for client-side routing, though currently only serving a single-page landing experience

**UI Component Library**
- Shadcn/ui component system with Radix UI primitives for accessible, composable components
- Tailwind CSS for utility-first styling with custom design tokens
- Component library follows "New York" style variant with extensive Radix UI components (accordion, dialog, dropdown, popover, etc.)

**Design System**
- Custom color palette with primary purple/violet (#262 83% 58%) for gaming energy and secondary coral/orange for social warmth
- Design guidelines emphasize modern, clean aesthetics balancing playfulness with professionalism
- Responsive layout system using consistent vertical rhythm (py-16 to py-24) and max-width containers (1200px)
- Typography hierarchy using Inter and Poppins font families

**State Management**
- TanStack Query (React Query) for server state management and data fetching
- Local React state for UI interactions
- Custom query client configuration with infinite stale time and disabled automatic refetching

**Theme System**
- Light/dark mode support via custom ThemeProvider context
- Theme persistence using localStorage
- CSS custom properties for dynamic theming

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server framework
- Node.js runtime with ES modules (type: "module")
- HTTP server creation using native Node.js `http` module for potential WebSocket upgrades

**API Structure**
- RESTful API pattern with `/api` prefix for all application routes
- Centralized route registration through `registerRoutes` function
- Request logging middleware tracking method, path, status code, and duration
- JSON body parsing with raw body preservation for webhook verification

**Development Workflow**
- Development mode: tsx for TypeScript execution with hot reload
- Production mode: Compiled to single CommonJS bundle via esbuild
- Build script bundles allowlisted dependencies to reduce syscall overhead and improve cold start times

**Static File Serving**
- Production: Serves pre-built React application from `dist/public`
- Development: Vite dev server middleware with HMR over `/vite-hmr` path
- Fallback to index.html for client-side routing

### Data Storage

**Database Configuration**
- PostgreSQL as the primary database (configured via Drizzle ORM)
- Drizzle Kit for schema management and migrations
- Schema-first approach with TypeScript types derived from database schema

**ORM & Schema**
- Drizzle ORM for type-safe database queries
- Zod integration for runtime validation via drizzle-zod
- Current schema includes basic user table with username/password authentication
- Database URL required via environment variable `DATABASE_URL`

**Storage Interface**
- Abstract `IStorage` interface defining CRUD operations
- `MemStorage` in-memory implementation for development/testing
- Designed for easy swap to PostgreSQL implementation in production
- User management methods: getUser, getUserByUsername, createUser

### External Dependencies

**UI & Component Libraries**
- @radix-ui/* family: Comprehensive accessible component primitives (25+ packages)
- lucide-react: Icon library for consistent iconography
- class-variance-authority: Type-safe component variant management
- tailwind-merge & clsx: Utility class merging and conditional classes
- embla-carousel-react: Carousel/slider functionality
- cmdk: Command palette component

**Form Management**
- react-hook-form: Form state and validation
- @hookform/resolvers: Zod schema resolver integration

**Database & ORM**
- drizzle-orm: TypeScript ORM for PostgreSQL
- drizzle-zod: Zod schema generation from Drizzle schemas
- pg: PostgreSQL client driver
- connect-pg-simple: PostgreSQL session store

**Development Tools**
- Replit-specific plugins: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner
- TypeScript strict mode enabled with path aliases (@/, @shared/, @assets/)
- esbuild for server bundling with selective dependency bundling

**Build & Deployment**
- Single bundle production build combining server and client
- Allowlisted dependencies bundled to reduce file system operations
- Client built to `dist/public`, server to `dist/index.cjs`

### Authentication & Session Management

**Planned Architecture** (based on dependencies)
- Session-based authentication using express-session
- PostgreSQL session store via connect-pg-simple
- Passport.js with local strategy for username/password authentication
- Password hashing (implementation pending)

### Email Integration

**Mailto Links**
- Primary CTA uses mailto: protocol for early access signups
- Email configured as `vahnaraempire@gmail.com`
- Pre-filled subject and body templates for user convenience
- Vahnara logo image displayed in navigation header

### Design & Content Guidelines

**Landing Page Sections**
1. Hero: Full viewport height with title, subtitle, CTA, and phone mockup placeholder
2. What is Vahnara: Bullet-pointed feature list with icon accents
3. How It Works: 3-card horizontal layout with numbered steps
4. Key Features: 4-card grid showcasing main features
5. VCI-Viki Device: Dedicated section highlighting the physical Pokéball-like gadget
6. Who Is Vahnara For: Target audience descriptions
7. Early Access: Prominent CTA section with mailto button
8. Vision/About: Centered text layout for company vision

**Visual Treatment**
- Cards with rounded corners and subtle shadows/borders
- Gradient placeholders for device illustrations (circular/rounded shapes)
- Icon library integration (Heroicons or Font Awesome planned)
- Smooth-scrolling anchor navigation
- Hover states and interactive feedback on all interactive elements