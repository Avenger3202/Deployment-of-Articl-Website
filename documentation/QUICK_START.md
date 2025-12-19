# ⚡ Quick Start Guide

## 🚀 Get Running in 5 Minutes

### 1. Install Dependencies (1 min)
```bash
cd backend
npm install
```

### 2. Configure Environment (2 min)
```bash
cp .env.example .env
nano .env  # or use your editor
```

**Minimum required**:
- GOOGLE_SHEETS_ID
- GOOGLE_SERVICE_ACCOUNT_EMAIL  
- GOOGLE_PRIVATE_KEY
- FIREBASE_PROJECT_ID
- FIREBASE_PRIVATE_KEY
- FIREBASE_CLIENT_EMAIL

### 3. Run Backend (1 min)
```bash
npm run dev
```

Server starts at: http://localhost:3000

### 4. Test (1 min)
```bash
curl http://localhost:3000/health
curl http://localhost:3000/api/articles
```

---

## 🚀 Deploy in 10 Minutes

### Railway (Easiest)
```bash
npm install -g @railway/cli
railway login
cd backend
railway init
railway up
```

### Vercel
```bash
npm install -g vercel
cd backend
vercel --prod
```

### AWS
See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

## 📁 Key Files

- `backend/src/index.ts` - Main server
- `backend/src/routes/` - API endpoints
- `backend/.env` - Configuration
- `shared/types/` - TypeScript types

---

## 🔗 Important URLs

- Health: `http://localhost:3000/health`
- API Docs: `http://localhost:3000/api`
- Articles: `http://localhost:3000/api/articles`
- Paths: `http://localhost:3000/api/learning-paths`

---

## 📚 Full Documentation

- [Complete Setup](./PRODUCTION_SETUP_COMPLETE.md)
- [Deployment Guide](./DEPLOYMENT_GUIDE.md)
- [Architecture Plan](./PRODUCTION_ARCHITECTURE_PLAN.md)
- [Implementation Details](./IMPLEMENTATION_COMPLETE.md)

---

## 🆘 Common Issues

**Port already in use**:
```bash
PORT=3001 npm run dev
```

**Environment variables not loading**:
```bash
# Make sure .env is in backend/ folder
ls -la backend/.env
```

**Google Sheets error**:
- Check service account email
- Verify spreadsheet is shared
- Confirm private key format

**Firebase auth error**:
- Verify Firebase credentials
- Check admin emails list
- Confirm project ID

---

## ✅ Checklist

- [ ] Dependencies installed
- [ ] .env configured
- [ ] Google Sheets setup
- [ ] Backend running locally
- [ ] Health check passes
- [ ] API endpoints working
- [ ] Ready to deploy!

---

**Need help? Check [IMPLEMENTATION_COMPLETE.md](./IMPLEMENTATION_COMPLETE.md)**
