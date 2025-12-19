# TechPulse Backend API

Production-ready Express.js + TypeScript backend for TechPulse platform.

## Quick Start

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your credentials

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Server starts at: http://localhost:3000

## API Endpoints

### Public Endpoints

#### Articles
- `GET /api/articles` - List all published articles
- `GET /api/articles/:id` - Get article by ID

#### Learning Paths
- `GET /api/learning-paths` - List all learning paths
- `GET /api/learning-paths/:id` - Get learning path by ID

#### Lessons
- `GET /api/lessons` - List all lessons
- `GET /api/lessons/:id` - Get lesson by ID
- `GET /api/lessons/path/:pathId` - Get lessons by learning path

#### Newsletter
- `POST /api/newsletter/subscribe` - Subscribe to newsletter
- `POST /api/newsletter/unsubscribe` - Unsubscribe from newsletter

#### Health
- `GET /health` - Health check endpoint

### Admin Endpoints (Auth Required)

#### Articles
- `POST /api/articles` - Create new article
- `PUT /api/articles/:id` - Update article
- `DELETE /api/articles/:id` - Delete article
- `POST /api/articles/:id/publish` - Toggle publish status

#### Learning Paths
- `POST /api/learning-paths` - Create learning path
- `PUT /api/learning-paths/:id` - Update learning path
- `DELETE /api/learning-paths/:id` - Delete learning path

#### Lessons
- `POST /api/lessons` - Create lesson
- `PUT /api/lessons/:id` - Update lesson
- `DELETE /api/lessons/:id` - Delete lesson

#### Images
- `POST /api/images/upload` - Upload image to Imgur

#### Auth
- `POST /api/auth/verify` - Verify Firebase token
- `GET /api/auth/me` - Get current user info

## Authentication

All admin endpoints require Firebase authentication token in the Authorization header:

```
Authorization: Bearer <firebase-id-token>
```

Admin access is granted to emails listed in `ADMIN_EMAILS` environment variable.

## Environment Variables

See `.env.example` for all required configuration.

### Required Variables

```env
# Google Sheets (Database)
GOOGLE_SHEETS_ID=your_spreadsheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=xxx@xxx.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Firebase (Authentication)
FIREBASE_PROJECT_ID=your-project
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@xxx.iam.gserviceaccount.com

# Admin Access
ADMIN_EMAILS=admin@example.com,admin2@example.com
```

### Optional Variables

```env
# Server
PORT=3000
NODE_ENV=production
FRONTEND_URL=https://techpulse.com
CORS_ORIGINS=https://techpulse.com,https://www.techpulse.com

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100

# Cache
CACHE_TTL=300

# Imgur (Image Upload)
IMGUR_CLIENT_ID=your_imgur_client_id
IMGUR_CLIENT_SECRET=your_imgur_client_secret
```

## Project Structure

```
backend/
├── src/
│   ├── config/           # Configuration
│   ├── middleware/       # Express middleware
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── types/            # TypeScript types
│   ├── utils/            # Utility functions
│   └── index.ts          # Entry point
├── .env.example          # Environment template
├── package.json
├── tsconfig.json
└── README.md
```

## Security Features

- ✅ Firebase authentication
- ✅ Admin role verification
- ✅ Rate limiting (100 req/15min)
- ✅ Input validation (Zod schemas)
- ✅ XSS protection
- ✅ CORS configuration
- ✅ Helmet security headers
- ✅ Request size limits
- ✅ Error handling

## Deployment

### Railway (Recommended)

```bash
railway init
railway up
```

### Vercel

```bash
vercel --prod
```

### AWS ECS

See deployment configuration files:
- `aws-ecs-task-definition.json`
- `aws-eb-config.yml`

### Docker

```bash
docker build -t techpulse-backend .
docker run -p 3000:3000 --env-file .env techpulse-backend
```

## Database

Currently uses Google Sheets as a simple database. Easy to migrate to PostgreSQL:

1. Create PostgreSQL database
2. Update `services/googleSheets.ts` to use PostgreSQL client
3. Keep the same API interface

## Monitoring

- Health check: `GET /health`
- Logs: Console output (use CloudWatch, Railway logs, etc.)
- Metrics: Platform-specific monitoring

## Development

```bash
# Run in development mode with auto-reload
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint

# Build
npm run build
```

## Testing

```bash
npm test
```

## Tech Stack

- Node.js 18+
- Express.js
- TypeScript
- Firebase Admin SDK
- Google Sheets API
- Zod (validation)
- Helmet (security)
- CORS
- Rate limiting

## Support

For issues or questions, see the main project documentation.
