import { SQLiteDatabase } from "expo-sqlite";
import {Session} from "@/types/Session";

//get all sessions from db
export async function getSessions(db: SQLiteDatabase): Promise<Session[]> {
  const result = await db.getAllAsync<any>(
    "select * from sessions order by date desc"
  );

  return result.map((row) => ({
    id: row.id, 
    title: row.title,
    duration: row.duration, 
    practiceLink: row.practiceLink, 
    rating: row.rating, 
    reflection: row.reflection, 
    dailyInsight: row.dailyInsight, 
    date: new Date(row.date),
  }));
}

//add session to db
export async function addSession(db: SQLiteDatabase, session:Session){
  await db.runAsync(
    `insert into sessions (id, title, duration, practiceLink, rating, reflection, dailyInsight, date)
    values (?, ?, ?, ?, ?, ?, ?, ?)`, [session.id, session.title, session.duration, session.practiceLink, session.rating, session.reflection, session.dailyInsight, session.date.toISOString()]
  );
}

//delete session from db
export async function deleteSession(db:SQLiteDatabase, id: string){
  await db.runAsync("delete from sessions where id=?", [id])
}