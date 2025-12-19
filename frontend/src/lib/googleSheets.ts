// Google Sheets API integration for article database
// This uses Google Sheets as a free database alternative

declare const gapi: any;

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY || '';
const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
const SPREADSHEET_ID = import.meta.env.VITE_GOOGLE_SHEETS_ID || '';
const DISCOVERY_DOCS = ['https://sheets.googleapis.com/$discovery/rest?version=v4'];
const SCOPES = 'https://www.googleapis.com/auth/spreadsheets';

let isInitialized = false;
let isSignedIn = false;

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  category: string;
  tags: string[];
  sourceUrl?: string;
  status: 'draft' | 'published';
  author: string;
  slug: string;
  readingTime?: number;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Initialize Google API client
 */
export const initGoogleAPI = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (isInitialized) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://apis.google.com/js/api.js';
    script.onload = () => {
      gapi.load('client:auth2', async () => {
        try {
          await gapi.client.init({
            apiKey: API_KEY,
            clientId: CLIENT_ID,
            discoveryDocs: DISCOVERY_DOCS,
            scope: SCOPES,
          });

          isInitialized = true;
          isSignedIn = gapi.auth2.getAuthInstance().isSignedIn.get();
          resolve();
        } catch (error) {
          reject(error);
        }
      });
    };
    script.onerror = reject;
    document.body.appendChild(script);
  });
};

/**
 * Sign in to Google
 */
export const signIn = async (): Promise<boolean> => {
  try {
    await initGoogleAPI();
    await gapi.auth2.getAuthInstance().signIn();
    isSignedIn = true;
    return true;
  } catch (error) {
    console.error('Error signing in:', error);
    return false;
  }
};

/**
 * Sign out from Google
 */
export const signOut = async (): Promise<void> => {
  if (isInitialized) {
    await gapi.auth2.getAuthInstance().signOut();
    isSignedIn = false;
  }
};

/**
 * Check if user is signed in
 */
export const checkSignInStatus = (): boolean => {
  return isSignedIn;
};

/**
 * Convert row data to Article object
 */
const rowToArticle = (row: any[]): Article => {
  return {
    id: row[0] || '',
    title: row[1] || '',
    summary: row[2] || '',
    content: row[3] || '',
    imageUrl: row[4] || '',
    category: row[5] || '',
    tags: row[6] ? JSON.parse(row[6]) : [],
    sourceUrl: row[7] || '',
    status: (row[8] || 'draft') as 'draft' | 'published',
    author: row[9] || '',
    slug: row[10] || '',
    readingTime: row[11] ? parseInt(row[11]) : undefined,
    publishedAt: row[12] || '',
    createdAt: row[13] || new Date().toISOString(),
    updatedAt: row[14] || new Date().toISOString(),
  };
};

/**
 * Convert Article object to row data
 */
const articleToRow = (article: Article): any[] => {
  return [
    article.id,
    article.title,
    article.summary,
    article.content,
    article.imageUrl,
    article.category,
    JSON.stringify(article.tags),
    article.sourceUrl || '',
    article.status,
    article.author,
    article.slug,
    article.readingTime?.toString() || '',
    article.publishedAt || '',
    article.createdAt,
    article.updatedAt,
  ];
};

/**
 * Get all articles from Google Sheets
 */
export const getAllArticles = async (): Promise<Article[]> => {
  try {
    await initGoogleAPI();

    const response = await gapi.client.sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: 'Articles!A2:O', // Skip header row
    });

    const rows = response.result.values || [];
    return rows.map(rowToArticle);
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
};

/**
 * Get a single article by ID
 */
export const getArticleById = async (id: string): Promise<Article | null> => {
  const articles = await getAllArticles();
  return articles.find(article => article.id === id) || null;
};

/**
 * Get a single article by slug
 */
export const getArticleBySlug = async (slug: string): Promise<Article | null> => {
  const articles = await getAllArticles();
  return articles.find(article => article.slug === slug) || null;
};

/**
 * Create a new article
 */
export const createArticle = async (articleData: Omit<Article, 'id' | 'createdAt' | 'updatedAt'>): Promise<Article> => {
  try {
    await initGoogleAPI();

    const newArticle: Article = {
      ...articleData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await gapi.client.sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: 'Articles!A:O',
      valueInputOption: 'RAW',
      resource: {
        values: [articleToRow(newArticle)],
      },
    });

    return newArticle;
  } catch (error) {
    console.error('Error creating article:', error);
    throw error;
  }
};

/**
 * Update an existing article
 */
export const updateArticle = async (id: string, updates: Partial<Article>): Promise<Article | null> => {
  try {
    await initGoogleAPI();

    // Get all articles to find the row index
    const articles = await getAllArticles();
    const index = articles.findIndex(article => article.id === id);

    if (index === -1) {
      throw new Error('Article not found');
    }

    const updatedArticle: Article = {
      ...articles[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    // Update the row (add 2 to account for header row and 0-based index)
    const rowNumber = index + 2;
    await gapi.client.sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `Articles!A${rowNumber}:O${rowNumber}`,
      valueInputOption: 'RAW',
      resource: {
        values: [articleToRow(updatedArticle)],
      },
    });

    return updatedArticle;
  } catch (error) {
    console.error('Error updating article:', error);
    throw error;
  }
};

/**
 * Delete an article
 */
export const deleteArticle = async (id: string): Promise<boolean> => {
  try {
    await initGoogleAPI();

    // Get all articles to find the row index
    const articles = await getAllArticles();
    const index = articles.findIndex(article => article.id === id);

    if (index === -1) {
      throw new Error('Article not found');
    }

    // Delete the row (add 1 to account for header row)
    const rowNumber = index + 2;
    await gapi.client.sheets.spreadsheets.batchUpdate({
      spreadsheetId: SPREADSHEET_ID,
      resource: {
        requests: [
          {
            deleteDimension: {
              range: {
                sheetId: 0, // Assumes first sheet
                dimension: 'ROWS',
                startIndex: rowNumber - 1,
                endIndex: rowNumber,
              },
            },
          },
        ],
      },
    });

    return true;
  } catch (error) {
    console.error('Error deleting article:', error);
    throw error;
  }
};

/**
 * Publish an article
 */
export const publishArticle = async (id: string): Promise<Article | null> => {
  return updateArticle(id, {
    status: 'published',
    publishedAt: new Date().toISOString(),
  });
};

/**
 * Generate slug from title
 */
export const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};
