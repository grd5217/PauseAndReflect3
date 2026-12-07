import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { initializeDB } from "@/services/database";
import { SessionProvider } from "@/context/SessionContext";

export default function RootLayout() {
  return (
    <SQLiteProvider
    databaseName="practiceTracker2.db"
    onInit={initializeDB}>

      <SessionProvider>
        <Stack screenOptions={{headerShown: false}}/>
      </SessionProvider>
    </SQLiteProvider>
  );
}
