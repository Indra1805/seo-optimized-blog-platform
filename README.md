# SEO-Optimized Blog Platform

A production-grade, SEO-first blog platform built using **Next.js App Router**, **Static Site Generation (SSG)**, and **Tailwind CSS**.

This project demonstrates real-world frontend architecture, performance optimization, and search engine optimization best practices.

---

## 🚀 Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Static Site Generation (SSG)
- Framer Motion
- JSONPlaceholder (content API)

---

## ✨ Features

- ⚡ Static Site Generation for all blog pages
- 🔍 SEO-optimized metadata (titles, descriptions, canonical URLs)
- 🗂️ Dynamic routing for blog posts
- 📄 Pagination with crawlable URLs
- 🧭 Breadcrumb navigation with structured data (JSON-LD)
- 🗺️ Automatic sitemap.xml generation
- 🤖 robots.txt for crawl control
- 📱 Fully responsive, mobile-first UI
- 🎞️ Subtle UI animations with Framer Motion
- ❌ Proper 404 handling

---

## 🧠 SEO Highlights

- Pre-rendered HTML delivered to search engines
- Metadata generated at build time
- Sitemap for fast indexing
- Breadcrumb structured data for better SERP appearance
- Clean URL structure

---

## 📂 Project Structure

```txt
app/
├─ blog/
│  ├─ page.tsx
│  ├─ page/[page]/page.tsx
│  └─ [id]/page.tsx
├─ sitemap.ts
├─ robots.ts
├─ layout.tsx
├─ page.tsx
components/
├─ BlogCard.tsx
├─ Breadcrumbs.tsx
├─ Pagination.tsx
lib/
├─ posts.ts

🛠️ Getting Started
npm install
npm run dev

Open:
http://localhost:3000

📌 Use Cases
Content-driven blogs
Marketing websites
Documentation platforms
SEO-focused landing pages

📈 Performance
Optimized Core Web Vitals
Minimal JavaScript footprint
CDN-ready static output

🧪 API Source
This project uses:
https://jsonplaceholder.typicode.com/posts

