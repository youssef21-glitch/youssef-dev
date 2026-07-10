import { openDB, DBSchema, IDBPDatabase } from 'idb';
import type { MediaItem } from '../types';

interface PortfolioDB extends DBSchema {
  media: {
    key: string;
    value: MediaItem;
    indexes: { 'by-name': string; 'by-date': string };
  };
}

let dbPromise: Promise<IDBPDatabase<PortfolioDB>> | null = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<PortfolioDB>('portfolio-media', 1, {
      upgrade(db) {
        const store = db.createObjectStore('media', { keyPath: 'id' });
        store.createIndex('by-name', 'name');
        store.createIndex('by-date', 'createdAt');
      },
    });
  }
  return dbPromise;
}

export const mediaDB = {
  async add(item: MediaItem): Promise<void> {
    const db = await getDB();
    await db.put('media', item);
  },

  async get(id: string): Promise<MediaItem | undefined> {
    const db = await getDB();
    return db.get('media', id);
  },

  async getAll(): Promise<MediaItem[]> {
    const db = await getDB();
    return db.getAllFromIndex('media', 'by-date');
  },

  async delete(id: string): Promise<void> {
    const db = await getDB();
    await db.delete('media', id);
  },

  async getMultiple(ids: string[]): Promise<Map<string, MediaItem>> {
    const db = await getDB();
    const result = new Map<string, MediaItem>();
    await Promise.all(
      ids.map(async (id) => {
        const item = await db.get('media', id);
        if (item) result.set(id, item);
      })
    );
    return result;
  },

  async getBlobUrl(id: string): Promise<string | null> {
    const item = await this.get(id);
    if (!item) return null;
    return URL.createObjectURL(item.blob);
  },
};
