# 🚀 Quick Start Guide - ClanForge

Get your ClanForge application running in minutes!

## ⚡ Fastest Deployment (5 minutes)

### Option 1: Vercel (Recommended)
1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"

3. **Done!** Your app is live at `https://your-app.vercel.app`

### Option 2: Netlify
1. **Push to GitHub** (same as above)

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Connect GitHub
   - Select your repository
   - Build settings:
     - Build command: `pnpm build`
     - Publish directory: `.next`
   - Click "Deploy site"

## 🐳 Docker Deployment (10 minutes)

### Prerequisites
- Docker installed
- Git repository

### Steps
```bash
# Clone your repository
git clone <your-repo-url>
cd clan-manager

# Build and run with Docker Compose
pnpm deploy:compose

# Or build Docker image manually
pnpm deploy:docker
```

Your app will be available at `http://localhost:3000`

## 🛠️ Local Development (2 minutes)

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000
```

## 🔧 Environment Setup

1. **Copy environment file**
   ```bash
   cp env.example .env.local
   ```

2. **Edit `.env.local`**
   ```env
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   NEXT_PUBLIC_APP_NAME=ClanForge
   ```

## 📱 Test Your Deployment

Once deployed, test these features:
- ✅ Login/Signup page loads
- ✅ Dashboard shows clan cards
- ✅ Can create a new clan
- ✅ Clan management pages work
- ✅ Mobile responsive design

## 🆘 Common Issues

### Build Fails
```bash
# Clear cache and reinstall
pnpm clean
pnpm install
pnpm build
```

### Docker Issues
```bash
# Stop and remove containers
docker-compose down
docker system prune

# Rebuild
pnpm deploy:compose
```

### Environment Variables
- Make sure variables start with `NEXT_PUBLIC_`
- Restart your development server after changes
- Check your hosting platform's environment variable settings

## 🎯 Next Steps

After successful deployment:
1. **Customize**: Edit colors, branding in `app/globals.css`
2. **Domain**: Add custom domain in your hosting platform
3. **Analytics**: Add Google Analytics or Vercel Analytics
4. **Backend**: Add authentication and database (see roadmap)

## 📞 Need Help?

- **Documentation**: Check `README.md` and `DEPLOYMENT.md`
- **Issues**: Report on GitHub Issues
- **Community**: Join discussions in GitHub Discussions

---

**Ready to deploy? Choose your option above and go live in minutes! 🎮✨**
