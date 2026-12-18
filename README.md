# StudySync

Intelligent academic collaboration platform for students.

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Prisma 6 + SQLite (default). Switch to PostgreSQL by changing `provider` in `prisma/schema.prisma` and `DATABASE_URL`.
- NextAuth.js v5 (credentials)

## Setup

1. Install dependencies: `bun install`
2. Copy env: `cp .env.example .env`
3. Create database: `bun x prisma db push`
4. (Optional) Seed demo data: `bun prisma/seed.ts`
5. Run dev server: `bun run dev`
6. Open http://localhost:3000 and log in with a demo account (see Demo accounts below).

## Scripts

- `bun run dev` - development server
- `bun run build` - production build
- `bun run start` - start production server
- `bun x prisma studio` - database browser

## Features

Authentication, student profiles, partner matching, notes repository with upload/download/bookmark/rating/comments, real-time-ish chat, study groups, study rooms, Pomodoro timer, planner/tasks, goals, community forum, notifications, analytics, settings (theme), admin dashboard. Dark and light themes supported.

## Demo accounts

Each seeded user has the password `password123` unless you set `SEED_PASSWORD` before running the seed script.

## Notes

- File uploads are stored in `public/uploads`.
- To use PostgreSQL/Supabase, update `prisma/schema.prisma` datasource and `DATABASE_URL`, then run `bun x prisma db push`.
