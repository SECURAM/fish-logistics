# Deployment Guide (Vercel)

This project is set up perfectly for instant deployment on Vercel.

## Option 1: Vercel CLI

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` from the project root (`logistics-website`).
3. Follow the prompts to build and deploy.

## Option 2: GitHub + Vercel Dashboard

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and log in.
3. Click "Add New... -> Project".
4. Import the GitHub repository.
5. Vercel will automatically detect Vite. Leave the default build settings as:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. Click **Deploy**.

Within minutes, your site will be live on a global CDN.
