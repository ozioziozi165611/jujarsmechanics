# Deploying to Vercel

This guide explains how to deploy the Jujars Mechanics website to Vercel.

## Prerequisites

- A [Vercel account](https://vercel.com/signup)
- [Vercel CLI](https://vercel.com/docs/cli) installed (optional, for command-line deployment)

## Deployment Options

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub:**
   - Create a new repository on GitHub
   - Push this project to the repository

2. **Import to Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com/new)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will automatically detect the configuration from `vercel.json`

3. **Configure Build Settings:**
   - Framework Preset: `Other`
   - Build Command: `vite build`
   - Output Directory: `dist/public`
   - Install Command: `npm install`
   
   Note: These settings are pre-configured in `vercel.json` and will be automatically detected.

4. **Deploy:**
   - Click "Deploy"
   - Wait for the build to complete
   - Your site will be live at `https://your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Deploy to Production:**
   ```bash
   vercel --prod
   ```

## Environment Variables

This static site doesn't require any environment variables for the frontend deployment.

## Custom Domain

To add a custom domain:

1. Go to your project in the Vercel Dashboard
2. Navigate to Settings > Domains
3. Add your custom domain
4. Follow the instructions to configure your DNS

## Notes

- The deployment only includes the frontend static files
- The booking form currently uses client-side logic only
- To add backend functionality, you'll need to set up Vercel Serverless Functions or use a separate backend service

## Troubleshooting

If the build fails:
- Check that all dependencies are listed in `package.json`
- Verify that the build command completes successfully locally
- Check the build logs in the Vercel dashboard for specific errors
