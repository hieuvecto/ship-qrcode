# Local Development Guide

This guide explains how to test the QR Code Tàu Cá Đà Nẵng system locally without setting up Google Cloud services.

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
USE_MOCK_DATA=true  # Use 20 mock boats instead of Google Sheets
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
- Working QR code for boat #1 (Tàu ĐNa-90006-TS)
- Step-by-step scanning instructions
- Direct link button as alternative
- No admin access needed to test!

#### 👤 Admin Dashboard (No login required!)
http://localhost:3000/admin

Features you can test:
- View list of 20 mock boats
- Search boats by number or owner name
- Pagination (20 boats per page)
- Generate QR codes for any boat
- Download QR codes as PNG

#### 🚢 Boat Detail Page
http://localhost:3000/boats/1

Try different IDs: `/boats/2`, `/boats/3`, etc. (up to 20)

---

## Mock Data Details

### What's Included

The mock data (`lib/mock-data.ts`) includes:
- **20 sample boats** with realistic Vietnamese data matching the actual PDF schema
- Multiple districts: Sơn Trà, Thanh Khê, Ngũ Hành Sơn, Liên Chiểu, Hải Châu
- Boat groups: "Câu Rê", "Rê 7", "Công suất từ 400cv - nhỏ hơn 1000cv", etc.
- Different fishing jobs: Cá ngừ, Tôm hùm, Mực, Ghẹ, Cá cơm, etc.
- Complete owner information with addresses and phone numbers
- Inspection details with registration numbers and expiry dates
- Technical specifications: boat length (9.80-22.00m) and total power (250-1200 CV)

### Sample Boats

| ID | Boat Number | Owner Name | District | Boat Group | Length | Power |
|----|-------------|------------|----------|------------|--------|-------|
| 1  | ĐNa-90006-TS | Trần Văn Dàng | Sơn Trà | Câu Rê | 16.90m | 700 CV |
| 2  | ĐNa-90009-TS | Trần Tiến Thanh | Thanh Khê | Rê 7 | 18.60m | 294 CV |
| 3  | ĐNa-90011-TS | Phạm Văn Tài | Thanh Khê | Công suất từ 400cv - nhỏ hơn 1000cv | 18.20m | 865 CV |
| ... | ... | ... | ... | ... | ... | ... |
| 20 | ĐN-20000 | Huỳnh Thị Cẩm | Ngũ Hành Sơn | Câu | 12.10m | 390 CV |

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
  id: "21",
  serial_number: "21",
  district: "Sơn Trà",
  boat_number: "ĐN-51000",
  registration_date: "20/01/2025",
  boat_group: "Câu Rê",
  main_job: "Đánh bắt cá ngừ",
  side_job: "Đánh bắt mực",
  boat_members: "8",
  owner_name: "Nguyễn Văn Test",
  citizen_id: "201234599",
  phone: "0905123456",
  address: "123 Test Street, Đà Nẵng",
  inspection_number: "051000/ĐN",
  inspection_expiry_date: "20/01/2026",
  boat_length: "17.50",
  total_power: "720",
});
```

**Note:** The schema now includes:
- `serial_number` - Serial number from sheet
- `boat_group` - Boat classification (renamed from `boat_type`)
- `inspection_number` - Inspection registration number
- `inspection_expiry_date` - Inspection expiry date
- `boat_length` - Maximum length in meters
- `total_power` - Total engine power in CV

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
