# 📚 TechPulse Documentation

Essential documentation for the TechPulse platform.

## 📖 Documentation

- **[Quick Start Guide](./QUICK_START.md)** - Get running in 5 minutes
- **[Deployment Guide](./DEPLOYMENT_GUIDE.md)** - Deploy to production
- **[Backend API](./BACKEND_API.md)** - API endpoints and usage

## 📁 Project Structure

```
techpulse/
├── backend/           # Node.js + Express API
├── shared/            # Shared types and utilities
├── src/               # React frontend
└── documentation/     # This folder
```

## 🎯 Features

- Articles management
- Learning platform with courses and lessons
- Newsletter subscriptions
- Admin dashboard
- Firebase authentication

## 🛠️ Tech Stack

**Backend**: Node.js, Express, TypeScript, Firebase  
**Frontend**: React, TypeScript, Vite, Tailwind CSS  
**Database**: Google Sheets  
**Deployment**: Railway, Vercel, or AWS

## 🚀 Quick Start

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

## 📊 API Endpoints

- `GET /health` - Health check
- `GET /api/articles` - List articles
- `GET /api/learning-paths` - List learning paths
- `POST /api/newsletter/subscribe` - Subscribe

Full docs: [Backend API](./BACKEND_API.md)

## 🔐 Security

- Firebase authentication
- Rate limiting
- Input validation
- CORS protection
- Security headers

---

**For detailed setup and deployment instructions, see the guides above.**
