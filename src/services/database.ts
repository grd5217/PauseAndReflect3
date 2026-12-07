import { SQLiteDatabase } from 'expo-sqlite';


//sqlite database
export async function initializeDB(db: SQLiteDatabase) {
  await db.execAsync(`
    create table if not exists sessions (
      id text primary key not null, 
      title text not null, 
      duration integer not null, 
      practiceLink text not null, 
      rating integer not null, 
      reflection text not null, 
      dailyInsight text not null, 
      date text not null
    );
  `);
}