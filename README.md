# c4gg – Citizens For Good Governance

A lightweight, production-ready **React + Vite + TypeScript + Tailwind** boilerplate, ready to use with **Supabase Auth (Google)**, **form validation**, and **Docker**.
This project is designed for **public reporting apps** or MVPs.

---

## ⚡ Features

- React + TypeScript + Vite (fast, modern dev)
- Tailwind CSS for styling
- Supabase integration (Google Auth ready)
- Form validation with **Zod** + **React Hook Form**
- Docker + docker-compose for **development & production**
- Cross-platform folder creation script (Windows/Linux/macOS)
- Clean folder structure:

```
src/
├─ components/
├─ pages/
├─ lib/
├─ schemas/
├─ styles/
public/
Dockerfile
docker-compose.yml
setup-project.js      # Cross-platform folder creation script
```

---

## 🛠 Setup Instructions

### 1. Clone Repo

```bash
git clone https://github.com/IT-for-good-governance/c4gg.git
cd c4gg
```

### 2. Create Project Folders & Placeholder Files

```bash
node setup-project.js
```

This ensures **all folders and placeholder files exist**.

---

### 3. Install Dependencies

```bash
npm install
```

> Ensure `package.json` exists. If not, run:

```bash
npm create vite@latest . -- --template react-ts
npm install tailwindcss postcss autoprefixer zod react-hook-form @hookform/resolvers @supabase/supabase-js
npx tailwindcss init -p
```

---

### 4. Configure Environment Variables

Create a `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

> Used by `src/lib/supabase.ts` to connect to your Supabase project.

---

### 5. Run Locally (Dev Mode)

```bash
npm run dev
```

Visit: `http://localhost:5173` (default Vite port)

---

### 6. Run in Docker

We provide **docker-compose** for both development and production:

#### Dev Mode (hot reload)
```bash
docker-compose up web
```
- Access via `http://localhost:5173`  
- Volumes allow live changes to reflect immediately

#### Production Mode
```bash
docker-compose up web-prod
```
- Access via `http://localhost:3000`  
- Nginx serves the built static files  
- Multi-stage Dockerfile keeps the image small

---

### 7. Folder & File Structure

```
src/
├─ main.tsx           # Entry point
├─ App.tsx            # Main App component
├─ components/        # Reusable components
│  └─ FormInput.tsx
├─ pages/             # App pages
│  └─ Home.tsx
├─ lib/               # Supabase and helpers
│  └─ supabase.ts
├─ schemas/           # Zod validation schemas
│  └─ userSchema.ts
├─ styles/
│  └─ index.css
public/
└─ favicon.ico
Dockerfile
docker-compose.yml
setup-project.js      # Cross-platform folder creation script
```

---

### 8. Supabase Integration

- Supabase Auth (Google login)
- Users table and optional reports/news tables can be added easily
- Example user schema is in `src/schemas/userSchema.ts`

---

### ✅ Tips & Notes

- Make sure `package.json` exists and dependencies are installed
- `.env` file is required for Supabase connection
- Docker **will create container folders**, but **host folders must exist** (handled by `setup-project.js`)
- Tailwind styles are imported via `src/styles/index.css`
- Validation is handled by **Zod + React Hook Form**
- Docker handles dev hot reload and production build automatically

---

### 9. Next Steps

- Add `users`, `reports`, and `news` tables in Supabase
- Connect forms to Supabase (insert/query)
- Add optional `news_images` or report attachments
- Extend components/pages for full public-reporting app

---

### ⚙️ Scripts

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```



Powered by : IT For Good Governance
