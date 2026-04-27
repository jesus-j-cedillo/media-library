import * as SQLite from 'expo-sqlite';
import { MediaType } from '@/types/MediaType';

export interface MediaItem {
  id?: number;
  title: string;
  author: string;
  mediaType: MediaType;
  createdAt: string;
}

let db: SQLite.SQLiteDatabase;

export const initDatabase = async () => {
  db = await SQLite.openDatabaseAsync('mediaLibrary.db');
  
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS media_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      mediaType TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );
  `);
};

export const addMediaItem = async (item: Omit<MediaItem, 'id'>): Promise<number> => {
  const result = await db.runAsync(
    'INSERT INTO media_items (title, author, mediaType, createdAt) VALUES (?, ?, ?, ?)',
    item.title,
    item.author,
    item.mediaType,
    item.createdAt
  );
  return result.lastInsertRowId;
};

export const getAllMediaItems = async (): Promise<MediaItem[]> => {
  const result = await db.getAllAsync<MediaItem>('SELECT * FROM media_items ORDER BY createdAt DESC');
  return result;
};

export const deleteMediaItem = async (id: number): Promise<void> => {
  await db.runAsync('DELETE FROM media_items WHERE id = ?', id);
};

export const setupDatabase = async (): Promise<MediaItem[]> => {
  await initDatabase();
  return await getAllMediaItems();
};
