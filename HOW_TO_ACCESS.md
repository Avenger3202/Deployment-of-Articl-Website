# 🌐 How to Access Your Application

## ⚠️ IMPORTANT: Use the Correct URL!

Based on your screenshot, you're trying to access **localhost:3000** in your browser.
This is **WRONG** - that's the backend API, not the frontend website!

## ✅ Correct URLs

### Frontend (Website) - USE THIS ONE!
```
http://localhost:8080
```
👆 **Open THIS URL in your browser to see the website**

### Backend (API) - For API calls only
```
http://localhost:3000
```
👆 This is for API calls, not for viewing in browser

## Step-by-Step Instructions

### 1. Make Sure Both Servers Are Running

Check that you see these messages in your terminal:

**Backend:**
```
🚀 Server running on port 3000
📝 Environment: development
```

**Frontend:**
```
VITE v5.4.10  ready in 150 ms
➜  Local:   http://localhost:8080/
```

### 2. Open Your Browser

1. Open your web browser (Chrome, Firefox, Safari, etc.)
2. In the address bar, type: `http://localhost:8080`
3. Press Enter

### 3. What You Should See

You should see:
- ✅ Navigation bar at the top
- ✅ Hero section with "Welcome to TechPulse" or similar
- ✅ Articles section (may be empty if no data)
- ✅ Footer at the bottom

### 4. What You Should NOT See

❌ Blank white page
❌ "Failed to open page" error
❌ JSON response like `{"success":false,"error":"Route not found"}`

## Common Mistakes

### ❌ Mistake 1: Accessing Backend URL
```
http://localhost:3000  ← WRONG! This is the API
```

### ✅ Correct: Accessing Frontend URL
```
http://localhost:8080  ← CORRECT! This is the website
```

### ❌ Mistake 2: Wrong Port
```
http://localhost:3001  ← Wrong port
http://localhost:5173  ← Old Vite default port
```

### ✅ Correct Port
```
http://localhost:8080  ← Correct port for this project
```

## Testing the Backend API (Optional)

If you want to test the backend API directly:

### Using Browser
```
http://localhost:3000/health
http://localhost:3000/api/articles
```

### Using curl (Terminal)
```bash
curl http://localhost:3000/health
curl http://localhost:3000/api/articles
```

## Troubleshooting

### Problem: "This site can't be reached"

**Solution:**
1. Check if frontend server is running
2. Look for this message in terminal:
   ```
   ➜  Local:   http://localhost:8080/
   ```
3. If not running, start it:
   ```bash
   cd frontend
   npm run dev
   ```

### Problem: Still seeing blank page on localhost:8080

**Solution:**
1. Open browser DevTools (F12 or Right-click → Inspect)
2. Go to Console tab
3. Look for error messages
4. Share the error messages for help

### Problem: "Failed to open page"

**Possible causes:**
1. Server not running
2. Wrong URL (using 3000 instead of 8080)
3. Port already in use

**Solution:**
1. Verify servers are running
2. Use correct URL: `http://localhost:8080`
3. Check terminal for errors

## Quick Reference

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend** | http://localhost:8080 | **Main website - USE THIS** |
| Backend API | http://localhost:3000 | API endpoints only |
| Health Check | http://localhost:3000/health | Backend status |

## Summary

🎯 **To view your website:**
1. Make sure both servers are running
2. Open browser
3. Go to: **http://localhost:8080**
4. You should see the TechPulse website

❌ **Do NOT use:**
- http://localhost:3000 (that's the API, not the website)

✅ **Always use:**
- http://localhost:8080 (this is your website)
