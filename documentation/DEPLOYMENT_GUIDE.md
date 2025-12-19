# 🚀 Complete Deployment Guide

## Backend Deployment Options

### Option 1: AWS ECS (Fargate) - Recommended for Production

**Pros**: Scalable, managed, production-grade
**Cost**: ~$15-30/month

#### Steps:
1. **Build Docker Image**
```bash
cd backend
docker build -t techpulse-backend .
```

2. **Push to ECR**
```bash
aws ecr create-repository --repository-name techpulse-backend
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com
docker tag techpulse-backend:latest YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com/techpulse-backend:latest
docker push YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com/techpulse-backend:latest
```

3. **Create ECS Cluster**
```bash
aws ecs create-cluster --cluster-name techpulse-cluster
```

4. **Register Task Definition**
```bash
aws ecs register-task-definition --cli-input-json file://aws-ecs-task-definition.json
```

5. **Create Service**
```bash
aws ecs create-service \
  --cluster techpulse-cluster \
  --service-name techpulse-backend \
  --task-definition techpulse-backend \
  --desired-count 1 \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[subnet-xxx],securityGroups=[sg-xxx],assignPublicIp=ENABLED}"
```

---

### Option 2: AWS Elastic Beanstalk - Easiest AWS Option

**Pros**: Simple, managed, auto-scaling
**Cost**: ~$10-20/month

#### Steps:
1. **Install EB CLI**
```bash
pip install awsebcli
```

2. **Initialize**
```bash
cd backend
eb init -p node.js-18 techpulse-backend --region us-east-1
```

3. **Create Environment**
```bash
eb create techpulse-backend-prod
```

4. **Deploy**
```bash
eb deploy
```

5. **Set Environment Variables**
```bash
eb setenv NODE_ENV=production GOOGLE_SHEETS_ID=xxx ...
```

---

### Option 3: Railway - Easiest Overall

**Pros**: Super simple, great DX, auto-deploy from Git
**Cost**: $5/month

#### Steps:
1. **Install Railway CLI**
```bash
npm install -g @railway/cli
```

2. **Login**
```bash
railway login
```

3. **Initialize**
```bash
cd backend
railway init
```

4. **Deploy**
```bash
railway up
```

5. **Set Variables**
```bash
railway variables set NODE_ENV=production
railway variables set GOOGLE_SHEETS_ID=xxx
# ... set all environment variables
```

6. **Get URL**
```bash
railway domain
```

---

### Option 4: Vercel - Backup Option

**Pros**: Free tier, serverless
**Cons**: Cold starts, 10s timeout

#### Steps:
1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
cd backend
vercel --prod
```

3. **Set Environment Variables**
```bash
vercel env add GOOGLE_SHEETS_ID production
# ... add all variables
```

---

## Frontend Deployment

### Option 1: Vercel (Recommended)

**Pros**: Free, fast, CDN, auto-deploy
**Cost**: Free

#### Steps:
1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
cd frontend
vercel --prod
```

3. **Set Environment Variables**
```bash
vercel env add VITE_API_URL production
# Set to your backend URL
```

---

### Option 2: AWS S3 + CloudFront

**Pros**: Cheap, scalable, CDN
**Cost**: ~$1-5/month

#### Steps:
1. **Build**
```bash
cd frontend
npm run build
```

2. **Create S3 Bucket**
```bash
aws s3 mb s3://techpulse-frontend
aws s3 website s3://techpulse-frontend --index-document index.html
```

3. **Upload**
```bash
aws s3 sync dist/ s3://techpulse-frontend --delete
```

4. **Create CloudFront Distribution**
```bash
aws cloudfront create-distribution \
  --origin-domain-name techpulse-frontend.s3.amazonaws.com \
  --default-root-object index.html
```

---

## Environment Variables Setup

### Backend (.env)
```env
# Required
GOOGLE_SHEETS_ID=your_spreadsheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=xxx@xxx.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_PROJECT_ID=your-project
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@xxx.iam.gserviceaccount.com

# Optional
IMGUR_CLIENT_ID=xxx
IMGUR_CLIENT_SECRET=xxx
JWT_SECRET=your-secret-key
ADMIN_EMAILS=admin@example.com
FRONTEND_URL=https://techpulse.com
CORS_ORIGINS=https://techpulse.com,https://www.techpulse.com
```

### Frontend (.env.production)
```env
VITE_API_URL=https://api.techpulse.com
VITE_FIREBASE_API_KEY=xxx
VITE_FIREBASE_AUTH_DOMAIN=xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=xxx
VITE_FIREBASE_STORAGE_BUCKET=xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=xxx
VITE_FIREBASE_APP_ID=xxx
```

---

## Google Sheets Setup

1. **Create Spreadsheet**
   - Go to Google Sheets
   - Create new spreadsheet
   - Name it "TechPulse Database"

2. **Create Sheets**
   Create these sheets with exact names:
   - `articles`
   - `learning_paths`
   - `lessons`
   - `newsletter_subscribers`

3. **Add Headers**

**articles sheet:**
```
id | title | summary | content | imageUrl | category | tags | sourceUrl | status | author | slug | readingTime | publishedAt | featured | createdAt | updatedAt
```

**learning_paths sheet:**
```
id | slug | title | description | skillLevel | icon | color | totalLessons | estimatedHours | published | order | createdAt | updatedAt
```

**lessons sheet:**
```
id | slug | title | description | skillLevel | estimatedTime | pathId | order | content | objectives | prerequisites | nextLessonId | published | publishedAt | imageUrl | createdAt | updatedAt
```

**newsletter_subscribers sheet:**
```
id | email | subscribedAt | status | unsubscribedAt
```

4. **Get Spreadsheet ID**
   - From URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
   - Copy the `SPREADSHEET_ID`

5. **Create Service Account**
   - Go to Google Cloud Console
   - Create new service account
   - Download JSON key
   - Share spreadsheet with service account email

---

## Testing Deployment

### Backend Health Check
```bash
curl https://your-backend-url.com/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-20T10:00:00.000Z",
  "environment": "production"
}
```

### Frontend Check
```bash
curl https://your-frontend-url.com
```

Should return HTML.

### API Test
```bash
curl https://your-backend-url.com/api/articles
```

Should return articles list.

---

## Monitoring & Logs

### AWS CloudWatch
```bash
aws logs tail /ecs/techpulse-backend --follow
```

### Railway
```bash
railway logs
```

### Vercel
```bash
vercel logs
```

---

## Cost Estimates

### AWS (ECS + S3 + CloudFront)
- ECS Fargate: $15-30/month
- S3: $1-2/month
- CloudFront: $1-5/month
- **Total: ~$20-40/month**

### Railway + Vercel
- Railway (backend): $5/month
- Vercel (frontend): Free
- **Total: ~$5/month**

### Vercel Only (Serverless)
- Backend: Free (with limits)
- Frontend: Free
- **Total: Free** (good for starting)

---

## Recommended Setup

**For Production:**
- Backend: AWS ECS or Railway
- Frontend: Vercel or AWS S3+CloudFront
- Database: Google Sheets (current) or migrate to PostgreSQL

**For Development:**
- Backend: Railway (easiest)
- Frontend: Vercel (free)
- **Total Cost: $5/month**

---

## Next Steps

1. ✅ Choose deployment platform
2. ✅ Setup Google Sheets
3. ✅ Configure environment variables
4. ✅ Deploy backend
5. ✅ Deploy frontend
6. ✅ Test all endpoints
7. ✅ Setup monitoring
8. ✅ Configure custom domain

---

## Support

If you encounter issues:
1. Check logs
2. Verify environment variables
3. Test health endpoint
4. Check CORS configuration
5. Verify Google Sheets permissions

**Your backend is production-ready!** 🚀
