# Setup dan Build Instructions

## ✅ Status Proyek

Proyek Next.js telah berhasil dibuat dengan struktur lengkap:

```
myid-workspace/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout dengan metadata SEO
│   ├── page.tsx           # Home page
│   ├── lab/page.tsx       # Lab page
│   ├── api/page.tsx       # API docs page
│   │   └── upload/route.ts # Upload API endpoint
│   ├── status/page.tsx    # Status page
│   ├── notes/page.tsx     # Notes page
│   ├── resume/page.tsx    # Resume page
│   ├── sitemap.ts         # Dynamic sitemap
│   └── robots.ts          # Robots.txt
├── components/            # UI Components
│   ├── Button.tsx
│   ├── Chip.tsx
│   ├── Card.tsx
│   ├── Panel.tsx
│   ├── Kicker.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/
│   ├── utils.ts          # Utility functions (cn)
│   ├── types.ts          # TypeScript types
│   └── hooks.ts          # React hooks (usePresignedUpload)
├── styles/
│   └── globals.css       # Global styles + Tailwind
├── public/
│   └── og-image.png.txt  # OG image placeholder
└── .vscode/
    ├── settings.json     # VS Code config
    ├── mcp.json          # MCP server config
    └── extensions.json   # Recommended extensions
```

## 🚀 Langkah Instalasi

### 1. Install Node.js

Jika belum terinstal, download dan install Node.js dari:
https://nodejs.org/ (gunakan versi LTS)

### 2. Install Dependencies

```powershell
cd "c:\Users\Administrator\Documents\Proyek Pribadi\myid-workspace"
npm install
```

### 3. Setup Environment Variables

```powershell
# Sudah ada .env.example, tinggal copy dan edit
Copy-Item .env.example .env.local

# Edit .env.local dengan editor:
notepad .env.local
```

Update dengan nilai yang sesuai:
```env
NEXT_PUBLIC_BASE_URL=https://your-domain.com
STORAGE_BUCKET=your-bucket-name
STORAGE_ENDPOINT=https://your-storage-endpoint.com
```

### 4. Run Development Server

```powershell
npm run dev
```

Buka browser: http://localhost:3000

### 5. Build untuk Production

```powershell
npm run build
npm start
```

## 🛠️ Commands

```powershell
# Development
npm run dev              # Start dev server (port 3000)

# Build
npm run build            # Create production build
npm start                # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run typecheck        # Check TypeScript types
npm run format           # Format code dengan Prettier
npm run format:check     # Check formatting

# Install individual packages if needed
npm install next@latest react@latest react-dom@latest
npm install -D typescript @types/react @types/node
npm install -D tailwindcss postcss autoprefixer
npm install -D eslint eslint-config-next
npm install class-variance-authority clsx tailwind-merge
```

## 🔧 Troubleshooting

### Error: npm not found
- Install Node.js dari https://nodejs.org/
- Restart PowerShell/Terminal setelah instalasi

### Error: TypeScript errors
- Jalankan: `npm install`
- Error akan hilang setelah dependencies terinstall

### Port 3000 already in use
```powershell
# Gunakan port lain
npm run dev -- -p 3001
```

## 📦 Deployment

### Deploy ke Vercel (Recommended)

1. Push code ke GitHub:
```powershell
git init
git add .
git commit -m "feat: bootstrap Next.js app + UI components + pages"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

2. Import di Vercel:
   - Buka https://vercel.com
   - Import repository
   - Set environment variables
   - Deploy!

### Deploy dengan Caddy (Custom Server)

1. Build aplikasi:
```powershell
npm run build
```

2. Install Caddy (Windows):
```powershell
# Download dari https://caddyserver.com/download
# Extract ke folder (contoh: C:\caddy)
```

3. Buat Caddyfile:
```caddyfile
your-domain.com {
    reverse_proxy localhost:3000
    encode gzip
    
    # Optional: Add security headers
    header {
        X-Content-Type-Options nosniff
        X-Frame-Options DENY
        Referrer-Policy no-referrer-when-downgrade
    }
}
```

4. Start services:
```powershell
# Terminal 1: Next.js
npm start

# Terminal 2: Caddy
cd C:\caddy
.\caddy.exe run --config Caddyfile
```

## 🎨 Customization

### Update Domain
Edit semua instance `your-domain.com` di:
- `.env.local`
- `app/layout.tsx` (metadata)
- `README.md`

### Update Branding
- Ubah "Your Domain" di `components/Navbar.tsx`
- Ubah metadata di `app/layout.tsx`
- Ganti `public/og-image.png.txt` dengan gambar OG real (1200x630px)

### Update Content
- Home: `app/page.tsx`
- Lab projects: `app/lab/page.tsx`
- Notes: `app/notes/page.tsx`
- Resume: `app/resume/page.tsx`

## 📝 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Setup environment variables
3. ✅ Run development server: `npm run dev`
4. 🎨 Customize content dan branding
5. 📷 Add OG image (1200x630px PNG)
6. 🔗 Connect storage service (R2/B2)
7. 🚀 Deploy to Vercel or custom server
8. 📊 Add analytics (optional)

## 🔐 Storage Integration

Untuk mengintegrasikan dengan R2/B2, edit `app/api/upload/route.ts`:

```typescript
// Contoh untuk Cloudflare R2:
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3Client = new S3Client({
  region: 'auto',
  endpoint: process.env.STORAGE_ENDPOINT,
  credentials: {
    accessKeyId: process.env.STORAGE_ACCESS_KEY_ID!,
    secretAccessKey: process.env.STORAGE_SECRET_ACCESS_KEY!,
  },
});

// Generate presigned URL
const command = new PutObjectCommand({
  Bucket: process.env.STORAGE_BUCKET,
  Key: filename,
  ContentType: contentType,
});

const uploadUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 });
```

## 📞 Support

Jika ada masalah:
1. Check error di browser console
2. Check terminal untuk server errors
3. Verify dependencies terinstall: `npm list`
4. Clear cache: `rm -rf .next && npm run build`

Good luck! 🚀
