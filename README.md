# ArtistWorks Demo (Next.js)

This repo now uses Next.js + React with Tailwind CSS. Screens implemented: Login, Lesson Overview, and Lesson Detail (video + playlist). Mock data is generated client-side.

## Requirements
- Docker (recommended) or Node 22+

## Quick Start
- Dev server in Docker:
```bash
make dev
```
Visit http://localhost:3000

## Structure
- `app/page.tsx` (login)
- `app/lessons/page.tsx` (overview)
- `app/lessons/[id]/page.tsx` (detail)
- `public/videos/sample.mp4` (add a small mp4 to enable video)

## Tests
- `make test` runs Vitest in Node 22 container
