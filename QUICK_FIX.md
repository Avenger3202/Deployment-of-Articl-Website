# 🔧 Quick Fix - Blank Website Issue

## Problem
The website appears blank because:
1. Backend failed to start (port 3000 was already in use)
2. Frontend is running on port 8081 instead of 8080
3. Without the backend, the frontend can't load data

## Solution

### Step 1: Stop Current Process
In your terminal, press `Ctrl+C` to stop the current `npm run dev` process.

### Step 2: Restart Everything
```bash
npm run dev
```

This will start both backend (port 3000) and frontend (port 8080) properly.

## Verify It's Working

### Check Backend
```bash
curl http://localhost:3000/health
```
Should return: `{"status":"healthy",...}`

### Check Frontend
Open browser: http://localhost:8080

## If Port Issues Persist

### Kill processes on ports
```bash
# Kill process on port 3000
lsof -ti :3000 | xargs kill -9

# Kill process on port 8080
lsof -ti :8080 | xargs kill -9

# Then restart
npm run dev
```

## Alternative: Run Separately

If the combined command has issues, run them separately:

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

## Expected Output

### Backend
```
🚀 Server running on port 3000
📝 Environment: development
🔒 CORS enabled for: http://localhost:8080, http://localhost:3000
```

### Frontend
```
VITE v5.4.10  ready in 150 ms
➜  Local:   http://localhost:8080/
➜  Network: http://192.168.68.112:8080/
```

## Why Was It Blank?

The frontend React app needs the backend API to load:
- Articles data
- Learning paths
- Lessons
- Other content

Without the backend running, the API calls fail and the page appears blank or shows errors in the browser console.

## Check Browser Console

Open browser DevTools (F12) and check the Console tab for errors like:
- `Failed to fetch`
- `Network Error`
- `ERR_CONNECTION_REFUSED`

These indicate the backend isn't running or isn't accessible.
