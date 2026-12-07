import { createContext, useContext, useEffect, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { Session } from "@/types/Session";
import { getSessions, addSession as saveSession, deleteSession as removeSession } from "@/services/sessions";


//define info and functions the context makes
//available to rest of app
type SessionContextType = {
  sessions: Session[];
  loading: boolean;
  addSession: (session: Session) => Promise<void>;
  refreshSessions: () => Promise<void>;
  deleteSession: (id: string) => Promise<void>;
}

//create context
const SessionContext = createContext<SessionContextType | undefined>(undefined);


export function SessionProvider({children} : {children: React.ReactNode}) {
  const db = useSQLiteContext();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  async function refreshSessions() {
    const data = await getSessions(db);
    setSessions(data);

  }

  async function addSession(session: Session) {
    await saveSession(db, session);
    await refreshSessions();
  }

  async function deleteSession(id: string) {
    await removeSession(db, id);
    await refreshSessions();
  }

  useEffect(() => {
    async function loadSessions() {
      try {
        const data= await getSessions(db);
        setSessions(data);
      }
      catch (error) {
        console.error("failed to load sessions: ", error)
      }
      finally {
        setLoading(false)
      }
    }

    loadSessions();
  }, [db]);

  return (
    <SessionContext.Provider
    value={{sessions, loading, addSession, refreshSessions, deleteSession}}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSessions() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSessions must be inside SessionProvider');
  }

  return context;
}
