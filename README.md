# 🎯 Event Attendee Dashboard

A **production-ready, full-stack event management system** built with **Next.js 16**, **Prisma ORM**, **PostgreSQL (Docker)**, **TypeScript**, **Tailwind CSS**, and **Shadcn UI**.

It features **real-time attendee tracking**, **optimistic UI updates**, **capacity management**, and **robust form validation**, following modern engineering best practices.

---

## 📋 Table of Contents

- ✨ Features  
- 🛠 Tech Stack  
- 🔧 Prerequisites  
- 📦 Installation Guide  
- 🐳 Database Setup (Docker – Single Container)  
- 🚀 Running the Application  
- 📁 Project Structure  
- 🔌 API Documentation  
- 🗄️ Database Schema  
- 🌍 Environment Variables  
- 🎬 Features Demo  
- 🚢 Deployment  
- 🧪 Testing  
- 🛠 Troubleshooting  
- 🤝 Contributing  
- 📄 License  

---

## ✨ Features

### ✅ Core Functionality
- Event creation, viewing, and management (CRUD)
- Real-time attendee registration with capacity enforcement
- Automatic **“Full”** event handling
- Email-based duplicate registration prevention
- Client & server-side validation using **Zod**

### 🎨 User Experience
- Optimistic UI updates for instant feedback
- Skeleton loaders for smooth loading states
- Toast notifications for success & error handling
- Helpful empty states
- Fully responsive, mobile-first UI

### ⚙️ Technical Highlights
- End-to-end type safety with **TypeScript**
- Dockerized PostgreSQL database
- Prisma ORM with schema constraints & indexing
- Server state caching with **TanStack React Query**
- Modern UI using **Shadcn UI + Tailwind CSS**
- Production-grade error handling & architecture

---

## 🛠 Tech Stack

### Frontend
- **Framework:** Next.js 16 (App Router + Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI:** Shadcn UI (Radix UI)
- **Forms:** React Hook Form + Zod
- **State:** TanStack React Query
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js 18+
- **API:** Next.js API Routes
- **ORM:** Prisma
- **Database:** PostgreSQL 16

### DevOps & Tools
- Docker
- ESLint
- npm

---

## 🔧 Prerequisites

```bash
node --version    # >= 18.17.0
npm --version     # >= 9.0.0
docker --version
System Requirements

OS: Windows / macOS / Linux

RAM: 4GB minimum (8GB recommended)

Disk: 2GB free

📦 Installation Guide
1️⃣ Clone Repository
bash
Copy code
git clone <your-repo-url>
cd event-attendee-dashboard
2️⃣ Install Dependencies
bash
Copy code
npm install
🐳 Database Setup (Docker – Single Container)
This project uses PostgreSQL running in a Docker container (no Docker Compose).

Step 1: Pull PostgreSQL Image
bash
Copy code
docker pull postgres:16-alpine
Step 2: Run PostgreSQL Container
bash
Copy code
docker run -d \
  --name event-postgres-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=admin \
  -e POSTGRES_DB=eventdb \
  -p 5433:5432 \
  postgres:16-alpine
Step 3: Verify Container is Running
bash
Copy code
docker ps
Expected:

bash
Copy code
postgres:16-alpine   Up   0.0.0.0:5433->5432/tcp
🌍 Environment Variables
Create a .env file in the root directory:

env
Copy code
DATABASE_URL="postgresql://postgres:admin@localhost:5433/eventdb"
NEXTAUTH_SECRET="your-32-character-secret"
Generate secret:

bash
Copy code
openssl rand -hex 32
🗄️ Initialize Database Schema
bash
Copy code
npx prisma db push
npx prisma generate
(Optional)

bash
Copy code
npx prisma studio
➡️ http://localhost:5555

🚀 Running the Application
Development
bash
Copy code
npm run dev
➡️ http://localhost:3000

Production
bash
Copy code
npm run build
npm run start
📁 Project Structure
graphql
Copy code
src/
 ├── app/            # App Router & API routes
 ├── components/     # UI & feature components
 ├── hooks/          # Custom React hooks
 ├── lib/            # Utilities & DB client
prisma/
 └── schema.prisma
🔌 API Documentation
Get All Events
bash
Copy code
GET /api/events
Create Event
bash
Copy code
POST /api/events
Register Attendee
bash
Copy code
POST /api/events/:id/attendees
Handled Errors

Event full

Duplicate registration

Invalid input

Event not found

🗄️ Database Schema
prisma
Copy code
model Event {
  id          String     @id @default(cuid())
  title       String
  description String?
  date        DateTime
  capacity    Int
  createdAt   DateTime   @default(now())
  attendees   Attendee[]
}

model Attendee {
  id        String   @id @default(cuid())
  name      String
  email     String
  eventId   String
  event     Event    @relation(fields: [eventId], references: [id], onDelete: Cascade)

  @@unique([eventId, email])
}
🎬 Features Demo
Instant event creation (optimistic UI)

Real-time attendee count updates

Capacity auto-locking

Duplicate email prevention

Skeleton loaders and toast notifications

🚢 Deployment
Vercel (Recommended)
Push project to GitHub

Import repository in Vercel

Add environment variables

Deploy 🚀

🧪 Testing Checklist
Create & view events

Register attendees

Duplicate prevention

Capacity enforcement

Page refresh persistence

Mobile responsiveness

🛠 Troubleshooting
Database not connecting?

bash
Copy code
docker ps
docker start event-postgres-db
Prisma client error?

bash
Copy code
npx prisma generate
Port conflict?

bash
Copy code
PORT=3001 npm run dev
🤝 Contributing
bash
Copy code
git checkout -b feature/your-feature
git commit -m "Add feature"
git push origin feature/your-feature
Open a Pull Request 🚀

📄 License
MIT License © 2026

👨‍💻 Author
Gurmeet Singh Rathour
📧 gurigurmeet1234567@gmail.com
🔗 LinkedIn
💻 GitHub

<div align="center">
⭐ Star this repository if you found it helpful!
Made with ❤️ using Next.js · TypeScript · PostgreSQL · Docker

</div> ```
