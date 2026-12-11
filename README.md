# Inforisen

A responsive web application for **Inforisen**, an SMM panel services platform built with Next.js, React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **UI Library:** React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **Linting & Formatting:** Biome

## Features

- **Responsive Navigation:** Sticky header with desktop navigation, accent toggle, and an accessible mobile drawer (`Escape` key support).
- **Interactive Service Explorer:** 13 platform tabs (Facebook, Instagram, YouTube, LinkedIn, X, TikTok, Telegram, Spotify, SoundCloud, Threads, Discord, Traffic, and Shopee) with live spotlight switching.
- **Step-by-Step Onboarding & Key Features:** 5-step workflow cards, interactive feature highlights (API Integration, Mass Order, Drip Feed System), and platform metrics counters.
- **Payment Gateways & Methods:** Visual showcase of supported international and local payment methods verified through Pay Station and EPS gateways.
- **Interactive Accordions & Testimonials:** Expandable beneficiary and FAQ accordions, plus an interactive client feedback slider.
- **Regional Coverage & Blog Reader:** Country-specific service timeline (USA, India, Bangladesh, UK) and blog cards with an article preview modal.
- **Authentication & Legal Modals:** Built-in Sign In / Create Account modal and Privacy Policy / Terms & Conditions dialogs.

## Project Structure

```text
inforisen/
├── public/media/          # Optimized WebP images and SVG brand/payment assets
├── src/
│   ├── app/
│   │   ├── globals.css    # Theme tokens, button styles, and utility classes
│   │   ├── layout.tsx     # Root layout, metadata, and Google Fonts setup
│   │   └── page.tsx       # Main landing page composing all sections
│   ├── components/
│   │   ├── sections/      # Page sections (Header, Hero, Services, FAQ, Blogs, Footer, etc.)
│   │   └── ui/            # Reusable UI primitives (Button, Badge, Container, AuthModal, etc.)
│   └── lib/
│       └── asset-manifest.ts  # Typed media asset manifest
├── biome.json             # Biome linter and formatter configuration
├── next.config.ts         # Next.js configuration
└── package.json           # Project dependencies and scripts
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs Biome lint and formatting checks |
| `npm run format` | Formats source files with Biome |
