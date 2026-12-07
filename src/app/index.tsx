import { Text, View, FlatList, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import {useSessions} from "@/context/SessionContext";


//main screen that displays all sessions
export default function Index() {
  const {sessions, loading} = useSessions();  //get all sessions

  //display loading message
  if (loading) {
    return <Text>Loading sessions...</Text>
  }

  //render screen
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Practice Sessions</Text>

      <Pressable style={styles.addButton} onPress={() => router.push("/add-session")}>
        <Text style={styles.addButtonText}>+ Add Session</Text>
      </Pressable>

      <FlatList
      data={sessions} 
      keyExtractor={(item) => item.id}
      renderItem={({item}) => (
        <Pressable style={styles.sessionCard} onPress={() => router.push(`/session/${item.id}`)}>
          <Text style={styles.duration}>{item.title}</Text>
          <Text style={styles.duration}>{item.duration} mins</Text>
          <Text>Rating: {item.rating}/5</Text>
          <Text numberOfLines={2}>{item.reflection}</Text>
          <Text style={styles.date}>{item.date.toLocaleDateString()}</Text>
        </Pressable>
      )}
      ListEmptyComponent={
        <Text style={styles.emptyText}>No practice sessions yet.  Add your first session!</Text>
      }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20, 
    paddingTop: 60, 
    backgroundColor: "white"
  },

  heading: {
    fontSize: 26, 
    fontWeight: 'bold', 
    marginBottom: 20, 
  }, 

  addButton: {
    backgroundColor: "#557C65", 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center', 
    marginBottom: 20,
  }, 

  addButtonText: {
    color: 'white', 
    fontSize: 16, 
    fontWeight: 'bold', 
  }, 

  sessionCard: {
    backgroundColor: "white", 
    padding: 16, 
    borderRadius: 10, 
    marginBottom: 12, 
    gap:6, 
  }, 
  duration: {
    fontSize: 18, 
    fontWeight: 'bold',
  }, 
  date:{
    color: "#777", 
    fontSize: 12, 
  }, 
  emptyText: {
    textAlign: "center", 
    marginTop: 30, 
    color: "#777"
  }
});
