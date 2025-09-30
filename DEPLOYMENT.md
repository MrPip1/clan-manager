# 🚀 ClanForge Deployment Guide

This guide covers multiple hosting options for your ClanForge application.

## 📋 Pre-Deployment Checklist

- [ ] Code is pushed to GitHub repository
- [ ] Environment variables are configured
- [ ] Build passes locally (`pnpm build`)
- [ ] TypeScript checks pass (`pnpm type-check`)
- [ ] Linting passes (`pnpm lint`)

## 🌐 Hosting Options

### 1. Vercel (Recommended) ⭐

**Best for**: Next.js applications, automatic deployments, edge functions

#### Quick Deploy
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "New Project"
4. Import your repository
5. Deploy automatically

#### Manual Setup
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from your project directory
vercel

# For production deployment
vercel --prod
```

#### Environment Variables
Add these in Vercel dashboard:
- `NEXT_PUBLIC_APP_URL` = `https://your-app.vercel.app`
- `NEXT_PUBLIC_APP_NAME` = `ClanForge`

#### Custom Domain
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

---

### 2. Netlify

**Best for**: Static sites, form handling, edge functions

#### Deploy Steps
1. Go to [netlify.com](https://netlify.com)
2. Connect GitHub account
3. Select your repository
4. Configure build settings:
   - **Build command**: `pnpm build`
   - **Publish directory**: `.next`
5. Deploy

#### Environment Variables
Add in Site Settings → Environment Variables:
- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_APP_NAME`

#### Custom Domain
1. Go to Domain Settings
2. Add custom domain
3. Update DNS records

---

### 3. Railway

**Best for**: Full-stack apps, databases, easy scaling

#### Deploy Steps
1. Go to [railway.app](https://railway.app)
2. Connect GitHub
3. Create new project from GitHub repo
4. Railway auto-detects Next.js
5. Add environment variables
6. Deploy automatically

#### Environment Variables
- `NEXT_PUBLIC_APP_URL` = Railway provides this automatically
- `NEXT_PUBLIC_APP_NAME` = `ClanForge`

---

### 4. DigitalOcean App Platform

**Best for**: Production apps, managed databases, auto-scaling

#### Deploy Steps
1. Go to [DigitalOcean App Platform](https://cloud.digitalocean.com/apps)
2. Create new app
3. Connect GitHub repository
4. Configure:
   - **Source**: GitHub
   - **Branch**: main
   - **Build Command**: `pnpm install && pnpm build`
   - **Run Command**: `pnpm start`
5. Add environment variables
6. Deploy

---

### 5. AWS Amplify

**Best for**: AWS ecosystem, CI/CD, hosting

#### Deploy Steps
1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
2. Connect repository
3. Configure build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install -g pnpm
           - pnpm install
       build:
         commands:
           - pnpm build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
   ```
4. Add environment variables
5. Deploy

---

## 🐳 Docker Deployment

### Local Docker
```bash
# Build image
docker build -t clanforge .

# Run container
docker run -p 3000:3000 clanforge

# Using Docker Compose
docker-compose up --build
```

### Docker on VPS/Server
1. Set up Docker on your server
2. Clone repository
3. Build and run:
   ```bash
   docker-compose up -d --build
   ```
4. Configure reverse proxy (nginx/Apache)
5. Set up SSL certificate (Let's Encrypt)

### Docker on Cloud Providers
- **DigitalOcean Droplet**: Use Docker image
- **AWS ECS**: Deploy container
- **Google Cloud Run**: Serverless containers
- **Azure Container Instances**: Managed containers

---

## 🔧 Environment Configuration

### Required Variables
```env
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_APP_NAME=ClanForge
NODE_ENV=production
```

### Optional Variables
```env
# Analytics
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id

# When you add backend
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=your-secret
NEXTAUTH_URL=https://your-domain.com
```

---

## 🚀 CI/CD with GitHub Actions

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that:

1. Runs on push to main branch
2. Installs dependencies
3. Runs linting and type checking
4. Builds the application
5. Deploys to Vercel (if configured)

### Setup GitHub Actions Secrets
Add these in GitHub repository settings:
- `VERCEL_TOKEN`: Your Vercel API token
- `VERCEL_ORG_ID`: Your Vercel organization ID
- `VERCEL_PROJECT_ID`: Your Vercel project ID

---

## 📊 Performance Optimization

### Build Optimization
- Enable `output: 'standalone'` in `next.config.mjs`
- Use `compress: true` for gzip compression
- Enable image optimization
- Remove unused dependencies

### Runtime Optimization
- Enable CDN for static assets
- Use edge functions for dynamic content
- Implement caching strategies
- Monitor performance with analytics

---

## 🔒 Security Considerations

### Headers
The application includes security headers:
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: origin-when-cross-origin`

### Additional Security
- Use HTTPS in production
- Implement CSP headers
- Regular dependency updates
- Environment variable security

---

## 📈 Monitoring & Analytics

### Built-in Monitoring
- Vercel Analytics (if using Vercel)
- Next.js built-in performance monitoring

### External Monitoring
- Google Analytics
- Sentry for error tracking
- Uptime monitoring services

---

## 🔄 Updates & Maintenance

### Regular Updates
```bash
# Update dependencies
pnpm update

# Check for security vulnerabilities
pnpm audit

# Update Next.js
pnpm add next@latest
```

### Database Migrations (Future)
When you add a backend:
1. Create migration files
2. Run migrations in production
3. Backup before major changes

---

## 🆘 Troubleshooting

### Common Issues

**Build Fails**
- Check Node.js version (18+)
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `pnpm install`

**Environment Variables Not Working**
- Ensure variables start with `NEXT_PUBLIC_`
- Restart development server
- Check deployment platform settings

**Docker Issues**
- Check Docker version
- Clear Docker cache: `docker system prune`
- Rebuild image: `docker build --no-cache`

### Getting Help
- Check GitHub Issues
- Next.js Documentation
- Platform-specific documentation
- Community Discord/Forums

---

## 📞 Support

For deployment issues:
1. Check the logs in your hosting platform
2. Verify environment variables
3. Test locally first
4. Check GitHub Issues for similar problems

**Happy Deploying! 🎮✨**
