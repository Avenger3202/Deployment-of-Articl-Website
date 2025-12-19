import { config } from '../config';

/**
 * Simple in-memory cache
 * For production, consider using Redis
 */
class SimpleCache {
  private cache: Map<string, { data: any; expiry: number }>;
  
  constructor() {
    this.cache = new Map();
  }
  
  set(key: string, data: any, ttl: number = config.cache.ttl): void {
    const expiry = Date.now() + ttl * 1000;
    this.cache.set(key, { data, expiry });
  }
  
  get<T = any>(key: string): T | null {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }
    
    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }
    
    return item.data as T;
  }
  
  delete(key: string): void {
    this.cache.delete(key);
  }
  
  clear(): void {
    this.cache.clear();
  }
  
  has(key: string): boolean {
    const item = this.cache.get(key);
    
    if (!item) {
      return false;
    }
    
    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return false;
    }
    
    return true;
  }
}

export const cache = new SimpleCache();
