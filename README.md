# 🚀 Rick & Morty — Next.js 14 Application

A modern, production‑style web app built using **Next.js 14**, consuming the Rick and Morty public API.
---

## 📦 Tech Stack

| Technology              | Description                                         |
| ----------------------- | --------------------------------------------------- |
| Next.js 14 (App Router) | File‑based routing, server components               |
| TypeScript              | Type‑safe development                               |
| TailwindCSS             | Utility‑based styling                               |
| Ant Design              | UI components (Cards, Pagination, Skeleton, Select) |
| Framer Motion           | Layout and shared element animations                |
| Rick and Morty API      | Public API used to fetch character data             |

---

## 🏗 Project Structure

```
app/
 ├─ page.tsx            → List page (/)
 ├─ about/page.tsx      → About page (/about)
 └─ character/[id]/      → Detail page (/character/:id)

components/             → Reusable UI components
lib/                    → API utilities
type/                   → types
```

---

## 🛠 Setup & Installation

### 1️⃣ Prerequisites

* Node.js **v20** (supported via `.nvmrc`)
* npm / yarn / pnpm

### 2️⃣ Install dependencies

```bash
npm install
# or
pnpm install
```

### 3️⃣ Development server

```bash
npm run dev
```

Visit 👉 [http://localhost:3000](http://localhost:3000)

---

## 🌍 Environment Variables

Create `.env.local` and add:

```bash
NEXT_PUBLIC_API_BASE_URL=https://rickandmortyapi.com/api
```

---

## 📘 Development Story

This project evolved iteratively:

1. Base UI + data fetching
2. Added filters, search, pagination
3. Improved UI responsiveness
4. Added animations and loading UX
5. Documentation polishing

---

## 👤 Author

**Muhammad Harris**

---

## 🎉 License

Free to use for personal or educational purposes.
