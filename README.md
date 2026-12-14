# SafeSquare

Next.js 14 + Tailwind + MongoDB. Public site + mobile-friendly admin at `/admin`.

## Environment variables (set in Vercel / your host, see .env.example)
- MONGODB_URI   MongoDB Atlas connection string (Atlas > Network Access: allow 0.0.0.0/0 for Vercel)
- AUTH_SECRET   long random string (32+ chars)
- ADMIN_EMAIL / ADMIN_PASSWORD   your admin login
- CLOUDINARY_CLOUD_NAME / API_KEY / API_SECRET   photo uploads (optional; image URLs can be pasted instead)
- NEXT_PUBLIC_* phone, WhatsApp, Instagram, YouTube, site URL

## First run
1. Deploy with the variables above, open /admin, log in.
2. Dashboard > "Import sample data" (optional), then edit or delete samples.

Without MONGODB_URI the public site shows built-in sample data.
