# ⚡ SnipURL — Full-Stack URL Shortener & Link Management Platform

A high-performance, modern full-stack URL Shortener built with **React 19**, **Vite**, **Tailwind CSS**, **Node.js**, **Express**, **Drizzle ORM**, and **PostgreSQL**.

Featuring a sleek dark-mode glassmorphic user interface, instant 302 redirections, custom branded slug aliases, dynamic vector QR code generator & download, JWT authentication, and a personal link management dashboard.

---

## 🚀 Features

- **🎨 Modern Glassmorphic UI**: Sleek dark theme with neon indigo/cyan glow, backdrop blurs, responsive design, and smooth animations.
- **⚡ Lightning-Fast Shortening**: Paste any long link, shorten in one click or press `Enter`, and celebrate with confetti!
- **🏷️ Custom Slug Aliases**: Option to customize your back-half alias (e.g. `http://localhost:8000/my-portfolio`).
- **📱 Dynamic QR Code Generator**:
  - Live vector QR code generation.
  - Light/Dark theme toggle for printing and screen presentations.
  - 1-click **Download PNG (High-Res 1000x1000)** directly to your device.
- **🔐 Secure Authentication**:
  - JWT-based authentication with salt-hashed password security.
  - Instant session management with auto-login on signup.
- **📊 Personal Link Dashboard**:
  - View all your shortened URLs with real-time search and filter.
  - Domain favicon integration.
  - 1-click URL copying with toast notifications.
  - Creation dates and external destination previews.
  - Delete links with safety confirmation modal.
- **🛡️ Full-Stack Integration**:
  - Express serves the API, handles fast 302 redirects, and directly serves the built React SPA in production!

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **QR Codes**: `qrcode.react` (SVG + PNG Canvas export)
- **Effects**: `canvas-confetti`

### Backend
- **Runtime**: Node.js (ES Modules)
- **Server**: Express.js with CORS & JSON middlewares
- **Database & ORM**: PostgreSQL + Drizzle ORM
- **Validation**: Zod schema validation
- **Auth**: JSON Web Tokens (`jsonwebtoken`) & crypto password hashing

---

## 🏁 Quick Start Guide

### 1. Start the PostgreSQL Database
If you have Docker installed, start the database with Docker Compose:
```bash
docker-compose up -d
```
*(Connection string in `.env`: `postgres://postgres:postgres@localhost:5432/mydatabase`)*

### 2. Push Database Schema (Drizzle ORM)
Run database migrations/push to initialize the tables:
```bash
pnpm run db:push
```

### 3. Run the Backend & Frontend

#### Option A: Run Both in Development Mode
- **Terminal 1 (Backend)**:
  ```bash
  pnpm run dev
  ```
  *Server runs at `http://localhost:8000`*

- **Terminal 2 (Frontend with Hot-Reload)**:
  ```bash
  pnpm run dev:frontend
  ```
  *Frontend runs at `http://localhost:5173` with proxy to the backend.*

#### Option B: Unified Full-Stack Server
The backend is already configured to serve the built frontend directly:
```bash
# Build the frontend
pnpm run build:frontend

# Start the unified server
pnpm start
```
Now visit **`http://localhost:8000`** in your browser!

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/health` | No | Health check and server status |
| `POST` | `/user/signup` | No | Register new user `{ firstName, lastName?, email, password }` |
| `POST` | `/user/login` | No | Login user `{ email, password }` |
| `GET` | `/user/me` | Bearer Token | Fetch current logged-in user profile |
| `POST` | `/shorten` | Bearer Token | Shorten a URL `{ url, code? }` |
| `GET` | `/codes` | Bearer Token | Fetch all links created by current user |
| `DELETE` | `/:id` | Bearer Token | Delete a shortened link by UUID |
| `GET` | `/:shortCode` | No | 302 Redirection to target URL |

---

## 📁 Project Structure

```
URL_SHORTNER/
├── db/                     # Drizzle ORM database connection & client
├── middleware/             # Auth & JWT verification middlewares
├── models/                 # Users & URLs schemas (PostgreSQL tables)
├── routes/                 # Express API routes (user, url, shorten, redirect)
├── services/               # Business logic (users, url hashing/shortening)
├── utils/                  # Password hashing & JWT generation utilities
├── validations/            # Zod validation schemas
├── frontend/               # Complete Modern React 19 + Vite Frontend
│   ├── src/
│   │   ├── components/     # UI Components (Navbar, HeroShortener, Dashboard, QRCodeModal, AuthModal, Features, Footer, Toast)
│   │   ├── config/         # API client & endpoint helpers
│   │   ├── context/        # Auth Context & JWT Session management
│   │   ├── App.jsx         # Main Application Layout & State
│   │   └── index.css       # Tailwind CSS & Glassmorphic Design tokens
│   └── vite.config.js      # Vite configuration & backend proxy
├── docker-compose.yml      # PostgreSQL container configuration
├── drizzle.config.js       # Drizzle Kit configuration
├── index.js                # Express Server entrypoint & static SPA handler
└── package.json            # Scripts & dependencies
```
