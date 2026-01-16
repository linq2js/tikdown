# TikTok Downloader (Pro Max)

A premium, fast, and no-watermark TikTok video downloader built with **Next.js 15**, **Tailwind CSS 4**, and **Space Grotesk/DM Sans** typography.

## Features

- **No Watermark**: Downloads the clean version of TikTok videos.
- **Audio Extraction**: Save the original sound as MP3.
- **Premium UI**: Glassmorphism design with "Pro Max" aesthetics.
- **Mobile Ready**: Fully responsive mobile-first layout.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **API**: `@tobyg74/tiktok-api-dl`
- **Fonts**: Space Grotesk (Headings) & DM Sans (Body)

## Getting Started

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run the development server**:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000)

## ⚠️ Important Note on Deployment (Vercel/Netlify)

**If you deploy this to Vercel, you may encounter `500 Internal Server Error` when downloading.**

This is because **TikTok actively blocks requests from data center IP addresses** (like those used by Vercel, AWS Lambda, Netlify).

### Recommended Solutions:

1.  **Run Locally**: The app works perfectly on your local machine (localhost).
2.  **Use a Proxy**: Logic would need to be added to `src/app/api/analyze/route.ts` to route requests through a residential proxy.
3.  **Self-Host**: Hosting on a VPS (DigitalOcean, Linode) with a residential IP often works better than serverless functions.
