# 📊 Data Not Showing - Troubleshooting

## Current Status

✅ **Google Sheets API**: Working correctly
✅ **Backend**: Running and connected
✅ **Sheet Tabs**: Created (articles, learning_paths, lessons, newsletter_subscribers)
⚠️ **Data**: Not appearing in API responses

## The Issue

You mentioned adding data to "sheet2", but the backend looks for data in a sheet named **"articles"** (not "sheet2").

## How Google Sheets Works in This App

The backend reads data from sheets with **specific names**:
- Sheet named `articles` → Shows on homepage
- Sheet named `learning_paths` → Shows on /learn page
- Sheet named `lessons` → Shows lesson content
- Sheet named `newsletter_subscribers` → Stores email subscriptions

## Solution

### Option 1: Move Data to Correct Sheet

1. Open your Google Spreadsheet
2. Find the sheet tab named "sheet2" (where you added data)
3. **Rename it** to `articles`
   - Right-click the sheet tab
   - Click "Rename"
   - Type: `articles` (lowercase, no spaces)
   - Press Enter

### Option 2: Copy Data to Articles Sheet

1. Select all data in "sheet2" (including headers)
2. Copy it (Cmd+C or Ctrl+C)
3. Click on the "articles" sheet tab
4. Paste the data (Cmd+V or Ctrl+V)
5. Make sure headers are in row 1

## Required Column Headers

Make sure your "articles" sheet has these headers in row 1:

```
id | title | summary | content | imageUrl | category | tags | sourceUrl | status | author | slug | readingTime | publishedAt | createdAt | updatedAt | featured
```

## Sample Data Format

Here's an example of how row 2 should look:

| Column | Value |
|--------|-------|
| id | 1 |
| title | My First Article |
| summary | This is a test article |
| content | Full article content here... |
| imageUrl | https://via.placeholder.com/800x400 |
| category | Technology |
| tags | ["tech","news"] |
| sourceUrl | https://example.com |
| status | published |
| author | Admin |
| slug | my-first-article |
| readingTime | 5 |
| publishedAt | 2024-01-01 |
| createdAt | 2024-01-01 |
| updatedAt | 2024-01-01 |
| featured | true |

## Important Notes

### 1. Sheet Names Must Match Exactly
- ✅ `articles` (correct)
- ❌ `Articles` (wrong - capital A)
- ❌ `sheet2` (wrong - different name)
- ❌ `articles ` (wrong - has space)

### 2. Status Field
The `status` column must be either:
- `published` - Will show on website
- `draft` - Won't show on website

### 3. Tags Format
Tags should be in JSON array format:
- ✅ `["tech","news","ai"]`
- ❌ `tech, news, ai`

### 4. Featured Field
- `true` - Article shows in featured section
- `false` - Article shows in regular section
- Leave empty for false

## Testing

After moving/copying data to the correct sheet:

1. **Test the API:**
   ```bash
   curl http://localhost:3000/api/articles
   ```

2. **You should see:**
   ```json
   {
     "success": true,
     "data": [
       {
         "id": "1",
         "title": "My First Article",
         ...
       }
     ]
   }
   ```

3. **Refresh the frontend:**
   - Open http://localhost:8080
   - You should see your article on the homepage

## Common Issues

### Issue: Data still not showing
**Checklist:**
- [ ] Sheet is named exactly `articles` (lowercase)
- [ ] Headers are in row 1
- [ ] Data starts from row 2
- [ ] `status` column says `published`
- [ ] No empty rows between header and data

### Issue: "Unable to parse range"
**Solution:**
- Sheet name is wrong
- Rename the sheet to exactly `articles`

### Issue: Data shows in API but not on website
**Solution:**
- Check `status` field is `published`
- Hard refresh browser (Cmd+Shift+R or Ctrl+Shift+R)
- Check browser console for errors (F12)

## Quick Fix Steps

1. ✅ Rename "sheet2" to "articles"
2. ✅ Make sure headers are in row 1
3. ✅ Make sure `status` column says "published"
4. ✅ Test API: `curl http://localhost:3000/api/articles`
5. ✅ Refresh frontend: http://localhost:8080

## Need Help?

If data still doesn't show:
1. Share a screenshot of your Google Sheet
2. Share the API response from: `curl http://localhost:3000/api/articles`
3. Check browser console (F12) for errors
