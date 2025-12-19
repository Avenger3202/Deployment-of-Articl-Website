# 🚀 TechPulse Startup Guide

## ✅ Issues Fixed

### 1. Missing .env Files
**Problem**: Both backend and frontend were missing `.env` files
**Solution**: Created `.env` files with default development values

### 2. Frontend Vite Config Issues
**Problem**: `vite.config.ts` referenced missing dependencies (`lovable-tagger`, `@vitejs/plugin-react-swc`)
**Solution**: Updated to use `@vitejs/plugin-react` which is already installed

### 3. TypeScript Configuration
**Problem**: Backend couldn't import from `shared` folder (outside rootDir)
**Solution**: Updated `backend/tsconfig.json` to include parent directory and shared folder

### 4. Type Mismatches
**Problem**: `AuthRequest` interface used `isAdmin` but shared types expected `role`
**Solution**: Updated to use `role: UserRole` consistently

### 5. Firebase/Google Sheets Initialization
**Problem**: Services tried to initialize with empty credentials, causing crashes
**Solution**: Added conditional initialization with proper error handling

### 6. Missing Frontend Dependencies
**Problem**: Many UI component dependencies were not installed
**Solution**: Installed all required packages:
- Radix UI components (21 packages)
- TipTap editor (14 packages)
- Other UI libraries (cmdk, embla-carousel-react, vaul, recharts, sonner, etc.)
- tailwindcss-animate

### 7. Missing API Exports
**Problem**: Components imported `articlesAPI`, `learningPathsAPI`, etc. but they weren't exported
**Solution**: Added individual API module exports to `frontend/src/lib/api.ts`

## 🎯 Current Status

### Backend ✅
- **URL**: http://localhost:3000
- **Health Check**: http://localhost:3000/health
- **Status**: Running successfully
- **Note**: Firebase and Google Sheets features disabled (no credentials configured)

### Frontend ✅
- **URL**: http://localhost:8080
- **Status**: Running successfully
- **Note**: Will need Firebase credentials for authentication

## 📝 Next Steps

### 1. Configure Google Sheets (Required for data storage)
Edit `backend/.env`:
```env
GOOGLE_SHEETS_ID=your_spreadsheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=your_service_account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

### 2. Configure Firebase (Required for authentication)
Edit `backend/.env`:
```env
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
```

Edit `frontend/.env`:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
```

### 3. Set Admin Emails
Edit `backend/.env`:
```env
ADMIN_EMAILS=your-email@example.com,another-admin@example.com
```

## 🔧 Development Commands

### Start Both Servers
```bash
# From root directory
npm run dev
```

### Start Backend Only
```bash
cd backend
npm run dev
```

### Start Frontend Only
```bash
cd frontend
npm run dev
```

### Type Check
```bash
# Backend
cd backend
npm run type-check

# Frontend
cd frontend
npm run type-check
```

### Build for Production
```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm run preview
```

## 🐛 Troubleshooting

### Backend won't start
1. Check if port 3000 is already in use: `lsof -i :3000`
2. Verify `.env` file exists in `backend/` directory
3. Check logs for Firebase/Google Sheets errors (these are warnings, not fatal)

### Frontend won't start
1. Check if port 8080 is already in use: `lsof -i :8080`
2. Verify `.env` file exists in `frontend/` directory
3. Run `npm install` in frontend directory

### TypeScript Errors
1. Run `npm run type-check` to see all errors
2. Make sure `shared` folder is accessible
3. Verify all dependencies are installed

## 📚 Documentation
- [Quick Start Guide](./documentation/QUICK_START.md)
- [Deployment Guide](./documentation/DEPLOYMENT_GUIDE.md)
- [API Documentation](./documentation/BACKEND_API.md)

## ✨ Features Available Without Credentials

Even without Firebase/Google Sheets credentials, you can:
- Access the frontend UI
- View the application structure
- Test the API endpoints (they'll return empty data)
- Develop and test UI components

To use full features (authentication, data storage), configure the credentials above.
