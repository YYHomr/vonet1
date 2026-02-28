# VONet - Premium Blog & News Platform

VONet is a modern, high-performance news and blog platform built with **Node.js**, **Vanilla HTML/CSS/JS** and designed for seamless deployment on **Vercel**.

## Features
- **Premium Design**: Stunning Glassmorphism UI with smooth animations and responsive layouts.
- **Admin Dashboard**: Full CRUD management of news articles (Name, Photo URL, Description, and Links).
- **Dynamic Feed**: Real-time fetching and displaying of news items.
- **Vercel Ready**: Pre-configured `vercel.json` for instant deployment.

## Getting Started

### Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm start
   ```
3. Visit `http://localhost:3000` for the news feed and `http://localhost:3000/admin.html` to manage your news.

### Deployment on Vercel
VONet is optimized for Vercel. To deploy:
1. Push this codebase to a GitHub/GitLab repository.
2. Connect your repository to Vercel at [vercel.com](https://vercel.com).
3. Vercel will automatically detect the settings from `vercel.json` and deploy your site.

> [!IMPORTANT]
> **Database Notice**: For Vercel deployment, the current `api/news.js` uses a local JSON file (`news.json`) which is **read-only** in production environments. To persist changes in production, we recommend connecting to **Vercel KV (Redis)** or **Vercel Postgres**.
>
> To switch to a database, modify `api/news.js` to use your preferred database client instead of the `fs` module.

## Tech Stack
- **Backend**: Node.js (via Vercel Serverless Functions)
- **Frontend**: Vanilla HTML5, CSS3 (Modern Glassmorphism), JavaScript (ES6+)
- **Storage**: JSON (Local) / Ready for Redis/Postgres (Production)
