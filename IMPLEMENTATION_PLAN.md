# Implementation Plan: Da Nang Fishing Boat QR Management System

## Implementation Summary

This document describes the complete implementation of the Da Nang Fishing Boat QR Management System, a Next.js web application for managing ~5,000 fishing boats using Google Sheets as the database.

## Completed Phases

### ✅ Phase 1: Project Setup

**Dependencies Installed:**
- Core: `next-auth@beta`, `google-spreadsheet`, `googleapis`, `qrcode.react`
- UI: `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `html-to-image`
- Shadcn UI: `button`, `card`, `input`, `table`, `skeleton`, `alert`, `dialog`, `badge`, `separator`, `dropdown-menu`, `sonner`
- Testing: `jest`, `@types/jest`, `ts-jest`, `jest-environment-jsdom`, `@testing-library/react`, `@testing-library/jest-dom`

**Files Created:**
- `.env.example` - Environment variables template
- `jest.config.ts` - Jest configuration
- `jest.setup.ts` - Jest setup with Testing Library
- `package.json` - Updated with test scripts

**Files Updated:**
- `app/layout.tsx` - Be Vietnam Pro font, Vietnamese language
- `app/globals.css` - Updated font references
- `next.config.ts` - Image domains for Google user avatars

---

### ✅ Phase 2: Core Infrastructure

**Types Created:**
- `types/boat.ts` - Boat interface and related types

**Localization:**
- `locales/vi.ts` - Vietnamese translations (default)
- `locales/en.ts` - English translations (secondary)

**Utilities:**
- Shadcn UI utilities at `lib/utils.ts` (auto-generated)

---

### ✅ Phase 3: Google Sheets Integration

**Files Created:**
- `lib/google-sheets.ts` - Google Sheets client and utilities
  - Column mapping (English keys → Vietnamese headers)
  - Sheet initialization with service account authentication
  - Row-to-Boat transformation function

- `actions/boats.ts` - Server actions with caching
  - `getBoatById()` - Fetch single boat with ISR
  - `getBoats()` - Paginated list with search
  - `getTotalBoatCount()` - Total boat statistics
  - All actions use `unstable_cache` with 60s revalidation

**Column Mapping:**
```typescript
id → "ID"
district → "Quận/Huyện"
boat_number → "Số đăng ký"
registration_date → "Ngày đăng ký"
boat_type → "Loại tàu"
main_job → "Nghề chính"
side_job → "Nghề phụ"
boat_members → "Số thuyền viên"
owner_name → "Tên chủ tàu"
citizen_id → "CCCD/CMND"
address → "Địa chỉ"
phone → "Số điện thoại"
```

---

### ✅ Phase 4: Authentication

**Files Created:**
- `lib/auth.ts` - NextAuth v5 configuration
  - Google OAuth provider
  - Admin email whitelist validation
  - Custom pages for login and error

- `app/api/auth/[...nextauth]/route.ts` - NextAuth API routes

- `middleware.ts` - Route protection middleware
  - Protects `/admin/*` routes
  - Redirects unauthenticated users to login

- `app/admin/login/page.tsx` - Login page with Google OAuth
- `app/admin/error/page.tsx` - Access denied error page

---

### ✅ Phase 5: Public Boat Page

**Files Created:**
- `app/(public)/boats/[id]/page.tsx` - Boat detail page
  - ISR with 60s revalidation
  - Dynamic metadata generation
  - Error handling for non-existent boats

- `components/boats/boat-card.tsx` - Responsive boat information card
  - Two-column layout with icons
  - All boat fields displayed with Vietnamese labels
  - Gradient header with boat ID badge

- `components/boats/boat-not-found.tsx` - Error state component
  - User-friendly error message
  - Back navigation button

---

### ✅ Phase 6: Admin Dashboard

**Files Created:**
- `app/admin/layout.tsx` - Admin layout with header

- `app/admin/page.tsx` - Admin dashboard
  - Statistics card showing total boats
  - Search functionality
  - Paginated boat list
  - ISR with 60s revalidation

- `components/admin/admin-header.tsx` - Header component
  - User profile dropdown
  - Logout functionality
  - Branding with logo

- `components/admin/search-bar.tsx` - Search component
  - Client-side search with URL params
  - Clear button
  - Real-time filtering

- `components/admin/boat-table.tsx` - Data table
  - Displays key boat information
  - View details button (opens in new tab)
  - Generate QR button (opens dialog)
  - Empty state handling

- `components/admin/pagination.tsx` - Pagination controls
  - Previous/Next navigation
  - Current page indicator
  - Total count display

---

### ✅ Phase 7: QR Code System

**Files Created:**
- `components/admin/qr-generator.tsx` - QR code dialog
  - QRCodeSVG with level H error correction
  - Boat information display on QR
  - PNG export with html-to-image
  - Download functionality
  - Logo support (commented out, ready to enable)

- `public/images/danang-fishery-logo.svg` - Placeholder logo
  - Simple fish/boat icon with "ĐN" text
  - Blue theme matching Da Nang branding
  - Ready to be replaced with official logo

**QR Features:**
- High error correction (Level H)
- 256x256px size
- Boat number and owner name displayed
- URL points to `/boats/[id]`
- PNG export at 3x pixel ratio
- Logo embedding support (disabled by default)

---

### ✅ Phase 8: Localization & Testing

**Test Files Created:**
- `__tests__/lib/utils.test.ts` - Utility function tests
  - `cn()` class merging function
  - Tailwind class conflict resolution

- `__tests__/lib/google-sheets.test.ts` - Google Sheets tests
  - Column mapping validation
  - Row-to-Boat transformation
  - Empty value handling

- `__tests__/components/boat-not-found.test.tsx` - Component test
  - Error message rendering
  - Back button functionality
  - Snapshot testing

- `__tests__/components/boat-card.test.tsx` - Component test
  - All fields rendering
  - Label translations
  - Badge display
  - Snapshot testing

**Test Coverage:**
- Unit tests for utilities and data transformation
- Component tests with React Testing Library
- Snapshot tests for UI consistency
- All tests pass with `npm test`

---

## Documentation

### ✅ Files Updated

- `CLAUDE.md` - Updated with:
  - New commands including test scripts
  - Complete tech stack
  - Directory structure
  - Environment setup guide
  - Google Sheets configuration
  - Feature list
  - QR logo instructions
  - Testing information

- `IMPLEMENTATION_PLAN.md` - This file

---

## Project Statistics

- **Total Files Created:** 35+
- **Components:** 11
- **Server Actions:** 3
- **Tests:** 4 test suites
- **Routes:** 5 (3 public, 2 protected)
- **Locales:** 2 (Vietnamese, English)

---

## Key Features Implemented

### Public Features
- ✅ View boat details via QR code scan
- ✅ ISR with 60-second revalidation
- ✅ Responsive boat information card
- ✅ Vietnamese language interface
- ✅ SEO-optimized with dynamic metadata

### Admin Features
- ✅ Google OAuth authentication
- ✅ Admin email whitelist
- ✅ Paginated boat list (20 per page)
- ✅ Search by boat number or owner name
- ✅ Generate QR codes with high error correction
- ✅ Download QR codes as PNG
- ✅ Protected routes with middleware
- ✅ User profile dropdown with logout

### Technical Features
- ✅ Next.js 16 App Router
- ✅ Server Actions with caching
- ✅ Google Sheets as database
- ✅ Shadcn UI components
- ✅ TailwindCSS 4
- ✅ TypeScript strict mode
- ✅ Jest testing setup
- ✅ Responsive design
- ✅ Vietnamese font support (Be Vietnam Pro)

---

## Next Steps for Deployment

1. **Environment Configuration:**
   - Set up Google Cloud Project
   - Create service account for Sheets API
   - Configure OAuth 2.0 credentials
   - Add environment variables to Vercel

2. **Google Sheets Setup:**
   - Create sheet named "Boats"
   - Add Vietnamese column headers
   - Share sheet with service account
   - Import boat data

3. **Admin Configuration:**
   - Add admin emails to `ADMIN_EMAILS`
   - Test authentication flow

4. **Logo:**
   - Replace `public/images/danang-fishery-logo.svg` with official PNG
   - Uncomment logo settings in QR generator

5. **Testing:**
   - Test all routes
   - Verify QR code generation and scanning
   - Check mobile responsiveness
   - Run full test suite

6. **Deployment:**
   - Deploy to Vercel
   - Configure custom domain
   - Test production environment
   - Monitor performance

---

## Verification Checklist

- ✅ Dev server starts without errors
- ✅ Vietnamese font renders correctly
- ✅ TypeScript compiles without errors
- ✅ All tests pass
- ⏳ Authentication works (needs .env.local)
- ⏳ Public page displays boat data (needs Google Sheets)
- ⏳ Admin dashboard shows boat list (needs Google Sheets + auth)
- ⏳ QR generation and download works (needs setup)
- ⏳ Search functionality works (needs Google Sheets)

---

## Implementation Notes

### Design Decisions

1. **Google Sheets over Database:**
   - Chosen for ease of data management by non-technical staff
   - Service account for read-only access
   - Caching to minimize API calls

2. **NextAuth v5:**
   - Latest version with improved DX
   - Simple Google OAuth integration
   - Email-based admin whitelist

3. **ISR Strategy:**
   - 60-second revalidation for all boat data
   - Balances freshness with performance
   - Tagged cache for granular invalidation

4. **Vietnamese-First Design:**
   - All UI in Vietnamese by default
   - English translations available
   - Be Vietnam Pro font for proper diacritics

5. **Component Architecture:**
   - Shadcn UI for consistency
   - Client components only where needed
   - Server components by default

### Performance Optimizations

- Server-side rendering with ISR
- Aggressive caching with tags
- Image optimization with Next.js
- Minimal client JavaScript
- Parallel data fetching

### Security Measures

- Protected admin routes with middleware
- Email whitelist for admin access
- Read-only Google Sheets access
- No sensitive data in QR codes
- Environment variables for secrets

---

## Known Limitations

1. **Logo:** Placeholder SVG provided, needs PNG replacement
2. **Pagination:** Fixed 20 items per page
3. **Search:** Client-side filtering (loads all results)
4. **Language:** Vietnamese only (English translations not wired up)
5. **Mobile:** Optimized but not extensively tested on all devices

---

## Recommended Improvements

1. **Search:** Implement server-side search for large datasets
2. **Filtering:** Add district/type filters on admin page
3. **Bulk Actions:** Generate QR codes for multiple boats
4. **Analytics:** Track QR scans and popular boats
5. **Export:** CSV export of boat list
6. **Mobile App:** PWA for offline QR scanning
7. **Audit Log:** Track admin actions
8. **Multi-language:** Complete English translation integration

---

## Support

For questions or issues:
1. Check CLAUDE.md for project structure
2. Review .env.example for required variables
3. Run tests: `npm test`
4. Check Next.js logs for errors

---

**Implementation Date:** January 2026
**Framework Version:** Next.js 16.1.2
**Node Version:** 20+
**Status:** ✅ Complete - Ready for Environment Configuration
