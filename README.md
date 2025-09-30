<<<<<<< HEAD
# 🎮 ClanForge - Gaming Clan Management Platform

A modern, feature-rich gaming clan management platform built with Next.js, TypeScript, and Tailwind CSS. Specifically designed for **dredark.io** but adaptable to any gaming community.

## ✨ Features

- **🏠 Dashboard** - Discover and manage clans
- **💬 Real-time Chat** - Multi-channel clan communication
- **👥 Member Management** - Role-based permissions and member administration
- **🎯 Clan Objectives** - Goal tracking and progress monitoring
- **🤝 Clan Relations** - Alliances, rivalries, and inter-clan diplomacy
- **⚙️ Customization** - Custom channels, roles, and clan settings
- **📱 Responsive Design** - Works perfectly on desktop and mobile

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd clan-manager
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start development server**
   ```bash
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)

```bash
# Build and start the application
docker-compose up --build

# Run in detached mode
docker-compose up -d --build
```

### Using Docker directly

```bash
# Build the image
docker build -t clanforge .

# Run the container
docker run -p 3000:3000 clanforge
```

## 🌐 Hosting Options

### 1. Vercel (Recommended for Next.js)

**One-click deploy:**
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/clan-manager)

**Manual setup:**
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy!

### 2. Netlify

1. Build command: `pnpm build`
2. Publish directory: `.next`
3. Deploy from Git or drag & drop

### 3. Railway

1. Connect your GitHub repository
2. Railway will auto-detect Next.js
3. Add environment variables
4. Deploy automatically

### 4. DigitalOcean App Platform

1. Create a new app from GitHub
2. Select Node.js buildpack
3. Configure build and run commands
4. Deploy with auto-scaling

### 5. AWS Amplify

1. Connect your repository
2. Configure build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
   ```

## 📁 Project Structure

```
clan-manager/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Main dashboard
│   ├── clan/             # Clan management pages
│   └── globals.css       # Global styles
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   └── theme-provider.tsx
├── lib/                   # Utility functions
│   ├── utils.ts          # General utilities
│   ├── validations.ts    # Zod schemas
│   └── error-handler.ts  # Error handling
├── types/                 # TypeScript type definitions
├── public/               # Static assets
└── hooks/                # Custom React hooks
```

## 🛠️ Development

### Available Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm type-check   # Run TypeScript checks
```

### Code Quality

- **TypeScript** - Full type safety
- **ESLint** - Code linting and formatting
- **Prettier** - Code formatting (configured)
- **Zod** - Runtime validation
- **React Hook Form** - Form handling

## 🔧 Configuration

### Environment Variables

Copy `env.example` to `.env.local` and configure:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=ClanForge
```

### Customization

- **Theme**: Edit `app/globals.css` for color scheme changes
- **Components**: Modify components in `/components/ui/`
- **Pages**: Update pages in `/app/` directory

## 🚧 Roadmap

### Phase 1: Frontend Complete ✅
- [x] Authentication UI
- [x] Dashboard with clan discovery
- [x] Clan management interface
- [x] Member management
- [x] Chat system UI
- [x] Clan customization

### Phase 2: Backend Integration
- [ ] User authentication (NextAuth.js)
- [ ] Database integration (PostgreSQL)
- [ ] Real-time chat (WebSockets)
- [ ] API endpoints
- [ ] File uploads

### Phase 3: Advanced Features
- [ ] Clan statistics and analytics
- [ ] Tournament management
- [ ] Mobile app (React Native)
- [ ] Push notifications
- [ ] Clan ranking system

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎯 Support

- **Documentation**: Check this README and code comments
- **Issues**: Report bugs via GitHub Issues
- **Discussions**: Join GitHub Discussions for questions

---

**Built with ❤️ for the gaming community**

## 🚀 Live Demo

Visit the live application: [https://clan-manager-gray.vercel.app](https://clan-manager-gray.vercel.app)
