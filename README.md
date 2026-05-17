# AI bazar Azərbaycan — Next.js

Mövcud statik landing page-in tam funksional Next.js versiyası.
**UI və dizayn sistemi tamamilə eyni qaldı** — sadəcə React komponentləri,
TypeScript, autentifikasiya və qorunan dashboard əlavə edildi.

## Texnologiyalar

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS** (custom CSS dəyişənləri ilə birlikdə)
- **Prisma ORM** (default: SQLite, PostgreSQL/MySQL-ə keçmək asandır)
- **NextAuth.js** — JWT sessiya strategiyası
- **Google OAuth** + **Credentials (e-poçt + şifrə)**
- **bcryptjs** — şifrə hash-i
- **zod** — input validasiyası

## Quraşdırma

### 1. Paketləri qur

```bash
npm install
```

### 2. `.env` faylını yarat

`.env.example`-i kopyala və dəyərləri tamamla:

```bash
cp .env.example .env
```

`NEXTAUTH_SECRET` yarat:

```bash
openssl rand -base64 32
```

### 3. Google OAuth (istəyə bağlı, ancaq tövsiyə olunur)

1. https://console.cloud.google.com/ → yeni layihə
2. **APIs & Services → Credentials → Create Credentials → OAuth client ID**
3. Application type: **Web application**
4. Authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://your-domain.com/api/auth/callback/google` (production)
5. **Client ID** və **Client Secret** dəyərlərini `.env` faylına yaz

### 4. Database

```bash
# SQLite (default — heç bir əlavə server lazım deyil)
npx prisma db push

# Prisma Studio (database GUI)
npm run db:studio
```

PostgreSQL istifadə etmək istəyirsənsə:
1. `prisma/schema.prisma` faylında `provider = "postgresql"` et
2. `.env`-də `DATABASE_URL`-i PostgreSQL connection string-i ilə əvəz et
3. `npx prisma db push`

### 5. İşə sal

```bash
npm run dev
```

Brauzerdə aç: **http://localhost:3000**

## Səhifələr

| Yol | Təsvir | Qorunan? |
|---|---|---|
| `/` | Ana landing page (Hero, Marketplace, Pricing və s.) | ❌ |
| `/login` | Giriş səhifəsi (e-poçt+şifrə və Google) | ❌ |
| `/register` | Qeydiyyat səhifəsi | ❌ |
| `/dashboard` | İstifadəçi paneli | ✅ JWT |
| `/api/auth/register` | Qeydiyyat API endpoint | ❌ |
| `/api/auth/[...nextauth]` | NextAuth endpoint-ləri | — |

## Necə işləyir?

### Autentifikasiya axını

1. **Credentials**: `/register` → şifrə bcrypt ilə hash olunur → DB-ə yazılır → avtomatik giriş
2. **Google OAuth**: `signIn('google')` → Google → callback → istifadəçi DB-də yaradılır/tapılır
3. **Sessiya**: JWT strategiyası — sessiya cookie-də şifrələnmiş token kimi saxlanır
4. **Qoruma**: `middleware.ts` `/dashboard/*` yollarını qoruyur. Ayrıca `getServerSession()` ilə server-side yoxlama

### Sessiya istifadəsi

```tsx
// Server component
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

const session = await getServerSession(authOptions);

// Client component
'use client';
import { useSession } from 'next-auth/react';
const { data: session, status } = useSession();
```

## Production deploy

### Vercel (tövsiyə olunur)
1. GitHub-a push et
2. Vercel-də import et
3. Environment variables əlavə et (`.env`-dəki dəyərləri)
4. PostgreSQL üçün **Vercel Postgres** və ya **Supabase**/**Neon** istifadə et
5. `NEXTAUTH_URL`-i production domain-ə dəyiş

### Hostinger / VPS
- Node.js 18+ tələb olunur (statik export yox, çünki API və auth lazımdır)
- `npm run build && npm start`
- Nginx reverse proxy quraşdır

## Struktur

```
src/
├── app/
│   ├── api/auth/
│   │   ├── [...nextauth]/route.ts   # NextAuth handler
│   │   └── register/route.ts        # Qeydiyyat API
│   ├── dashboard/page.tsx           # Qorunan panel
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── globals.css                  # Eyni dizayn sistemi
│   ├── layout.tsx                   # Root layout (orblar + fontlar)
│   └── page.tsx                     # Landing
├── components/                      # Hero, Marketplace, Pricing və s.
├── lib/
│   ├── auth.ts                      # NextAuth options
│   └── prisma.ts                    # Prisma client
├── types/next-auth.d.ts             # Session type extension
└── middleware.ts                    # Route protection

prisma/
└── schema.prisma                    # DB modelləri
```

## Dizayn

Mövcud dizayn sistemi (`globals.css`) **heç bir dəyişiklik edilmədən** köçürüldü:
- Premium dark UI
- Glassmorphism
- Animasiyalı gradient orblar
- Smooth scrolling
- Mobile-first responsive
- TikTok stilində marketplace
- AI asistent, FAQ, testimonials, pricing, contact

Auth və dashboard səhifələri eyni CSS dəyişənlərindən istifadə edir, ona görə də vizual harmoniya saxlanılır.
