# My Workspace

A modern, full-stack web application built with Next.js, TypeScript, and Tailwind CSS. Features a component-based architecture with accessibility support and dark theme.

## 🚀 Features

- **Modern Stack**: Next.js 14 App Router, TypeScript, Tailwind CSS
- **Component Library**: Reusable UI components (Button, Chip, Card, Panel, Hero, etc.)
- **Dark Theme**: Default dark mode with CSS custom properties
- **Accessibility**: WAI-ARIA compliant components
- **SEO Optimized**: Metadata, OpenGraph, sitemap, and robots.txt
- **Type Safe**: Strict TypeScript configuration
- **Code Quality**: ESLint, Prettier, and automated formatting

## 📁 Project Structure

```
myid-workspace/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── lab/               # Lab page
│   ├── api/               # API documentation page
│   │   └── upload/        # Upload API route
│   ├── status/            # Status page
│   ├── notes/             # Notes page
│   ├── resume/            # Resume page
│   ├── sitemap.ts         # Sitemap generator
│   └── robots.ts          # Robots.txt generator
├── components/            # Reusable UI components
│   ├── Button.tsx
│   ├── Chip.tsx
│   ├── Card.tsx
│   ├── Panel.tsx
│   ├── Kicker.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/                   # Utilities and hooks
│   ├── utils.ts          # Utility functions
│   ├── types.ts          # TypeScript types
│   └── hooks.ts          # React hooks
├── styles/               # Global styles
│   └── globals.css
├── public/               # Static assets
└── .vscode/              # VS Code configuration
    ├── settings.json
    ├── mcp.json
    └── extensions.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm/yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Update .env.local with your values:
# NEXT_PUBLIC_BASE_URL=https://your-domain.com
# STORAGE_BUCKET=your-bucket-name
# STORAGE_ENDPOINT=https://your-storage-endpoint.com
```

### Development

```bash
# Start development server
npm run dev

# Open http://localhost:3000
```

### Build

```bash
# Create production build
npm run build

# Start production server
npm start
```

### Code Quality

```bash
# Run linting
npm run lint

# Check types
npm run typecheck

# Format code
npm run format

# Check formatting
npm run format:check
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Custom Server with Caddy

1. Build the application:
   ```bash
   npm run build
   ```

2. Install and configure Caddy:
   ```caddyfile
   your-domain.com {
       reverse_proxy localhost:3000
       encode gzip
   }
   ```

3. Start the Next.js server:
   ```bash
   npm start
   ```

4. Start Caddy:
   ```bash
   caddy run --config Caddyfile
   ```

Caddy will automatically handle HTTPS with Let's Encrypt certificates.

## 🔧 Configuration

### Environment Variables

- `NEXT_PUBLIC_BASE_URL`: Public base URL for the application
- `STORAGE_BUCKET`: Cloud storage bucket name (R2/B2)
- `STORAGE_ENDPOINT`: Storage endpoint URL
- `STORAGE_ACCESS_KEY_ID`: Storage access key
- `STORAGE_SECRET_ACCESS_KEY`: Storage secret key

### VS Code

The project includes VS Code configuration for:
- Format on save with Prettier
- ESLint auto-fix
- Tailwind CSS IntelliSense
- MCP server for filesystem operations

## 📝 Pages

- **/** - Home page with hero, quick links, and featured content
- **/lab** - Projects and experiments showcase
- **/api** - API documentation and usage examples
- **/status** - System health and service status
- **/notes** - Technical notes and documentation
- **/resume** - Professional experience and skills

## 🧩 Components

All components are built with accessibility in mind and support:
- Keyboard navigation
- Screen reader support (ARIA labels)
- Focus management
- Responsive design

## 📦 Storage Integration

The project includes a placeholder implementation for presigned uploads:

```typescript
import { usePresignedUpload } from '@/lib/hooks';

const { uploadFile, isLoading, error } = usePresignedUpload();
const fileUrl = await uploadFile(file);
```

Connect to your R2/B2 storage by implementing the presigned URL logic in `/app/api/upload/route.ts`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

MIT

## 🔗 Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [Caddy Server](https://caddyserver.com)
