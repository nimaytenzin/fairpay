# Deployment Guide - Vercel

This guide will help you deploy your Fair Pay app to Vercel.

## Prerequisites

1. A GitHub account
2. Your code pushed to a GitHub repository
3. A Vercel account (free)

## Quick Deployment (Recommended)

### Option 1: Deploy via Vercel Website (Easiest)

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Go to Vercel**
   - Visit https://vercel.com
   - Sign in with your GitHub account

3. **Import your repository**
   - Click "Add New..." → "Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js settings

4. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete (~2-3 minutes)
   - Your app will be live at `your-app-name.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   # First deployment (will ask questions)
   vercel

   # Production deployment
   vercel --prod
   ```

## Configuration

The app is already configured for Vercel:
- ✅ `vercel.json` is set up
- ✅ Build command: `npm run build`
- ✅ Framework: Next.js
- ✅ All routes are client-side (works perfectly)

## Environment Variables

Currently, no environment variables are needed as the app uses:
- IndexedDB (browser storage)
- Client-side only
- No external APIs

## Post-Deployment

After deployment:
1. **Custom Domain (Optional)**
   - Go to your project settings in Vercel
   - Add your custom domain if desired

2. **Automatic Deployments**
   - Every push to `main` branch will trigger a new deployment
   - Preview deployments are created for pull requests

## Troubleshooting

If you encounter any issues:

1. **Build fails**: Check the build logs in Vercel dashboard
2. **Routes not working**: Ensure all pages use `'use client'` directive
3. **Assets not loading**: Clear cache and rebuild

## Support

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment

