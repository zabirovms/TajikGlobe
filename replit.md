# Interactive World Map Game for Kids

## Overview

An educational React web application designed to teach children about world geography through interactive gameplay. The application features an interactive world map where children can learn about continents through multiple game modes including learning, quiz, and challenge modes. The interface is specifically designed for kids with bright colors, large touch targets, and Tajik language support alongside English.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and better development experience
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **State Management**: React hooks for local state, TanStack Query for server state management
- **Build Tool**: Vite for fast development and optimized production builds

### Component Structure
- **Game Components**: Modular game components including WorldMapSVG (using amCharts5), GameControls, QuestionDisplay, and ContinentCard
- **UI Components**: Comprehensive shadcn/ui component library providing buttons, cards, dialogs, forms, and other interface elements
- **Layout System**: Responsive design using Tailwind CSS grid and flexbox utilities

### Interactive Map Implementation
- **Mapping Library**: amCharts 5 for interactive world map visualization with country and continent data
- **Geodata**: Uses amCharts geodata for world map polygons and country boundaries
- **Interactivity**: Click and hover events on map regions, zoom functionality, and visual feedback

### Game Logic Architecture
- **Game Modes**: Three distinct modes (Learning, Quiz, Challenge) with different difficulty levels
- **Question System**: Dynamic question generation with multiple choice answers
- **Scoring**: Points-based system with level progression
- **Audio Feedback**: Web Audio API for sound effects (correct/incorrect answer sounds)

### Styling and Design System
- **Design Tokens**: CSS custom properties for consistent theming
- **Typography**: Nunito font family optimized for children's readability
- **Color Palette**: Kid-friendly colors with high contrast for accessibility
- **Responsive Design**: Mobile-first approach with touch-optimized interfaces

### Development Tools
- **TypeScript**: Strong typing throughout the application
- **ESLint/Prettier**: Code quality and formatting tools
- **Path Aliases**: Simplified imports using @ aliases for components and utilities

## External Dependencies

### Core Libraries
- **React**: UI framework with hooks for state management
- **amCharts 5**: Professional charting and mapping library for interactive world map
- **Wouter**: Lightweight routing solution
- **TanStack Query**: Server state management and caching

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built accessible React components
- **Radix UI**: Headless UI primitives for accessibility
- **Lucide React**: Icon library for consistent iconography

### Development Dependencies
- **Vite**: Build tool and development server
- **TypeScript**: Type checking and better developer experience
- **PostCSS**: CSS processing with Tailwind CSS

### Database and Backend
- **Drizzle ORM**: Type-safe database operations
- **Drizzle Kit**: Database migration and management tools
- **PostgreSQL**: Relational database (via Neon or similar provider)
- **Express.js**: Backend server framework

### Build and Deployment
- **esbuild**: Fast JavaScript bundler for server-side code
- **tsx**: TypeScript execution environment for development