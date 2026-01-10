🎯 Event Attendee Dashboard
A production-ready, full-stack event management system built with Next.js 16, Prisma ORM, PostgreSQL (Docker), TypeScript, Tailwind CSS, and Shadcn UI. Features real-time attendee tracking, optimistic UI updates, capacity management, and comprehensive form validation.

📋 Table of Contents
Features

Tech Stack

Prerequisites

Installation Guide

Database Setup (Docker)

Running the Application

Project Structure

API Documentation

Database Schema

Environment Variables

Features Demo

Development Workflow

Deployment

Testing

Troubleshooting

Contributing

License

✨ Features
Core Functionality
✅ Event Management - Create, view, and manage events with full CRUD operations

✅ Attendee Registration - Real-time attendee tracking with capacity enforcement

✅ Capacity Management - Automatic capacity limits and "Full" badges

✅ Duplicate Prevention - Email-based validation prevents duplicate registrations

✅ Form Validation - Client and server-side validation using Zod

User Experience
✅ Optimistic UI Updates - Instant feedback before server response

✅ Loading Skeletons - Smooth loading states with skeleton components

✅ Toast Notifications - Success/error feedback with beautiful toasts

✅ Empty States - Helpful prompts when no data exists

✅ Responsive Design - Mobile-first, works on all devices

Technical Features
✅ Type-Safe - End-to-end TypeScript with Zod schema validation

✅ Docker PostgreSQL - Containerized database for easy setup

✅ Prisma ORM - Type-safe database queries and migrations

✅ React Query - Server state management with caching

✅ Modern UI - Shadcn UI components with Tailwind CSS

✅ Production Ready - Error handling, logging, and best practices

🛠 Tech Stack
Frontend
Framework: Next.js 16.1.1 (App Router with Turbopack)

Language: TypeScript 5.0+

Styling: Tailwind CSS 3.4+ with custom configuration

UI Components: Shadcn UI (Radix UI primitives)

Icons: Lucide React

Forms: React Hook Form + Zod validation

State Management: TanStack React Query (v5)

Backend
Runtime: Node.js 18+

API: Next.js API Routes (REST)

Database ORM: Prisma 5.22.0

Database: PostgreSQL 16 (Docker)

Validation: Zod schema validation

DevOps & Tools
Containerization: Docker & Docker Compose

Package Manager: npm

Linting: ESLint 9

Code Quality: Prettier (optional)

🔧 Prerequisites
Before you begin, ensure you have the following installed:

bash
# Required
- Node.js >= 18.17.0
- npm >= 9.0.0
- Docker Desktop >= 4.0.0
- Git

# Check versions
node --version   # Should be >= 18.17.0
npm --version    # Should be >= 9.0.0
docker --version # Should show Docker version
System Requirements:

OS: Windows 10/11, macOS 10.15+, or Linux

RAM: 4GB minimum (8GB recommended)

Disk: 2GB free space

📦 Installation Guide
Step 1: Clone Repository
bash
# Clone the repository
git clone <your-repository-url>
cd event-attendee-dashboard

# Or if starting fresh
mkdir event-attendee-dashboard
cd event-attendee-dashboard
Step 2: Install Dependencies
bash
# Install all npm packages
npm install

# This installs:
# - Next.js framework
# - Prisma client and CLI
# - React Query
# - Tailwind CSS
# - Shadcn UI components
# - All other dependencies
Step 3: Environment Configuration
Create a .env file in the root directory:

bash
# Copy the example file (if exists)
cp .env.example .env

# Or create manually
touch .env
Add the following environment variables to .env:

text
# Database Configuration (Docker PostgreSQL)
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/eventdb?schema=public"

# Next.js Configuration
NEXTAUTH_SECRET="your-super-secret-key-generate-with-openssl"

# Optional: Enable query logging
# PRISMA_LOG_LEVEL=info
Generate a secure secret:

bash
# On Linux/macOS
openssl rand -hex 32

# On Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
🐳 Database Setup (Docker)
Step 1: Create Docker Compose File
Create docker-compose.yml in the root directory:

text
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    container_name: event-postgres-db
    restart: always
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: eventdb
    ports:
      - "5433:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:
    driver: local
Step 2: Start PostgreSQL Container
bash
# Start the database
docker-compose up -d

# Verify it's running
docker ps

# Expected output:
# CONTAINER ID   IMAGE              STATUS         PORTS
# abc123...      postgres:16-alpine Up 30 seconds  0.0.0.0:5433->5432/tcp
Step 3: Initialize Database Schema
bash
# Push Prisma schema to database
npx prisma db push

# Expected output:
# ✔ Generated Prisma Client
# ✔ Your database is now in sync with your Prisma schema.
Step 4: Verify Database (Optional)
bash
# Open Prisma Studio - Database GUI
npx prisma studio

# Opens at http://localhost:5555
# You can view/edit data directly
🚀 Running the Application
Development Mode
bash
# Start the Next.js development server
npm run dev

# Server starts at:
# ➜ Local:   http://localhost:3000
# ➜ Network: http://192.168.x.x:3000
What happens:

Next.js server starts with Turbopack (faster than Webpack)

Hot reload enabled (changes reflect instantly)

API routes available at /api/*

Prisma Client connects to PostgreSQL

Production Build
bash
# Build for production
npm run build

# Start production server
npm run start

# Or combined
npm run build && npm run start
Useful Commands
bash
# View Docker logs
docker logs event-postgres-db

# Stop database
docker-compose down

# Stop and remove data
docker-compose down -v

# Restart database
docker-compose restart

# Generate Prisma Client (after schema changes)
npx prisma generate

# Create migration (for production)
npx prisma migrate dev --name migration_name

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
📁 Project Structure
text
event-attendee-dashboard/
├── 📂 src/
│   ├── 📂 app/                          # Next.js App Router
│   │   ├── 📂 api/                      # Backend API Routes
│   │   │   └── 📂 events/
│   │   │       ├── route.ts             # GET /api/events, POST /api/events
│   │   │       └── 📂 [id]/
│   │   │           ├── route.ts         # GET /api/events/:id
│   │   │           └── 📂 attendees/
│   │   │               └── route.ts     # POST /api/events/:id/attendees
│   │   ├── globals.css                  # Global styles + Tailwind
│   │   ├── layout.tsx                   # Root layout with providers
│   │   ├── page.tsx                     # Main dashboard page
│   │   └── providers.tsx                # React Query provider
│   │
│   ├── 📂 components/                   # React Components
│   │   ├── 📂 ui/                       # Shadcn UI Components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── skeleton.tsx
│   │   │   ├── scroll-area.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── toaster.tsx
│   │   │   └── use-toast.ts
│   │   │
│   │   ├── 📂 events/                   # Event-specific components
│   │   │   ├── event-form.tsx           # Create event form
│   │   │   ├── event-list.tsx           # Events grid display
│   │   │   └── event-card.tsx           # Individual event card
│   │   │
│   │   └── 📂 attendees/
│   │       └── attendee-dialog.tsx      # Register attendee modal
│   │
│   ├── 📂 hooks/                        # Custom React Hooks
│   │   ├── use-events.ts                # Event CRUD hooks
│   │   └── use-attendees.ts             # Attendee registration hooks
│   │
│   └── 📂 lib/                          # Utilities
│       ├── db.ts                        # Prisma client singleton
│       ├── utils.ts                     # Helper functions (cn, etc.)
│       ├── query-client.ts              # React Query config
│       └── validators.ts                # Zod schemas
│
├── 📂 prisma/
│   └── schema.prisma                    # Database schema
│
├── 📂 public/                           # Static assets
│
├── .env                                 # Environment variables (gitignored)
├── .env.example                         # Example environment file
├── .gitignore                           # Git ignore rules
├── docker-compose.yml                   # PostgreSQL Docker config
├── next.config.ts                       # Next.js configuration
├── package.json                         # Dependencies and scripts
├── postcss.config.mjs                   # PostCSS config for Tailwind
├── tailwind.config.ts                   # Tailwind CSS configuration
├── tsconfig.json                        # TypeScript configuration
└── README.md                            # This file
🔌 API Documentation
Base URL
text
http://localhost:3000/api
Endpoints
1. Get All Events
text
GET /api/events
Response (200 OK):

json
[
  {
    "id": "cmk6y759w00008gmsgdkyx5ka",
    "title": "Tech Meetup 2026",
    "description": "Monthly tech discussion",
    "date": "2026-01-15T18:30:00.000Z",
    "capacity": 50,
    "createdAt": "2026-01-09T14:30:00.000Z",
    "_count": {
      "attendees": 12
    }
  }
]
2. Get Single Event
text
GET /api/events/:id
Response (200 OK):

json
{
  "id": "cmk6y759w00008gmsgdkyx5ka",
  "title": "Tech Meetup 2026",
  "description": "Monthly tech discussion",
  "date": "2026-01-15T18:30:00.000Z",
  "capacity": 50,
  "attendees": [
    {
      "id": "att_123",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2026-01-09T15:00:00.000Z"
    }
  ],
  "_count": {
    "attendees": 1
  }
}
3. Create Event
text
POST /api/events
Content-Type: application/json
Request Body:

json
{
  "title": "Tech Meetup 2026",
  "description": "Monthly tech discussion",
  "date": "2026-01-15T18:30:00.000Z",
  "capacity": 50
}
Response (201 Created):

json
{
  "id": "cmk6y759w00008gmsgdkyx5ka",
  "title": "Tech Meetup 2026",
  "description": "Monthly tech discussion",
  "date": "2026-01-15T18:30:00.000Z",
  "capacity": 50,
  "createdAt": "2026-01-09T14:30:00.000Z"
}
4. Register Attendee
text
POST /api/events/:id/attendees
Content-Type: application/json
Request Body:

json
{
  "name": "John Doe",
  "email": "john@example.com"
}
Response (201 Created):

json
{
  "id": "att_123",
  "name": "John Doe",
  "email": "john@example.com",
  "eventId": "cmk6y759w00008gmsgdkyx5ka",
  "createdAt": "2026-01-09T15:00:00.000Z"
}
Error Responses:

json
// 400 Bad Request - Event Full
{
  "error": "Event is at full capacity"
}

// 400 Bad Request - Duplicate Registration
{
  "error": "Already registered for this event"
}

// 404 Not Found - Event Doesn't Exist
{
  "error": "Event not found"
}

// 400 Bad Request - Validation Error
{
  "error": "Invalid input data"
}
🗄️ Database Schema
Prisma Schema (prisma/schema.prisma)
text
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Event {
  id          String     @id @default(cuid())
  title       String
  description String?
  date        DateTime
  capacity    Int
  createdAt   DateTime   @default(now())
  attendees   Attendee[]

  @@index([date])
}

model Attendee {
  id        String   @id @default(cuid())
  name      String
  email     String
  eventId   String
  event     Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())

  @@unique([eventId, email])
  @@index([eventId])
}
Entity Relationship Diagram
text
┌─────────────────┐         ┌─────────────────┐
│     Event       │         │    Attendee     │
├─────────────────┤         ├─────────────────┤
│ id (PK)         │────────<│ id (PK)         │
│ title           │    1:N  │ name            │
│ description     │         │ email           │
│ date            │         │ eventId (FK)    │
│ capacity        │         │ createdAt       │
│ createdAt       │         └─────────────────┘
└─────────────────┘
Key Features
Cascade Delete: Deleting an event removes all its attendees

Unique Constraint: One email per event (prevents duplicates)

Indexes: Optimized queries on date and eventId

CUID: Collision-resistant unique IDs

🌍 Environment Variables
Required Variables
Variable	Description	Example	Required
DATABASE_URL	PostgreSQL connection string	postgresql://user:pass@localhost:5433/eventdb	✅ Yes
NEXTAUTH_SECRET	Secret key for session encryption	your-32-char-secret-key	✅ Yes
Optional Variables
Variable	Description	Default	Required
NODE_ENV	Environment mode	development	❌ No
PORT	Server port	3000	❌ No
PRISMA_LOG_LEVEL	Database query logging	warn	❌ No
Example .env File
text
# Database (Docker PostgreSQL)
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/eventdb?schema=public"

# Security
NEXTAUTH_SECRET="09af8b1f7c2e4d5a6b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0"

# Optional
NODE_ENV="development"
PORT=3000
PRISMA_LOG_LEVEL="info"
🎬 Features Demo
1. Create an Event
Click "New Event" button (gradient button in sidebar)

Fill in the form:

Title: "Tech Conference 2026" (3-100 chars)

Description: "Annual technology conference" (optional)

Date: Select future date/time

Capacity: 100 (1-1000)

Click "Create Event"

✅ Event appears instantly (optimistic UI)

🎉 Toast notification: "Event created successfully"

2. View Event Details
Click "View Details" on any event card

Modal opens showing:

Event title and metadata

Capacity tracker (e.g., "12 / 50")

Registration form

List of registered attendees

3. Register Attendees
Open event details dialog

Fill registration form:

Name: "Jane Smith" (1-100 chars)

Email: "jane@example.com" (valid email)

Click "Register"

✅ Attendee appears instantly in list

📊 Capacity counter updates (13 / 50)

🎉 Toast: "Successfully registered!"

4. Test Capacity Limits
Create event with capacity = 2

Register 2 attendees

Try registering a 3rd person

❌ Error toast: "Event is at full capacity"

🔴 Event card shows "Full" badge

🚫 Registration form disappears

5. Test Duplicate Prevention
Register attendee with email "test@example.com"

Try registering same email again

❌ Error toast: "Already registered for this event"

Form remains open for retry

6. Loading States
Refresh the page (F5)

See skeleton loaders while data loads

Smooth transition to real data

No flash of empty content

🔄 Development Workflow
Daily Development
bash
# 1. Start database (if not running)
docker-compose up -d

# 2. Start dev server
npm run dev

# 3. Open browser
# http://localhost:3000

# 4. Open Prisma Studio (optional)
npx prisma studio
# http://localhost:5555
Making Schema Changes
bash
# 1. Edit prisma/schema.prisma
# Add new fields or models

# 2. Push changes to database
npx prisma db push

# 3. Regenerate Prisma Client
npx prisma generate

# 4. Restart dev server
# Ctrl+C then npm run dev
Adding New UI Components
bash
# Install Shadcn UI component
npx shadcn@latest add <component-name>

# Example: Add select component
npx shadcn@latest add select
Code Quality
bash
# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint -- --fix

# Format code (if Prettier configured)
npm run format
🚢 Deployment
Deploy to Vercel (Recommended)
Push code to GitHub

bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
Set up Vercel

Go to vercel.com

Click "Import Project"

Select your GitHub repository

Vercel auto-detects Next.js

Add Environment Variables

Go to Project Settings → Environment Variables

Add DATABASE_URL (use hosted PostgreSQL)

Add NEXTAUTH_SECRET

Deploy

Click "Deploy"

Automatic deployments on every push

Deploy with Docker (Full Stack)
Create Dockerfile:

text
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build the app
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
Update docker-compose.yml to include app:

text
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: eventdb
    ports:
      - "5433:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://postgres:postgres@postgres:5432/eventdb
      NEXTAUTH_SECRET: ${NEXTAUTH_SECRET}
    depends_on:
      - postgres

volumes:
  postgres_data:
Deploy:

bash
docker-compose up -d
Hosted Database Options
Neon: Free PostgreSQL (recommended)

Railway: Free tier with PostgreSQL

Supabase: Free PostgreSQL with extras

PlanetScale: MySQL alternative

🧪 Testing
Manual Testing Checklist
 Create event with valid data

 Create event with invalid data (validation)

 View event details

 Register attendee

 Register duplicate email (should fail)

 Fill event to capacity

 Try registering to full event (should fail)

 Refresh page (data persists)

 Test on mobile device

 Test with slow network (loading states)

Test Cases
bash
# Test 1: Create Event
POST /api/events
Body: { title: "Test", date: "2026-02-01", capacity: 10 }
Expected: 201 Created

# Test 2: Get Events
GET /api/events
Expected: 200 OK with array

# Test 3: Register Attendee
POST /api/events/:id/attendees
Body: { name: "Test User", email: "test@test.com" }
Expected: 201 Created

# Test 4: Duplicate Registration
POST /api/events/:id/attendees (same email)
Expected: 400 Bad Request

# Test 5: Capacity Limit
(Fill event to capacity, then try registering)
Expected: 400 Bad Request
🛠️ Troubleshooting
Common Issues & Solutions
1. Database Connection Error
Error:

text
Error: P1001: Can't reach database server at localhost:5433
Solution:

bash
# Check if Docker container is running
docker ps

# If not running, start it
docker-compose up -d

# Check container logs
docker logs event-postgres-db

# Verify port 5433 is not in use
netstat -ano | findstr :5433  # Windows
lsof -i :5433                 # macOS/Linux
2. Prisma Client Not Generated
Error:

text
Cannot find module '@prisma/client'
Solution:

bash
# Generate Prisma Client
npx prisma generate

# Restart dev server
npm run dev
3. Port 3000 Already in Use
Error:

text
Port 3000 is already in use
Solution:

bash
# Find and kill process on port 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
4. Tailwind Styles Not Loading
Error: Components look unstyled

Solution:

bash
# Clear Next.js cache
rm -rf .next

# Restart server
npm run dev

# Check globals.css is imported in layout.tsx
5. TypeScript Errors
Error: Type errors in IDE

Solution:

bash
# Restart TypeScript server in VS Code
# Ctrl+Shift+P → "TypeScript: Restart TS Server"

# Or check tsconfig.json paths
6. Docker Container Won't Start
Solution:

bash
# Stop all containers
docker-compose down

# Remove volumes
docker-compose down -v

# Rebuild and start
docker-compose up -d --build

# Check Docker Desktop is running
📚 Additional Resources
Documentation Links
Next.js: https://nextjs.org/docs

Prisma: https://www.prisma.io/docs

Tailwind CSS: https://tailwindcss.com/docs

Shadcn UI: https://ui.shadcn.com

React Query: https://tanstack.com/query/latest/docs

Docker: https://docs.docker.com

Learning Resources
Next.js App Router: Tutorial

Prisma Tutorial: Getting Started

TypeScript Handbook: Learn TypeScript

🤝 Contributing
Contributions are welcome! Please follow these steps:

Fork the repository

Create a feature branch

bash
git checkout -b feature/amazing-feature
Commit your changes

bash
git commit -m "Add amazing feature"
Push to the branch

bash
git push origin feature/amazing-feature
Open a Pull Request

Code Style
Use TypeScript for all new files

Follow ESLint rules

Add comments for complex logic

Write meaningful commit messages

📄 License
This project is licensed under the MIT License.

text
MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
🎯 Project Highlights for Submission
Key Achievements
✅ Full-Stack Application: Complete frontend + backend + database integration
✅ Modern Tech Stack: Latest Next.js 16 with App Router and Turbopack
✅ Docker Integration: Containerized PostgreSQL database
✅ Type Safety: End-to-end TypeScript with Zod validation
✅ Database Design: Well-structured schema with relations and constraints
✅ User Experience: Optimistic UI, loading states, error handling
✅ Clean Architecture: Organized folder structure with separation of concerns
✅ Production Ready: Environment variables, error boundaries, security practices
✅ Documentation: Comprehensive README with setup instructions
✅ Responsive Design: Works seamlessly on mobile, tablet, and desktop

Technical Complexity
⚡ React Query for server state management

🔄 Optimistic UI updates with rollback on error

🎨 Custom Shadcn UI components with Tailwind CSS

🔒 Form validation (client + server)

🐳 Docker Compose for database orchestration

📊 Prisma ORM with migrations

🚀 API route handlers with Next.js 15+ async params

👨‍💻 Author
Your Name
📧 gurigurmeet1234567@gmail.com
🔗 LinkedIn :- https://www.linkedin.com/in/gurmeet-singh-rathor-1bbbaa270/
Gitgub:- https://github.com/Guri9368/

🙏 Acknowledgments
Next.js Team - Amazing React framework

Prisma Team - Best-in-class TypeScript ORM

Shadcn - Beautiful, accessible UI components

Tailwind Labs - Utility-first CSS framework

Vercel - Deployment and hosting platform

<div align="center">
⭐ Star this repository if you found it helpful!

Made with ❤️ using Next.js 16 - TypeScript - PostgreSQL - Docker

January 2026

</div>
