import * as SQLite from 'expo-sqlite';

// Mở hoặc tạo file database tên là 'learning.db'
const db = SQLite.openDatabaseSync('learning.db');

export const initDatabase = async () => {
  // Tạo bảng nếu chưa có
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS lessons (
      id INTEGER PRIMARY KEY NOT NULL, 
      title TEXT NOT NULL, 
      count INTEGER, 
      color TEXT
    );
  `);
};

export const saveLesson = async (id, title, count, color) => {
  await db.runAsync(
    'INSERT OR REPLACE INTO lessons (id, title, count, color) VALUES (?, ?, ?, ?);',
    [id, title, count, color]
  );
};

export const getLessons = async () => {
  const allRows = await db.getAllAsync('SELECT * FROM lessons');
  return allRows;
};
