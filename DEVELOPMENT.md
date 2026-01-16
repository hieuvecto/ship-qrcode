# Local Development Guide

This guide explains how to test the Da Nang Fishing Boat QR Management System locally without setting up Google Cloud services.

## Quick Start (5 minutes)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up Mock Environment

```bash
# Copy the development configuration
cp .env.local.development .env.local
```

This creates a `.env.local` file with:
```env
USE_MOCK_DATA=true  # Use 50+ mock boats instead of Google Sheets
SKIP_AUTH=true      # Bypass authentication
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 3: Start the Development Server

```bash
npm run dev
```

### Step 4: Test the Application

Open your browser and visit:

#### 🏠 Home Page
http://localhost:3000

**New!** The home page now includes a **demo QR code** you can scan with your phone:
- Working QR code for boat #1 (Tàu ĐN-12345)
- Step-by-step scanning instructions
- Direct link button as alternative
- No admin access needed to test!

#### 👤 Admin Dashboard (No login required!)
http://localhost:3000/admin

Features you can test:
- View list of 50+ mock boats
- Search boats by number or owner name
- Pagination (20 boats per page)
- Generate QR codes for any boat
- Download QR codes as PNG

#### 🚢 Boat Detail Page
http://localhost:3000/boats/1

Try different IDs: `/boats/2`, `/boats/3`, etc. (up to 50)

---

## Mock Data Details

### What's Included

The mock data (`lib/mock-data.ts`) includes:
- **50+ sample boats** with realistic Vietnamese data
- Multiple districts: Sơn Trà, Ngũ Hành Sơn, Liên Chiểu, Hải Châu
- Various boat types: Vỏ gỗ, Vỏ thép, Vỏ composite
- Different fishing jobs: Cá ngừ, Tôm hùm, Mực, Ghẹ, etc.
- Complete owner information with addresses and phone numbers

### Sample Boats

| ID | Boat Number | Owner Name | District |
|----|-------------|------------|----------|
| 1  | ĐN-12345    | Nguyễn Văn An | Sơn Trà |
| 2  | ĐN-23456    | Trần Thị Bình | Ngũ Hành Sơn |
| 3  | ĐN-34567    | Lê Văn Cường | Sơn Trà |
| ... | ... | ... | ... |
| 50 | ĐN-20000 | Huỳnh Thị Cẩm | Hải Châu |

---

## Development Mode Features

### Visual Indicators

When mock mode is enabled:
- Admin header shows a **"DEV MODE"** yellow badge
- User dropdown shows "Admin (Dev Mode)"
- No authentication required

### What Works

✅ View all boat details
✅ Search and pagination
✅ Generate QR codes
✅ Download QR codes as PNG
✅ Responsive design
✅ Vietnamese interface

### What Doesn't Work

❌ Real Google Sheets integration
❌ Real Google OAuth login
❌ Email-based admin whitelist

---

## Switching to Production Mode

When you're ready to test with real Google Cloud services:

### Step 1: Update Environment Variables

Edit `.env.local`:
```env
USE_MOCK_DATA=false
SKIP_AUTH=false

# Add your Google Cloud credentials
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-sheet-id

# Add your NextAuth credentials
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret

# Add admin emails
ADMIN_EMAILS=your-email@example.com
```

### Step 2: Restart Server

```bash
npm run dev
```

Now the application will:
- Connect to real Google Sheets
- Require Google OAuth login
- Check admin email whitelist

---

## Testing QR Codes

### Generate QR Code

1. Go to http://localhost:3000/admin
2. Click "Tạo QR" button on any boat
3. QR code appears with boat info

### Download QR Code

1. Click "Tải xuống" button in the QR dialog
2. PNG file downloads: `qr-{boat-number}-{id}.png`
3. QR includes boat number and owner name

### Scan QR Code

1. Use your phone's camera or QR scanner app
2. The QR code points to: `http://localhost:3000/boats/{id}`
3. For testing, you may need:
   - Expose localhost via ngrok or similar
   - Or manually visit the URL on your phone

---

## Troubleshooting

### Port Already in Use

If port 3000 is busy:
```bash
npm run dev -- -p 3001
```

Then update `NEXT_PUBLIC_APP_URL=http://localhost:3001`

### Mock Data Not Loading

Check that `.env.local` has:
```env
USE_MOCK_DATA=true
```

Restart the dev server after changing environment variables.

### Admin Access Denied

Make sure `.env.local` has:
```env
SKIP_AUTH=true
```

### QR Codes Not Working

Ensure `NEXT_PUBLIC_APP_URL` is set:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Adding More Mock Data

To add more boats, edit `lib/mock-data.ts`:

```typescript
mockBoats.push({
  id: "51",
  district: "Sơn Trà",
  boat_number: "ĐN-51000",
  registration_date: "20/01/2025",
  boat_type: "Tàu cá vỏ thép",
  main_job: "Đánh bắt cá ngừ",
  side_job: "Đánh bắt mực",
  boat_members: "8",
  owner_name: "Nguyễn Văn Test",
  citizen_id: "201234599",
  address: "123 Test Street, Đà Nẵng",
  phone: "0905123456",
});
```

---

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

---

## Building for Production

```bash
# Create production build
npm run build

# Test production build locally
npm start
```

Note: Production mode requires real Google Cloud credentials.

---

## Need Help?

- Check [README.md](./README.md) for full documentation
- Check [CLAUDE.md](./CLAUDE.md) for project structure
- Check [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) for technical details
