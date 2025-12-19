# 📥 How to Import CSV Files into Google Sheets

## ✅ CSV Files Created

I've created 4 CSV files for you:
1. `articles.csv` - 3 sample articles
2. `learning_paths.csv` - 3 learning paths
3. `lessons.csv` - 5 lessons
4. `newsletter_subscribers.csv` - 2 subscribers

## 📋 Step-by-Step Import Instructions

### Method 1: Import via Google Sheets (Recommended)

#### For Each Sheet:

1. **Open your Google Spreadsheet**
   ```
   https://docs.google.com/spreadsheets/d/1Aq_N_DCxOqq7JxRKmcwSRn0WdZPBZU_0pimCyfK_pdM/edit
   ```

2. **Click on the sheet tab** you want to import to (e.g., "articles")

3. **Go to File → Import**

4. **Click "Upload" tab**

5. **Drag and drop the CSV file** (e.g., `articles.csv`)
   - Or click "Browse" and select the file

6. **In the Import dialog:**
   - Import location: **"Replace current sheet"**
   - Separator type: **"Detect automatically"** (or select "Comma")
   - Convert text to numbers: **Checked**
   - Click **"Import data"**

7. **Repeat for each sheet:**
   - Import `articles.csv` → into "articles" sheet
   - Import `learning_paths.csv` → into "learning_paths" sheet
   - Import `lessons.csv` → into "lessons" sheet
   - Import `newsletter_subscribers.csv` → into "newsletter_subscribers" sheet

### Method 2: Create New Sheets from CSV

If you prefer to create fresh sheets:

1. **Go to Google Drive**

2. **For each CSV file:**
   - Right-click the CSV file
   - Select "Open with" → "Google Sheets"
   - This creates a new spreadsheet

3. **Copy the data:**
   - Select all (Cmd+A or Ctrl+A)
   - Copy (Cmd+C or Ctrl+C)

4. **Paste into your main spreadsheet:**
   - Go to your main spreadsheet
   - Click the appropriate sheet tab
   - Paste (Cmd+V or Ctrl+V)

### Method 3: Direct Upload to Google Drive

1. **Upload CSV files to Google Drive:**
   - Go to drive.google.com
   - Click "New" → "File upload"
   - Select all 4 CSV files
   - Upload them

2. **Open each CSV in Google Sheets:**
   - Right-click each CSV file
   - Select "Open with" → "Google Sheets"

3. **Copy data to your main spreadsheet** (as described in Method 2)

## ✅ After Import Checklist

- [ ] All 4 sheets have data
- [ ] Headers are in row 1
- [ ] Data starts from row 2
- [ ] No empty rows between header and data
- [ ] `status` column in articles shows "published"
- [ ] `published` column in learning_paths shows "TRUE"
- [ ] `published` column in lessons shows "TRUE"

## 🧪 Test the Import

After importing, test the API:

```bash
# Test articles (should return 3 articles)
curl http://localhost:3000/api/articles

# Test learning paths (should return 3 paths)
curl http://localhost:3000/api/learning-paths

# Test lessons (should return 5 lessons)
curl http://localhost:3000/api/lessons
```

## 🌐 View on Website

1. **Refresh your browser** at http://localhost:8080

2. **You should see:**
   - **Homepage**: 3 articles with images
   - **Learn page** (http://localhost:8080/learn): 3 learning paths
   - **Click on a path**: See lessons

## 🎨 What You'll See

### Homepage (http://localhost:8080)
- AI Revolution article (featured)
- Web3 and Blockchain article (featured)
- Quantum Computing article

### Learn Page (http://localhost:8080/learn)
- Introduction to React (5 lessons, 10 hours)
- Python Programming Basics (8 lessons, 15 hours)
- Advanced JavaScript (10 lessons, 20 hours)

### Lesson Pages
- Click on "Introduction to React"
- You'll see 3 lessons:
  1. What is React?
  2. Setting Up React
  3. Creating Components

## 🔧 Troubleshooting

### Issue: Import fails
**Solution:**
- Make sure you're importing to the correct sheet
- Try "Replace current sheet" option
- Check that the CSV file isn't corrupted

### Issue: Data doesn't show on website
**Solution:**
1. Check API responses (use curl commands above)
2. Make sure `status` is "published" (articles)
3. Make sure `published` is "TRUE" (learning paths/lessons)
4. Hard refresh browser (Cmd+Shift+R or Ctrl+Shift+R)

### Issue: Special characters look weird
**Solution:**
- When importing, make sure encoding is set to "UTF-8"
- Or manually fix any weird characters after import

### Issue: Columns are misaligned
**Solution:**
- Delete all data in the sheet
- Re-import with "Replace current sheet" option
- Make sure separator is set to "Comma"

## 📝 Quick Import Summary

1. Open your Google Spreadsheet
2. For each sheet tab (articles, learning_paths, lessons, newsletter_subscribers):
   - File → Import
   - Upload the corresponding CSV file
   - Select "Replace current sheet"
   - Click "Import data"
3. Test with curl commands
4. Refresh http://localhost:8080

That's it! Your data should now be visible on the website! 🎉

## 🆘 Still Having Issues?

If import doesn't work:
1. Share a screenshot of the import dialog
2. Share the error message if any
3. Try the "Quick Data Guide" method (manual entry) instead
