# PRD: Da Nang Fishing Boat QR Management System

## 1. Project Overview

A web application to manage ~5,000 fishing boats in Da Nang using
Google Sheets as the database. Admins generate branded QR codes for
each boat. Public users scan QRs to view real-time boat details.
**Primary Constraint:** The entire User Interface (UI) and User
Experience (UX) must support **Vietnamese** as the default language, English as secondary.

## 2. Tech Stack & Tools

- **Framework:** Next.js 16+ (App Router).
- **Deployment:** Vercel.
- **Styling:** TailwindCSS + Shadcn UI.
- **Font:** `next/font` (Use **"Be Vietnam Pro"** or "Inter" for full
  Vietnamese character support).
- **Database:** Google Sheets (via Google Sheets API).
- **QR Generation:** `qrcode.react` (Must support logo embedding and
  styling, high correction level).
- **Data Fetching:** NextJs Server Actions, Native `fetch` with Next.js caching/revalidation
  or `google-spreadsheet`.

## 3. User Roles

- **Admin:** Manages data in Google Sheets, accesses the Web App to
  generate/print QR codes.
- **Public User:** Scans QR codes on physical boats to view
  information.

## 4. Localization Requirements (New)

- **Default Language:** Vietnamese (`vi-VN`).
- **Secondary Language:** English (`en-US`).
- **Content:** All static text, buttons, labels, and messages must be
  in Vietnamese by default.
- **Date & Number Formats:** Follow Vietnamese conventions.
- **Language Toggle:** Optional language switcher for English, but
  Vietnamese remains primary.

## 5. Data Structure (Google Sheet)

- **Sheet Name:** `Boats`
- **Columns** (Keys can be English for code clarity, but content is
  Vietnamese):
  - `id` (Auto-increment integer - **Critical** for permalinks)
  - `district` (Quận/Huyện)
  - `boat_number` (Boat Registration Number - e.g., "DNA-12345")
  - `registration_date` (Date of Registration)
  - `boat_type` (Type of Boat)
  - `main_job` (Main Job/Purpose)
  - `side_job` (Side Job/Purpose)
  - `boat_members` (Number of Crew)
  - `owner_name` (Owner's Name)
  - `citizen_id` (Owner's Citizen ID)
  - `address` (Owner's Address)
  - `phone` (Owner's Phone Number)
  - Additional info, use header names in Vietnamese as needed.
- Plan to create a mapping function to convert between English keys in code and Vietnamese headers in Sheets, as well as its exact cell position for headers.

## 6. Functional Requirements

### 6.1. Database Connection

- App must authenticate with Google Sheets API using Service Account
  credentials.
- **Sync:** Changes in Google Sheets must reflect in the app upon
  revalidation (Time-based or On-demand).

### 6.2. Admin Dashboard

- **Language:** Vietnamese Interface as default.
- **Access URL:** `/admin`
- **Authentication:** Use NextAuth for admin login by Google OAuth.
- **Boat List:** Display a paginated list of boats.
- **Search:** Filter by `boat_number` or `owner_name`.
- **QR Generator:**
  _ Action: Select a boat -> Generate QR.
  _ **QR Content:** URL to `https://[app-domain]/boats/[id]`.
  _ **Design:** Central logo (Da Nang Fishery icon), high contrast,
  professional look, high error correction level (H).
  _ **Export:** Download as PNG for printing.

### 6.3. Public Boat Detail Page (`/boats/[id]`)

- **URL Structure:** Use `/boats/[id]`.
- **Data Retrieval:** Queries Google Sheets by `id`.
- **Display:** Renders boat details in a mobile-responsive Shadcn card.
- **Error State:** Display "Không tìm thấy thông tin tàu" (Boat not found) if ID is invalid.

## 7. Key Logic Flows

**Flow 1: QR Code Persistence**

1.  Admin adds row: `id: 3`, `boat_number: "DNA-12345"`, `owner_name: "Mr. A"`, ... on Google Sheets.
2.  App generates QR: `myapp.com/boats/3`.
3.  Admin updates Sheet: Changes `owner_name` from "Mr. A" to "Mr. B".
4.  User scans the _original_ QR.
5.  App fetches `boat-A` -> Displays new owner "Mr. B".

## 8. Non-Functional Requirements

- **Performance:** Use Next.js ISR (Incremental Static Regeneration)
  with a generic revalidation time (e.g., 60 seconds) to minimize API quotas while keeping data fresh.
- **Accessibility:** High contrast text for outdoor readability
  (sunlight).
