# 401(k) Enrollment – React (Vite)

A professional, multi-step **401(k) enrollment** demo built in **React + Vite**.  
It preserves form state across pages (via `localStorage`), includes a **step progress bar**, **confirmation modal**, **dark mode**, **auto scroll-to-top**, and a polished UI suitable for showcasing in a portfolio.

## ✨ Features
- Multi-step flow: Personal → Employment → Contributions → Beneficiaries → Review → Submit
- Persistent data with `localStorage` (safe to refresh or return later)
- Step indicator / progress bar
- Submit confirmation modal
- Dark / Light / System theme (remembers preference)
- Auto scroll-to-top on route change
- Clean, responsive layout (no heavy UI libraries)
- Footer with GitHub & LinkedIn icons

## 🧰 Tech Stack
- React 18 + Vite
- React Router v6
- Vanilla CSS (custom design system with CSS variables)

## 📦 Getting Started
```bash
# 1) install
npm install

# 2) dev server
npm run dev

# 3) production build
npm run build

# 4) preview built app
npm run preview
