# 🚀 Quick Data Guide

## Simplified Sample Data (Easy to Add)

If the full data is too complex, here's simplified data you can type directly:

### Sheet: `articles`

| id | title | summary | content | imageUrl | category | tags | status | author | slug |
|----|-------|---------|---------|----------|----------|------|--------|--------|------|
| 1 | AI Revolution | Learn about AI | AI is changing the world. GPT-4 is amazing. | https://via.placeholder.com/800x400 | AI | ["ai"] | published | Admin | ai-revolution |
| 2 | Web3 Future | Blockchain tech | Web3 is the future of internet. | https://via.placeholder.com/800x400 | Blockchain | ["web3"] | published | Admin | web3-future |
| 3 | Quantum Computing | New breakthrough | Quantum computers are here. | https://via.placeholder.com/800x400 | Quantum | ["quantum"] | published | Admin | quantum-computing |

### Sheet: `learning_paths`

| id | slug | title | description | skillLevel | icon | color | totalLessons | estimatedHours | published | order |
|----|------|-------|-------------|------------|------|-------|--------------|----------------|-----------|-------|
| 1 | react | React Basics | Learn React | beginner | Code | blue | 5 | 10 | TRUE | 1 |
| 2 | python | Python Basics | Learn Python | beginner | Terminal | green | 8 | 15 | TRUE | 2 |
| 3 | javascript | Advanced JS | Master JavaScript | advanced | Zap | purple | 10 | 20 | TRUE | 3 |

### Sheet: `lessons`

| id | slug | title | description | skillLevel | estimatedTime | pathId | order | content | objectives | published |
|----|------|-------|-------------|------------|---------------|--------|-------|---------|------------|-----------|
| 1 | react-intro | What is React | Learn React basics | beginner | 30 | 1 | 1 | React is a JavaScript library for building UIs. | ["Learn React"] | TRUE |
| 2 | react-setup | Setup React | Install React | beginner | 45 | 1 | 2 | Install Node.js and create React app. | ["Setup environment"] | TRUE |
| 3 | python-intro | Python Intro | Start with Python | beginner | 30 | 2 | 1 | Python is easy to learn. | ["Learn Python"] | TRUE |

### Sheet: `newsletter_subscribers`

| id | email | subscribedAt | status |
|----|-------|--------------|--------|
| 1 | test@example.com | 2024-01-15 | active |

## ✅ Checklist After Adding Data

- [ ] Added headers to row 1 of each sheet
- [ ] Added at least 1 data row to each sheet
- [ ] Set `status` to "published" in articles
- [ ] Set `published` to "TRUE" in learning_paths and lessons
- [ ] Saved the spreadsheet

## 🧪 Test Commands

```bash
# Test articles
curl http://localhost:3000/api/articles

# Test learning paths
curl http://localhost:3000/api/learning-paths

# Test lessons
curl http://localhost:3000/api/lessons
```

## 🌐 View on Website

- Homepage: http://localhost:8080
- Learning: http://localhost:8080/learn
- Specific path: http://localhost:8080/learn/react

## 💡 Tips

1. **Keep it simple**: Start with just 1-2 rows per sheet
2. **Use placeholders**: Use placeholder images initially
3. **Test incrementally**: Add one sheet at a time and test
4. **Check spelling**: Make sure "published" and "TRUE" are spelled correctly

## 🎯 Minimum Required Fields

### For articles to show:
- id, title, summary, status="published", slug

### For learning paths to show:
- id, slug, title, description, published="TRUE"

### For lessons to show:
- id, slug, title, pathId, published="TRUE"

You can leave other fields empty initially!
