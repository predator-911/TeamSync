# TaskForge

TaskForge is a full-stack team task management application built with Next.js 14, TypeScript, Prisma, PostgreSQL, and NextAuth credentials auth.

## Features
- Credentials auth (signup/login/logout) with bcrypt hashing and JWT sessions
- RBAC with secure `ADMIN` and `MEMBER` permissions
- Membership-scoped Projects and Tasks APIs
- Task lifecycle management (`TODO`, `IN_PROGRESS`, `COMPLETED`) and priorities
- Commenting and activity logging
- Protected Dashboard and Kanban APIs with scoped analytics
- Zod validation for create/update payloads (including strict PATCH validation)
- Railway-ready deployment workflow with Prisma migrations

## Tech Stack
- Next.js 14 App Router + TypeScript
- TailwindCSS + sonner + lucide-react
- React Hook Form + Zod + Zustand
- Prisma ORM + PostgreSQL
- NextAuth (credentials provider + JWT strategy)

## Project Structure
```
app/
  (auth)/login
  (auth)/signup
  dashboard/
  api/
components/
lib/
prisma/
  migrations/
hooks/
types/
actions/
```

## Local Setup
1. Install dependencies
   ```bash
   npm install
   ```
2. Configure env
   ```bash
   cp .env.example .env
   ```
3. Apply migrations
   ```bash
   npx prisma migrate dev
   ```
4. Start app
   ```bash
   npm run dev
   ```

## Environment Variables
- `DATABASE_URL` PostgreSQL connection string
- `NEXTAUTH_SECRET` strong random secret
- `NEXTAUTH_URL` app base URL

## RBAC Rules
- **Admin**
  - create projects
  - create tasks
  - patch task fields (title, description, dueDate, assignedUserId, status, priority)
- **Member**
  - only see tasks assigned to themselves inside projects they belong to
  - can only patch their own task `status`
  - can comment only on tasks in projects they belong to

## Railway Deployment
1. Push repo to GitHub
2. Create Railway project and link repo
3. Add PostgreSQL service
4. Set env vars (`DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`)
5. Build command:
   ```bash
   npm run build
   ```
6. Start command:
   ```bash
   npm run start
   ```
7. Run migrations in Railway shell:
   ```bash
   npx prisma migrate deploy
   ```

## Build Readiness Checklist
- `npm install`
- `npx prisma generate`
- `npm run build`
- `npx prisma migrate deploy` (deployment)

## Screenshot Placeholders
- `docs/screenshots/login.png`
- `docs/screenshots/dashboard.png`
- `docs/screenshots/kanban.png`
