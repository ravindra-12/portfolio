# Portfolio Website

## Overview

This is a full-stack portfolio website built as a React-based single-page application showcasing a developer's professional profile. The application features a modern, responsive design with smooth animations and interactive sections including hero, about, skills, experience, projects, and contact components. The backend provides API endpoints for handling contact form submissions with validation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Single-page application using React 18 with TypeScript for type safety
- **Styling Strategy**: TailwindCSS for utility-first styling with shadcn/ui components for consistent UI elements
- **Component Organization**: Modular component structure with separate sections (hero, about, skills, experience, projects, contact, footer)
- **Animation Library**: Framer Motion for smooth animations and transitions throughout the interface
- **Routing**: Wouter for lightweight client-side routing with minimal bundle size
- **State Management**: TanStack React Query for server state management and API interactions
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing

### Backend Architecture
- **Express.js Server**: RESTful API server handling contact form submissions
- **Request Processing**: Express middleware for JSON parsing, URL encoding, and request logging
- **API Structure**: Simple REST endpoint (`POST /api/contact`) with Zod schema validation
- **Error Handling**: Centralized error middleware with proper HTTP status codes and JSON responses
- **Development Setup**: Vite integration for hot module replacement and development server

### Data Storage Solutions
- **Database Schema**: Drizzle ORM with PostgreSQL support configured for user management
- **Migration System**: Drizzle Kit for database schema migrations and version control
- **Storage Abstraction**: Interface-based storage layer with both memory and database implementations
- **Connection**: Neon Database serverless PostgreSQL for production deployments

### Authentication and Authorization
- **User Schema**: Basic user table with username/password fields and UUID primary keys
- **Session Management**: Infrastructure ready for session-based authentication with PostgreSQL session store
- **Validation**: Zod schemas for user input validation and type inference

### Build and Development
- **Build System**: Vite for fast development builds and optimized production bundles
- **TypeScript Configuration**: Strict type checking with module resolution for both client and server code
- **Asset Management**: Vite handles static assets with path resolution aliases for clean imports
- **Development Tools**: Runtime error overlay and Replit-specific development enhancements

## External Dependencies

### UI and Styling
- **shadcn/ui**: Complete component library with Radix UI primitives for accessibility
- **TailwindCSS**: Utility-first CSS framework with custom design system configuration
- **Framer Motion**: Animation library for smooth page transitions and interactive elements
- **Lucide React**: Icon library providing consistent iconography throughout the application

### Backend Services
- **Express.js**: Web server framework for API endpoints and middleware
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect support
- **Neon Database**: Serverless PostgreSQL database service for data persistence
- **Zod**: Schema validation library for runtime type checking and form validation

### Development and Build Tools
- **Vite**: Fast build tool with TypeScript support and development server
- **TypeScript**: Static type checking for both frontend and backend code
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer for browser compatibility

### State Management and API
- **TanStack React Query**: Server state management with caching and synchronization
- **React Hook Form**: Performant form library with minimal re-renders
- **Wouter**: Lightweight routing library for single-page application navigation