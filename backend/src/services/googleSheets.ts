import { google } from 'googleapis';
import { config } from '../config';

// Initialize Google Sheets API
let auth: any;
let sheets: any;

try {
  if (config.googleSheets.serviceAccountEmail && config.googleSheets.privateKey) {
    auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: config.googleSheets.serviceAccountEmail,
        private_key: config.googleSheets.privateKey,
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    sheets = google.sheets({ version: 'v4', auth });
    console.log('✓ Google Sheets API initialized');
  } else {
    console.warn('⚠️  Google Sheets credentials not configured');
  }
} catch (error) {
  console.error('✗ Google Sheets initialization failed:', error);
}

export class GoogleSheetsService {
  private spreadsheetId: string;

  constructor() {
    this.spreadsheetId = config.googleSheets.spreadsheetId;
  }

  /**
   * Get all rows from a sheet
   */
  async getRows(sheetName: string): Promise<any[]> {
    if (!sheets) {
      console.warn('Google Sheets not configured, returning empty array');
      return [];
    }
    
    try {
      const response = await sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetName}!A:Z`,
      });

      const rows = response.data.values || [];
      if (rows.length === 0) return [];
      if (rows.length === 1) return []; // Only headers, no data

      const headers = rows[0];
      return rows.slice(1).map(row => {
        const obj: any = {};
        headers.forEach((header, index) => {
          obj[header] = row[index] || '';
        });
        return obj;
      });
    } catch (error) {
      console.error(`Error getting rows from ${sheetName}:`, error);
      throw error;
    }
  }

  /**
   * Get a single row by ID
   */
  async getRowById(sheetName: string, id: string): Promise<any | null> {
    const rows = await this.getRows(sheetName);
    return rows.find(row => row.id === id) || null;
  }

  /**
   * Get a single row by field value
   */
  async getRowByField(sheetName: string, field: string, value: string): Promise<any | null> {
    const rows = await this.getRows(sheetName);
    return rows.find(row => row[field] === value) || null;
  }

  /**
   * Append a new row
   */
  async appendRow(sheetName: string, data: any): Promise<void> {
    if (!sheets) {
      throw new Error('Google Sheets not configured');
    }
    
    try {
      // Get headers
      const headerResponse = await sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetName}!A1:Z1`,
      });

      const headers = headerResponse.data.values?.[0] || [];
      
      // Create row in same order as headers
      const row = headers.map(header => {
        const value = data[header];
        if (Array.isArray(value)) {
          return JSON.stringify(value);
        }
        return value !== undefined ? String(value) : '';
      });

      await sheets.spreadsheets.values.append({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetName}!A:Z`,
        valueInputOption: 'RAW',
        requestBody: {
          values: [row],
        },
      });
    } catch (error) {
      console.error(`Error appending row to ${sheetName}:`, error);
      throw error;
    }
  }

  /**
   * Update a row by ID
   */
  async updateRow(sheetName: string, id: string, data: any): Promise<void> {
    if (!sheets) {
      throw new Error('Google Sheets not configured');
    }
    
    try {
      // Get all rows to find the row index
      const response = await sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetName}!A:Z`,
      });

      const rows = response.data.values || [];
      if (rows.length === 0) throw new Error('Sheet is empty');

      const headers = rows[0];
      const rowIndex = rows.findIndex((row, index) => index > 0 && row[0] === id);

      if (rowIndex === -1) throw new Error('Row not found');

      // Create updated row
      const updatedRow = headers.map(header => {
        if (data[header] !== undefined) {
          if (Array.isArray(data[header])) {
            return JSON.stringify(data[header]);
          }
          return String(data[header]);
        }
        return rows[rowIndex][headers.indexOf(header)] || '';
      });

      // Update the row
      await sheets.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetName}!A${rowIndex + 1}:Z${rowIndex + 1}`,
        valueInputOption: 'RAW',
        requestBody: {
          values: [updatedRow],
        },
      });
    } catch (error) {
      console.error(`Error updating row in ${sheetName}:`, error);
      throw error;
    }
  }

  /**
   * Delete a row by ID
   */
  async deleteRow(sheetName: string, id: string): Promise<void> {
    if (!sheets) {
      throw new Error('Google Sheets not configured');
    }
    
    try {
      // Get all rows to find the row index
      const response = await sheets.spreadsheets.values.get({
        spreadsheetId: this.spreadsheetId,
        range: `${sheetName}!A:Z`,
      });

      const rows = response.data.values || [];
      const rowIndex = rows.findIndex((row, index) => index > 0 && row[0] === id);

      if (rowIndex === -1) throw new Error('Row not found');

      // Get sheet ID
      const sheetMetadata = await sheets.spreadsheets.get({
        spreadsheetId: this.spreadsheetId,
      });

      const sheet = sheetMetadata.data.sheets?.find(
        s => s.properties?.title === sheetName
      );

      if (!sheet?.properties?.sheetId) throw new Error('Sheet not found');

      // Delete the row
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId: this.spreadsheetId,
        requestBody: {
          requests: [
            {
              deleteDimension: {
                range: {
                  sheetId: sheet.properties.sheetId,
                  dimension: 'ROWS',
                  startIndex: rowIndex,
                  endIndex: rowIndex + 1,
                },
              },
            },
          ],
        },
      });
    } catch (error) {
      console.error(`Error deleting row from ${sheetName}:`, error);
      throw error;
    }
  }

  /**
   * Generate unique ID
   */
  generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

export const googleSheetsService = new GoogleSheetsService();
