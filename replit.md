# AutoFlow - AI Agents Platform

## Overview

AutoFlow is a specialized AI agents platform that provides 6 distinct AI assistants for different business sectors including dental clinics, aesthetic clinics, gyms, therapy, real estate, and financial services. The application features a modern dark-themed interface with animated particle systems and allows users to interact with specialized AI agents through a chat interface that integrates with external webhooks for AI processing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Radix UI primitives with shadcn/ui component system
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and local React state for UI
- **Design System**: Component-based architecture with reusable UI components in `/components/ui/`

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **Development**: tsx for development server with hot reloading
- **API Structure**: RESTful API with routes prefixed with `/api`
- **Storage Interface**: Abstracted storage layer with in-memory implementation (ready for database integration)

### Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL (via Neon serverless driver)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **Current Implementation**: In-memory storage for development with database-ready interface

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL backing store
- **User Schema**: Basic user model with username/password authentication
- **Security**: Prepared for authentication implementation with user management interface

### External Service Integrations
- **AI Processing**: External webhook integration with n8n workflow automation
- **Webhook URL**: `https://n8n-n8n.hhqray.easypanel.host/webhook/site`
- **Chat Interface**: Real-time chat with AI agents through webhook communication
- **Agent Contexts**: Specialized AI contexts for different business sectors (dental, aesthetic, gym, therapy, real estate, financial)

### Development and Deployment
- **Build Process**: Vite for frontend bundling, esbuild for server bundling
- **Development Stack**: Replit-optimized with development plugins and error handling
- **Static Assets**: Vite-managed with path resolution and alias configuration
- **Environment**: Development and production configurations with environment-specific optimizations

### Key Design Patterns
- **Component Composition**: Extensive use of compound components and render props
- **Hooks Pattern**: Custom hooks for chat functionality and responsive design
- **Provider Pattern**: Context providers for theming, tooltips, and query client
- **Repository Pattern**: Storage interface abstraction allowing for different implementations
- **Webhook Integration**: Stateless AI agent communication through external service calls