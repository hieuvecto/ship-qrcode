# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Da Nang Fishing Boat QR Management System - A Next.js web application to manage ~5,000 fishing boats using Google Sheets as the database. Admins generate branded QR codes for each boat; public users scan QRs to view real-time boat details.

## Commands

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Production build
- `npm run start` - Run production server
- `npm run lint` - Run ESLint

## Tech Stack

- **Framework:** Next.js 16+ (App Router)
- **Styling:** TailwindCSS 4 + Shadcn UI (to be added)
- **Database:** Google Sheets (via Google Sheets API)
- **QR Generation:** qrcode.react (to be added)
- **Deployment:** Vercel

## Architecture

Uses Next.js App Router with the `app/` directory structure:
- `app/page.tsx` - Home page
- `app/layout.tsx` - Root layout with font configuration
- Path alias `@/*` maps to project root

### Planned Routes (from PRD)
- `/admin` - Admin dashboard for boat list, search, and QR generation
- `/boats/[id]` - Public boat detail page (accessed via QR scan)

## Key Requirements

- **Language:** Vietnamese (`vi-VN`) as default, English as secondary
- **Font:** Use "Be Vietnam Pro" or "Inter" for Vietnamese character support
- **Data Fetching:** Server Actions with Next.js caching/revalidation (ISR ~60s)
- **QR Codes:** Must support logo embedding, high error correction level (H)

## Google Sheets Data Structure

Sheet name: `Boats` with columns: `id`, `district`, `boat_number`, `registration_date`, `boat_type`, `main_job`, `side_job`, `boat_members`, `owner_name`, `citizen_id`, `address`, `phone`
