# SEO-Optimized Blog Platform

A production-ready, SEO-first blog platform built using **Next.js App Router**, **Static Site Generation (SSG)**, and **Tailwind CSS**.  
This project demonstrates real-world frontend architecture, performance optimization, and modern SEO best practices.

---

## 🚀 Tech Stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Static Site Generation (SSG)**
- **Framer Motion**
- **JSONPlaceholder API** (content source)

---

## ✨ Features

- ⚡ Static Site Generation for all blog pages
- 🔍 SEO-optimized metadata (titles, descriptions, canonical URLs)
- 🧭 Breadcrumb navigation with structured data (JSON-LD)
- 🗺️ Automatic sitemap.xml generation
- 🤖 robots.txt for search engine crawl control
- 📄 Dynamic routing for individual blog posts
- 📚 Paginated blog listing with crawlable URLs
- 📱 Fully responsive, mobile-first UI
- 🎞️ Subtle UI animations using Framer Motion
- ❌ Proper 404 handling for invalid routes

---

## 🧠 SEO Highlights

- Pre-rendered HTML delivered to search engines
- Metadata generated at build time using Next.js Metadata API
- Canonical URLs to prevent duplicate content
- Sitemap for fast and reliable indexing
- Breadcrumb structured data for improved SERP appearance

---

## 📂 Project Structure

```txt
app/
├─ blog/
│  ├─ page.tsx                # Blog listing (page 1)
│  ├─ page/[page]/page.tsx    # Paginated blog pages
│  └─ [id]/page.tsx           # Individual blog post
├─ sitemap.ts                 # Sitemap generation
├─ robots.ts                  # robots.txt generation
├─ layout.tsx                 # Root layout
├─ page.tsx                   # Home page
components/
├─ BlogCard.tsx
├─ Breadcrumbs.tsx
├─ BreadcrumbSchema.tsx
├─ Pagination.tsx
├─ Navbar.tsx
├─ Footer.tsx
lib/
├─ posts.ts                   # Data fetching logic
````

---

## 🛠️ Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open in browser:

```
http://localhost:3000
```

---

## 🌍 Routes Overview

* `/` → Home page
* `/blog` → Blog listing (page 1)
* `/blog/page/2` → Paginated blog pages
* `/blog/[id]` → Individual blog post
* `/sitemap.xml` → SEO sitemap
* `/robots.txt` → Crawl configuration

---

## 📈 Performance & Optimization

* Minimal JavaScript footprint
* CDN-ready static output
* Optimized Core Web Vitals
* No client-side data fetching for content

---

## 🧪 Content API

This project uses **JSONPlaceholder** as a mock content source:

* [https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts)

---

## 📌 Use Cases

* Content-driven blogs
* SEO-focused marketing sites
* Documentation platforms
* Portfolio projects demonstrating production architecture

## Author

Built and maintained by INDRA K N
