<div align="center">
  <h1 align="center">Next.js Job Board Application</h1>

  <p align="center">
    A modern, high-performance job board platform built for software engineering students and employers. 
    <br />
    <a href="https://github.com/minsadimethsani/job-board-next-js-webapp"><strong>Explore the repository »</strong></a>
    <br />
    <br />
    <a href="https://github.com/minsadimethsani/job-board-next-js-webapp/issues">Report Bug</a>
    ·
    <a href="https://github.com/minsadimethsani/job-board-next-js-webapp/issues">Request Feature</a>
  </p>
</div>

<!-- BADGES -->
<div align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
</div>

<br />

## 🌟 About The Project

This project is a fully responsive, full-stack simulated **Job Board Web Application** developed with the latest Next.js 16 App Router. It is designed to seamlessly connect software engineering students with internship and junior role opportunities. 

The application goes far beyond simple static pages by implementing a robust frontend-to-backend REST API architecture, dynamic URL routing, advanced custom error handling, and highly interactive user interfaces.

### ✨ Key Features

* **Dynamic Job Discovery**: A powerful search and filtering engine on the `/jobs` page. Users can instantly filter by keyword, location, workplace type, and job type.
* **SEO-Friendly Semantic Routing**: Job URLs are dynamically generated using readable slugs (e.g., `/jobs/software-engineering-intern-vercel`) ensuring no duplicates.
* **"Apply Now" Workflow**: A production-ready, interactive modal for job applications. It features real-time client-side validation, server-side endpoint validation, and elegant loading/success states.
* **Premium UI/UX**: Designed with a cohesive blue aesthetic, utilizing frosted glass effects (`backdrop-blur`), smooth transitions, and intuitive micro-interactions.
* **Next-Gen Loading States**: Utilizes Next.js 16 `<Suspense>` boundaries, dynamic imports, and `loading.tsx` files to display beautiful, highly-customized skeleton screens instead of jarring loading spinners.
* **Custom Error Handling**: Scoped `not-found.tsx` screens. If a user visits a deleted job posting, they see a specialized "Opportunity Closed" screen with a call-to-action, rather than a generic 404 page.

---

## 🛠️ Built With

* **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
* **Library:** [React](https://reactjs.org/)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
* **Language:** [TypeScript](https://www.typescriptlang.org/)

---

## 🏗️ Architecture & Best Practices

This application heavily enforces modern Next.js development best practices:

1. **Client & Server Component Separation**: 
   - Static layout components and dynamic job detail pages (`app/jobs/[id]/page.tsx`) are rendered as **Server Components** for maximum performance and SEO indexing.
   - Interactive elements (like the Apply Modal and Filtering Sidebar) are localized as strict `"use client"` components.
2. **REST API Integration**: 
   - Instead of fetching directly from data files, client requests are routed through dedicated Next.js Route Handlers (`app/api/jobs/route.ts`).
3. **Lazy Loading**: 
   - Heavy components, like the homepage featured jobs list, are dynamically imported (`next/dynamic`) to significantly reduce initial bundle size and improve the First Contentful Paint (FCP).

---

## 🔌 API Reference

The application simulates a backend database environment using the following endpoints:

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/jobs` | `GET` | Returns a paginated array of jobs. Accepts query params: `search`, `location`, `type`, `workplace`, `page`, `limit`. |
| `/api/jobs/filters` | `GET` | Dynamically aggregates and returns available filter options based on the dataset. |
| `/api/jobs/[id]` | `GET` | Returns specific job details by its slug ID. |
| `/api/jobs/[id]/apply`| `POST` | Processes a job application. Validates `name`, `email`, and `coverLetter`. |

---

## 📂 Project Structure

```text
├── app/
│   ├── api/                 # Next.js Route Handlers (Backend REST API)
│   ├── jobs/                # Job browsing and dynamic single job pages
│   ├── layout.tsx           # Global HTML layout and Font configuration
│   ├── page.tsx             # Homepage
│   └── not-found.tsx        # Global 404 Page
├── components/
│   ├── ApplyButton.tsx      # Interactive application modal logic
│   ├── Header.tsx / Footer  # Global navigation components
│   ├── JobCard.tsx          # Reusable job UI component
│   └── *Skeleton.tsx        # Custom loading state fallbacks
├── data/
│   └── jobs.ts              # Mock database source & automatic slug generator
├── lib/
│   └── jobs.ts              # Data Access Layer (Database controller functions)
└── public/                  # Static assets
```

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Node.js (v18.17 or higher recommended)
* npm
  ```sh
  npm install npm@latest -g
  ```

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/minsadimethsani/job-board-next-js-webapp.git
   ```
2. Navigate into the project directory
   ```sh
   cd job-board-next-js-webapp
   ```
3. Install NPM packages
   ```sh
   npm install
   ```
4. Start the development server
   ```sh
   npm run dev
   ```
5. Open your browser and visit `http://localhost:3000`

---

## 🔮 Future Roadmap

- [ ] **Database Integration**: Swap out the simulated `lib/jobs.ts` with Prisma ORM and a PostgreSQL database.
- [ ] **Authentication**: Implement NextAuth.js (or Clerk) for Employer and Student secure login flows.
- [ ] **Employer Dashboard**: Build out a protected route for employers to POST, UPDATE, and DELETE job listings.
- [ ] **Resume Uploads**: Integrate AWS S3 or UploadThing to handle actual PDF resume storage during the application process.

---

<div align="center">
  <p>Built with ❤️ for the Developer Community</p>
</div>
