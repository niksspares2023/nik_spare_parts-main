# Niks Spares — Next.js Application

A modern spare parts e-commerce platform for JCB-type heavy machinery, built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4, CSS Variables |
| Database | PostgreSQL (Prisma 7, Neon) |
| Auth | Better Auth (managed) |
| Email | Resend + React Email |
| UI | Radix UI, Lucide React, shadcn patterns |
| State | TanStack Query, TanStack Table |
| Animation | Motion (Framer Motion) |
| 3D | Three.js |
| Payments/Uploads | UploadThing |
| AI | Google Generative AI (Gemini) |

---

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment variables (see .env.example)
cp .env.example .env
# Edit .env with your keys

# Generate Prisma client
npm run postinstall

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage (Hero, Categories, HowWeWork, Export, Trust, Follow)
│   ├── layout.tsx         # Root layout (fonts, providers, navbar, footer)
│   ├── [...slug]/         # Dynamic routes (about, products, blogs, contact, etc.)
│   ├── auth/              # Authentication pages
│   └── dashboard/         # Admin dashboard
├── components/
│   ├── home/              # Homepage sections
│   ├── layout/            # Navbar, Footer, TopBar, Providers
│   ├── ui/                # Reusable UI primitives (Card, Dialog, Table, etc.)
│   └── become-a-dealer/   # Dealer signup flow
├── lib/                   # Utilities (Prisma, Resend, Auth, Utils)
├── hooks/                 # Custom React hooks
├── actions/               # Server actions
├── prisma/                # Database schema
├── public/                # Static assets (logo, images, world-map.svg)
└── motlab-promo/          # 🎬 Promo video (see below)
```

---

## Key Features

- **Product catalogue** with categories, search, and detail pages
- **Dealer signup flow** with multi-step form
- **Blog system** with rich text (Tiptap)
- **Admin dashboard** with user management
- **Authentication** (email/password, OAuth, magic links)
- **Email notifications** (Resend + React Email templates)
- **Image uploads** (UploadThing)
- **Real-time chat widget** (WhatsApp integration)
- **SEO-optimized** with dynamic metadata

---

## 🎬 Promo Video (`motlab-promo/`)

A **32-second portrait (9:16) brand promo** built entirely as code with [motlab](https://github.com/staryone/motlab) — no AI generation.

```bash
cd motlab-promo
motlab edit .          # Opens viewer at http://127.0.0.1:4173/p/motlab-promo/
```

**Details:** [`motlab-promo/README.md`](motlab-promo/README.md)

| Spec | Value |
|------|-------|
| Orientation | 1080 × 1920 (9:16) |
| Duration | ~32.5s (7 scenes) |
| Scenes | Logo → Hero → How We Work → Products → Trust → Export → CTA |
| Transitions | Shape morphs (circle/rounded rect carry across cuts) |
| Font | Manrope (400/600/800) |
| Colours | Navy `#1A2535`, Gold `#E8B400` |
| Audio | Local TTS voiceover (32.5s, matches video) |
| Assets | All from `public/` (logo, hero bg, world map) |

**Export:** Press **Export** in viewer → 720p/1080p/1440p/4K → lands in `motlab-promo/out/`

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Neon/PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Yes | Auth encryption key (32+ chars) |
| `BETTER_AUTH_URL` | Yes | App URL (e.g. `http://localhost:3000`) |
| `RESEND_API_KEY` | Yes | Resend API key |
| `RESEND_FROM_EMAIL` | Yes | Verified sender domain |
| `NEXT_PUBLIC_APP_URL` | Yes | Public app URL for email links |
| `GOOGLE_GENERATIVE_AI_API_KEY` | No | Gemini API for AI features |
| `UPLOADTHING_TOKEN` | No | UploadThing for file uploads |
| `ADMIN_EMAILS` | No | Comma-separated admin emails |

---

## Scripts

```bash
npm run dev              # Development server (Turbopack)
npm run build            # Production build
npm run start            # Production server
npm run resend:check     # Verify email domain + DNS
npm run resend:check -- --verify  # Re-check DNS
npx prisma studio        # Database GUI
npx prisma migrate dev   # Run migrations
```

---

## Deployment

**Vercel (recommended):**
1. Connect GitHub repo to Vercel
2. Add environment variables
3. Deploy — automatic builds on push

**Docker/Standalone:**
```bash
npm run build
# Output in .next/standalone for container deployment
```

---

## Database (Neon + Prisma)

- **Branch-based workflow**: Each PR gets a Neon branch with copied data
- **Instant restore**: Point-in-time recovery to any second
- **Autoscaling**: Scales to zero when idle
- **Read replicas**: For analytics/heavy queries

```bash
# Create a branch for a feature
npx neonctl branches create feature/xyz

# Run migrations on branch
npx prisma migrate deploy --preview-feature
```

---

## License

Private project — all rights reserved.