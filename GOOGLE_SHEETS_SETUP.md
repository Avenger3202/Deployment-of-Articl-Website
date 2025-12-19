# 📊 Google Sheets Setup Guide

## ✅ Good News!

Your Google Sheets credentials are **working correctly**! The backend is successfully connecting to the Google Sheets API.

## ⚠️ Issue Found

The error "Unable to parse range: articles!A:Z" means the sheet tabs don't exist in your spreadsheet yet.

## Required Sheet Names

Your Google Spreadsheet needs these **4 sheet tabs** (case-sensitive):

1. **articles**
2. **learning_paths**
3. **lessons**
4. **newsletter_subscribers**

## How to Set Up

### Step 1: Open Your Google Spreadsheet

Open this URL in your browser:
```
https://docs.google.com/spreadsheets/d/1Aq_N_DCxOqq7JxRKmcwSRn0WdZPBZU_0pimCyfK_pdM/edit
```

### Step 2: Create the Sheet Tabs

1. At the bottom of the spreadsheet, you'll see sheet tabs
2. Click the **+** button to add new sheets
3. Rename each sheet to match the names above (exactly as shown)

### Step 3: Add Headers to Each Sheet

#### Sheet 1: `articles`
Add these column headers in row 1:
```
id | title | summary | content | imageUrl | category | tags | sourceUrl | status | author | slug | readingTime | publishedAt | createdAt | updatedAt | featured
```

#### Sheet 2: `learning_paths`
Add these column headers in row 1:
```
id | slug | title | description | skillLevel | icon | color | totalLessons | estimatedHours | published | order | createdAt | updatedAt
```

#### Sheet 3: `lessons`
Add these column headers in row 1:
```
id | slug | title | description | skillLevel | estimatedTime | pathId | order | content | objectives | prerequisites | nextLessonId | published | publishedAt | imageUrl | createdAt | updatedAt
```

#### Sheet 4: `newsletter_subscribers`
Add these column headers in row 1:
```
id | email | subscribedAt | status | unsubscribedAt
```

## Quick Setup Template

Copy and paste these into each sheet's first row:

### articles (Row 1):
```
id	title	summary	content	imageUrl	category	tags	sourceUrl	status	author	slug	readingTime	publishedAt	createdAt	updatedAt	featured
```

### learning_paths (Row 1):
```
id	slug	title	description	skillLevel	icon	color	totalLessons	estimatedHours	published	order	createdAt	updatedAt
```

### lessons (Row 1):
```
id	slug	title	description	skillLevel	estimatedTime	pathId	order	content	objectives	prerequisites	nextLessonId	published	publishedAt	imageUrl	createdAt	updatedAt
```

### newsletter_subscribers (Row 1):
```
id	email	subscribedAt	status	unsubscribedAt
```

## Verify Setup

After creating the sheets, test the API:

```bash
# Test articles endpoint
curl http://localhost:3000/api/articles

# Should return:
{"success":true,"data":[]}

# Test learning paths
curl http://localhost:3000/api/learning-paths

# Should return:
{"success":true,"data":[]}
```

## Add Sample Data (Optional)

### Sample Article
Add this to row 2 of the `articles` sheet:

| id | title | summary | content | imageUrl | category | tags | status | author | slug |
|----|-------|---------|---------|----------|----------|------|--------|--------|------|
| 1 | Test Article | This is a test | Full content here | https://via.placeholder.com/800x400 | Technology | ["tech","news"] | published | Admin | test-article |

### Sample Learning Path
Add this to row 2 of the `learning_paths` sheet:

| id | slug | title | description | skillLevel | icon | color | totalLessons | estimatedHours | published | order |
|----|------|-------|-------------|------------|------|-------|--------------|----------------|-----------|-------|
| 1 | intro-to-react | Intro to React | Learn React basics | beginner | Code | blue | 5 | 10 | true | 1 |

## Common Issues

### Issue: "Unable to parse range"
**Solution**: Make sure sheet names are exactly as shown (lowercase, with underscores)

### Issue: "Permission denied"
**Solution**: 
1. Make sure the service account email has access to the spreadsheet
2. Share the spreadsheet with: `news-chronicles-drive@news-chronicles-cloud.iam.gserviceaccount.com`
3. Give it "Editor" permissions

### Issue: Data not showing
**Solution**:
1. Make sure headers are in row 1
2. Data starts from row 2
3. No empty rows between header and data

## Next Steps

1. ✅ Create the 4 sheet tabs
2. ✅ Add headers to each sheet
3. ✅ Restart backend: `cd backend && npm run dev`
4. ✅ Test API endpoints
5. ✅ Add sample data
6. ✅ Refresh frontend to see data

## Status Check

Run this command to check if everything is working:

```bash
curl http://localhost:3000/api/articles && echo "\n" && curl http://localhost:3000/api/learning-paths
```

If you see `{"success":true,"data":[]}` for both, your setup is correct!
