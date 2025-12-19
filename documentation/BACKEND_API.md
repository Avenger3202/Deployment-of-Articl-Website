# 🔌 Backend API Documentation

## Base URL
- Development: `http://localhost:3000`
- Production: `https://api.techpulse.com`

## Authentication
Admin endpoints require Firebase ID token in Authorization header:
```
Authorization: Bearer <firebase_id_token>
```

## Endpoints

### Articles
```
GET    /api/articles              # List all articles
GET    /api/articles/:slug        # Get article by slug
POST   /api/articles              # Create article (admin)
PUT    /api/articles/:id          # Update article (admin)
DELETE /api/articles/:id          # Delete article (admin)
POST   /api/articles/:id/publish  # Toggle publish (admin)
```

### Learning Paths
```
GET    /api/learning-paths              # List all paths
GET    /api/learning-paths/:slug        # Get path by slug
POST   /api/learning-paths              # Create path (admin)
PUT    /api/learning-paths/:id          # Update path (admin)
DELETE /api/learning-paths/:id          # Delete path (admin)
POST   /api/learning-paths/:id/publish  # Toggle publish (admin)
```

### Lessons
```
GET    /api/lessons                  # List all lessons
GET    /api/lessons?pathId=xxx       # List by path
GET    /api/lessons/:slug            # Get lesson by slug
POST   /api/lessons                  # Create lesson (admin)
PUT    /api/lessons/:id              # Update lesson (admin)
DELETE /api/lessons/:id              # Delete lesson (admin)
POST   /api/lessons/:id/publish      # Toggle publish (admin)
```

### Newsletter
```
POST /api/newsletter/subscribe      # Subscribe
POST /api/newsletter/unsubscribe    # Unsubscribe
```

### Images
```
POST   /api/images/upload           # Upload image (admin)
DELETE /api/images/:fileId          # Delete image (admin)
```

### Auth
```
POST /api/auth/verify               # Verify token
```

## Response Format

### Success
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error
```json
{
  "success": false,
  "error": "Error message",
  "details": [ ... ]
}
```

## Rate Limits
- Public endpoints: 100 requests per 15 minutes
- Admin endpoints: 200 requests per 15 minutes
- Auth endpoints: 10 requests per 15 minutes
