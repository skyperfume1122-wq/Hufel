# HÜFEL — Luxury Hardware & Architecture

![Hüfel Logo](/public/images/brand/logo-original.jpg)

**Hüfel** is a world-class luxury hardware brand website built with Next.js, featuring premium design, 3D product visualization, enterprise CMS, and multi-language support.

## 📋 Features

- 🎬 **Cinematic Hero** — Full-screen video with slow-motion, parallax, and luxury text animations
- 🏗️ **150+ Products** — Complete catalog with specifications, 3D models, CAD/BIM downloads
- 🎨 **Luxury Design System** — Inspired by Apple, Porsche, Bang & Olufsen, Häfele
- 🗺️ **Interactive Map** — Iran representative network with markers and details
- 📱 **Fully Responsive** — Mobile-first, tablet-optimized, desktop-perfected
- 🌙 **Dark/Light Mode** — Automatic theme switching
- 🌐 **Multi-language** — فارسی (FA), English (EN), العربية (AR), 中文 (ZH)
- ⚡ **Performance** — 95+ Lighthouse score, 60fps animations
- 🔐 **Enterprise CMS** — Full admin panel with dashboard, CRUD, SEO management
- 📦 **PWA Ready** — Offline mode, service worker, installable

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/your-username/hufel.git
cd hufel

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your database credentials

# 4. Run database migrations
npx prisma migrate dev

# 5. Start development server
npm run dev

# 6. Open http://localhost:3000
```

## 🏗️ Build for Production

```bash
# Build the project
npm run build

# Start production server
npm start
```

## 🌐 Deploy on HostAsia (هسا)

### Step 1: Prepare Your Project

```bash
# 1. Build the project
npm run build

# 2. The build output will be in the `.next` folder
```

### Step 2: Upload via HostAsia Control Panel

1. **Login** to your HostAsia account (https://panel.hostasia.net)
2. Go to **Websites** → **Add Website**
3. Choose **Node.js Hosting** plan
4. Select your domain (e.g., `hufel.com`)

### Step 3: Upload Files

**Using FTP/SFTP:**
```
Host: ftp.yourdomain.com
Port: 21 (FTP) or 22 (SFTP)
Username: Your HostAsia username
Password: Your HostAsia password
```

Upload the entire project folder to the server root (usually `/public_html` or `/`).

### Step 4: Configure Node.js

In HostAsia control panel:
1. Go to **Node.js** → **Settings**
2. Set **Node Version**: 18.x or 20.x
3. Set **Application Entry**: `node_modules/next/dist/bin/next start`
4. Set **Environment**:
   ```
   NODE_ENV=production
   PORT=3000
   ```
5. Click **Save** and **Restart**

### Step 5: Configure Domain

1. In **Websites** → **Settings**
2. Set **Document Root** to `/public`
3. Add redirect rule:
   - Type: **Reverse Proxy**
   - Source: `/`
   - Destination: `http://localhost:3000`

### Step 6: Set Up Environment Variables

In HostAsia **Node.js** → **Environment Variables**:
```
DATABASE_URL=postgresql://user:password@localhost:5432/hufel
JWT_SECRET=your-secret-key-change-this
NEXT_PUBLIC_SITE_URL=https://hufel.com
```

### Step 7: Restart & Verify

1. Restart the Node.js application
2. Visit your domain — the website should be live!

### Alternative: Using .htaccess (Apache)

If HostAsia uses Apache, create `.htaccess` in root:
```
RewriteEngine On
RewriteRule ^$ http://127.0.0.1:3000/ [P,L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ http://127.0.0.1:3000/$1 [P,L]
```

## 🔧 Environment Variables

Create `.env.local`:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/hufel"

# Auth
JWT_SECRET="your-secret-key-here"
ADMIN_EMAIL="admin@hufel.com"
ADMIN_PASSWORD="change-this-password"

# Site
NEXT_PUBLIC_SITE_URL="https://hufel.com"
```

## 📁 Project Structure

```
hufel/
├── prisma/              # Database schema
├── public/
│   ├── images/          # Images & logos
│   ├── videos/          # Video assets
│   ├── downloads/       # PDFs, CADs, BIMs
│   └── models/          # 3D models
├── src/
│   ├── app/
│   │   ├── (site)/      # Main website pages
│   │   ├── (admin)/     # Admin panel
│   │   └── api/         # API routes
│   ├── components/
│   │   ├── ui/          # Reusable UI
│   │   ├── layout/      # Header, Footer
│   │   └── sections/    # Page sections
│   ├── data/            # Demo data
│   ├── lib/             # Utilities
│   ├── types/           # TypeScript types
│   └── hooks/           # Custom hooks
└── package.json
```

## 🧪 Admin Panel

Access the admin panel at `/admin`:
- **Email:** admin@hufel.com
- **Password:** admin

## 📄 License

© 2024 Hüfel. All rights reserved.
