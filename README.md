# 🚀 TechPulse

A comprehensive tech news and learning platform featuring a modern React frontend, robust Node.js backend, and Google Sheets integration for content management.

## 📁 Project Structure

```
techpulse/
├── backend/           # Node.js + Express API server
├── frontend/          # React + Vite frontend application
├── shared/            # Shared TypeScript types and utilities
├── documentation/     # Comprehensive project documentation
├── *.csv             # Sample data files for development
└── docker-compose.yml # Multi-container deployment setup
```

## ✨ Core Features

### 📰 Content Management
- **Rich Article System** - Full CRUD operations with TipTap rich text editor
- **Learning Paths** - Structured educational content with skill levels
- **Interactive Lessons** - Step-by-step tutorials with objectives and prerequisites
- **AI Tools Directory** - Curated collection of AI tools with ratings and reviews
- **Image Upload** - Multer-powered file handling for article images

### 👥 User Experience
- **Newsletter Subscription** - Email collection with status management
- **Advanced Search & Filtering** - Find content by category, skill level, and tags
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Dark/Light Theme** - Theme switching with next-themes
- **Progress Tracking** - Learning path completion and lesson progress

### 🔐 Authentication & Admin
- **Firebase Authentication** - Secure user management
- **Admin Dashboard** - Content creation and management interface
- **Role-based Access** - Admin-only routes and features
- **Protected Routes** - Authentication-required pages

### 📊 Analytics & Management
- **Rating System** - User ratings for AI tools and content
- **Content Analytics** - Track popular articles and learning paths
- **Subscriber Management** - Newsletter subscriber dashboard
- **Content Moderation** - Admin approval workflow

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **TipTap** - Rich text editor with extensions
- **React Query** - Server state management
- **React Router** - Client-side routing
- **React Hook Form** - Form handling with validation
- **Zod** - Schema validation
- **Recharts** - Data visualization
- **Lucide React** - Beautiful icons

### Backend
- **Node.js 18+** - JavaScript runtime
- **Express.js** - Web application framework
- **TypeScript** - Type-safe server development
- **Firebase Admin** - Authentication and user management
- **Google Sheets API** - Database integration
- **Multer** - File upload handling
- **Helmet** - Security headers
- **Morgan** - HTTP request logging
- **Express Rate Limit** - API rate limiting
- **CORS** - Cross-origin resource sharing
- **Zod** - Request validation

### Database & Storage
- **Google Sheets** - Primary data storage
- **Firebase Storage** - Image and file storage
- **CSV Files** - Development data seeding

### DevOps & Deployment
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Railway** - Primary deployment platform
- **Vercel** - Alternative deployment option
- **AWS ECS/EB** - Enterprise deployment options
- **Nginx** - Production web server

## 🚀 Quick Start

### Development Setup
```bash
# Clone the repository
git clone <repository-url>
cd techpulse

# Backend setup
cd backend
npm install
cp .env.example .env
# Configure your environment variables
npm run dev

# Frontend setup (new terminal)
cd ../frontend
npm install
cp .env.example .env
# Configure frontend environment
npm run dev
```

### Docker Development
```bash
# Run entire stack with Docker
docker-compose up --build

# Access applications
# Frontend: http://localhost:80
# Backend: http://localhost:3000
```

## 📚 Documentation

- [Quick Start Guide](./documentation/QUICK_START.md) - Get up and running
- [Deployment Guide](./documentation/DEPLOYMENT_GUIDE.md) - Production deployment
- [API Documentation](./documentation/BACKEND_API.md) - Complete API reference

## 🔐 Environment Configuration

### Backend (.env)
```env
# Google Sheets Integration
GOOGLE_SHEETS_ID=your_spreadsheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=xxx@xxx.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Firebase Configuration
FIREBASE_PROJECT_ID=your-project
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@xxx.iam.gserviceaccount.com

# Admin Configuration
ADMIN_EMAILS=admin@example.com,admin2@example.com

# Server Configuration
PORT=3000
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
```

## 📊 API Endpoints

### Public Endpoints
- `GET /health` - Server health check
- `GET /api/articles` - List published articles
- `GET /api/articles/:slug` - Get article by slug
- `GET /api/learning-paths` - List learning paths
- `GET /api/learning-paths/:slug` - Get learning path details
- `GET /api/lessons` - List lessons
- `GET /api/lessons/:slug` - Get lesson content
- `POST /api/newsletter/subscribe` - Newsletter subscription

### Admin Endpoints (Authentication Required)
- `POST /api/articles` - Create new article
- `PUT /api/articles/:id` - Update article
- `DELETE /api/articles/:id` - Delete article
- `POST /api/images/upload` - Upload images
- `GET /api/auth/verify` - Verify admin token

Full API documentation: [Backend API](./documentation/BACKEND_API.md)

## 🚀 Deployment Options

### Railway (Recommended)
```bash
cd backend
railway login
railway init
railway up
```

### Vercel
```bash
cd backend
npm i -g vercel
vercel --prod
```

### Docker Production
```bash
docker-compose -f docker-compose.yml up -d
```

### AWS Options
- **ECS** - Container orchestration
- **Elastic Beanstalk** - Platform-as-a-Service
- **EC2** - Virtual machine deployment

See [Deployment Guide](./documentation/DEPLOYMENT_GUIDE.md) for detailed instructions.

## 🔒 Security Features

- **Firebase Authentication** - Secure user management
- **Rate Limiting** - 100 requests per 15 minutes
- **Input Validation** - Zod schema validation on all endpoints
- **CORS Protection** - Configured cross-origin policies
- **Security Headers** - Helmet.js security middleware
- **Admin Authorization** - Role-based access control
- **Environment Variables** - Secure configuration management

## 🎨 UI Components

Built with a comprehensive design system using:
- **Radix UI Primitives** - Accessible, unstyled components
- **Custom Component Library** - Reusable UI components
- **Responsive Design** - Mobile-first approach
- **Theme System** - Dark/light mode support
- **Animation** - Smooth transitions and interactions

## 📈 Performance Features

- **Code Splitting** - Lazy loading with React.lazy
- **Image Optimization** - Responsive images with proper sizing
- **Caching** - React Query for server state caching
- **Bundle Optimization** - Vite's optimized production builds
- **CDN Ready** - Static asset optimization

## 🧪 Development Tools

- **TypeScript** - Full type safety across the stack
- **ESLint** - Code linting and formatting
- **Hot Reload** - Fast development with Vite HMR
- **Docker Support** - Consistent development environments
- **Environment Management** - Separate dev/prod configurations

## 📝 License

MIT License - see LICENSE file for details

---

**Built for the modern tech community** 🎯 | **Scalable • Secure • Developer-Friendly**
